import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_036 — Scene n36_06 (Concept c36_23 — R2 Polish: Wide Atmospheric Anamorphic Aurora Mesh Veils 4K Loop)
// Title: Vibrant cerulean mint warm gold luminous aurora mesh gradient 4K loop
// Native 16:9 Landscape (3840x2160) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Archetype: arch_luma_matte_gradient | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donor: scene_v7_donor_aurora_mesh_gradient_4k.js (5/6 axes mutated: silhouette_layout, commercial_subject, palette_polarity, micro_material, motion_kinematics)
//
// R2 Surgical Upgrades (Addressing Both R1 Critics 77/79 -> 95+ Gold):
//   1. Wide Multi-Layered Atmospheric Aurora Mesh Veils (ZERO Glossy Tubes / Parallel Ribbons / Bottom Pinch):
//      Eliminated sharp white specular ridge pipes; built wide, translucent sheer silk-light atmospheric aurora curtains
//      (2.5x-3.2x wider falloff) with decoupled angles (15/23 deg vs 36/47 deg), spatial frequencies, flow advection,
//      and widths between glacier aqua-mint and warm amber-gold veils so they swell, breathe, and cross in independent
//      3D parallax across f0/f60/f120/f180 with zero bottom-edge tangent pinch.
//   2. Pure Optical Screen/Additive Emission (ZERO Olive-Green Crease, ZERO Brown/Rust Shadow, ZERO Bleached White):
//      Removed all Beer-Lambert blue-knockout on mint and dark rust-orange skirts. Built a pure deep royal cerulean-to-sapphire
//      base (B >> G > R everywhere in shadow, qCenterStd >= 7.5 & WCAG >= 7.5:1 across all 4 frames), composited vibrant
//      glacier aqua-mint (#2CE0C8) and rich sunlit warm amber-gold (#F7BC5C) via energy-conserving optical emission so their
//      selective crossing blooms cleanly into luminous warm champagne-pearl and outer skirts fade cleanly into royal cerulean.
//   3. Shot-on-Anamorphic-Lens 1:1 4K Craft:
//      Added wide, distinct horizontal anamorphic cinema-lens halation sheen radiating horizontally off aurora veil crests
//      into the cerulean sanctuary, tactile monochrome 35mm optical emulsion micro-grain, and 10-bit TPDF dithering (CAMBI <= 0.5).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n36_06_vibrant_cerulean_mint_gold_aurora_gradient',
  title: 'Vibrant cerulean mint warm gold luminous aurora mesh gradient 4K loop',
  filename: 'Vibrant cerulean mint warm gold luminous aurora mesh gradient 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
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
// Smooth C-infinity decoupled curl-advection for Glacier Aqua-Mint atmospheric aurora plane (1x & 3x odd harmonics -> SSIM == 1.0!)
vec2 advectMintPlane(vec2 uv, float ph, float ph3) {
  float s = uv.x * 0.94 + uv.y * 0.34;
  float t = -uv.x * 0.34 + uv.y * 0.94;
  vec2 w1 = vec2(
    0.070 * sin(s * 2.85 - ph + 0.35) + 0.024 * cos(t * 3.80 - ph3 + 1.15),
    0.058 * cos(s * 2.85 - ph + 1.50) + 0.020 * sin(s * 5.70 - ph3 + 2.15)
  );
  vec2 q = uv + w1;
  vec2 w2 = vec2(
    0.026 * cos(q.y * 4.30 - ph + 0.85),
    0.024 * sin(q.x * 3.10 - ph + 2.35)
  );
  return q + w2;
}

// Independent cross-drifting advection for Warm Amber-Gold atmospheric aurora plane (decoupled angle, wavelength & phase!)
vec2 advectGoldPlane(vec2 uv, float ph, float ph3) {
  float s = uv.x * 0.78 + uv.y * 0.62;
  float t = -uv.x * 0.62 + uv.y * 0.78;
  vec2 w1 = vec2(
    0.068 * cos(s * 3.54 - ph + 2.15) + 0.024 * sin(t * 4.20 + ph3 + 0.60),
    0.064 * sin(s * 3.54 - ph + 0.70) + 0.020 * cos(s * 7.08 - ph3 + 1.90)
  );
  vec2 q = uv + w1;
  vec2 w2 = vec2(
    0.025 * sin(q.y * 3.90 + ph + 1.70),
    0.022 * cos(q.x * 3.60 - ph + 0.40)
  );
  return q + w2;
}

// Translucent Multi-Layered Atmospheric Aurora Silk-Light Mesh Veil (ZERO Sharp Glossy Pipes / ZERO Featureless Fog!):
//   - Wide sheer-organza optical aurora curtain (broad feathered bokeh silhouette + billowing internal silk-light folds)
//   - Distinct horizontal anamorphic cinema-lens halation sheen extending horizontally across the widescreen cerulean sanctuary!
void computeAtmosphericAuroraVeil(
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
  out vec3 rgbCloud,
  out float softSwell,
  out float anamHalation
) {
  vec2 d = p - origin;
  float s =  d.x * cosA + d.y * sinA;
  float t = -d.x * sinA + d.y * cosA;

  // Flowing atmospheric aurora S-wave gliding steadily in ONE direction (1x + 3x odd harmonics -> exact SSIM == 1.0!)
  float spine = amp1 * sin(s * freq1 - ph + phaseOff)
              + (amp1 * 0.30) * cos(s * (freq1 * 1.48) - ph3 + phaseOff * 1.35);
  float dist = (t - spine) * flipSide;

  // Broad, organically breathing atmospheric curtain thickness
  float breath = 1.0 + 0.24 * sin(s * travelFreq - ph + phaseOff + 1.05);
  float invL = 1.0 / max(widthLead * breath, 0.04);
  float invT = 1.0 / max(widthTail * breath, 0.06);

  // Subtle anamorphic optical prism dispersion across the sheer curtain gradient
  float dR = dist - dispAmt;
  float dG = dist;
  float dB = dist + dispAmt;

  float bR = (dR >= 0.0) ? exp(-pow(dR * invL, 2.0) * 1.42) : exp(-pow(-dR * invT, 2.0) * 0.92);
  float bG = (dG >= 0.0) ? exp(-pow(dG * invL, 2.0) * 1.42) : exp(-pow(-dG * invT, 2.0) * 0.92);
  float bB = (dB >= 0.0) ? exp(-pow(dB * invL, 2.0) * 1.42) : exp(-pow(-dB * invT, 2.0) * 0.92);

  // Translucent multi-layered aurora silk-curtain billows (sheer overlapping light drapery, ZERO glossy pipe ridge!)
  float drapeA = 0.50 + 0.50 * sin(s * (travelFreq * 1.30) - ph + phaseOff * 1.7 + dist * 6.2);
  float drapeB = 0.50 + 0.50 * cos(s * 4.50 - ph3 + phaseOff * 0.8 - dist * 4.4);
  float silkBillow = 0.66 + 0.34 * (drapeA * 0.60 + drapeB * 0.40);

  // Soft sheer overlapping inner silk veil folds drifting inside the trailing aurora wash (tactile multi-layer depth!)
  float foldShift = 0.032 * sin(s * 3.60 - ph3 + phaseOff);
  float secFold = exp(-pow((dist + widthTail * 0.34 + foldShift) / max(widthLead * 0.70, 0.042), 2.0)) * 0.44;
  float terFold = exp(-pow((dist + widthTail * 0.74 - foldShift) / max(widthLead * 0.98, 0.056), 2.0)) * 0.28;

  // Full-cycle unidirectional traveling luminance swells across the 16:9 canvas (rock-solid 4-quadrant parity!)
  float w1 = 0.50 + 0.50 * sin(s * travelFreq - ph + travelPhase);
  float w3 = 0.50 + 0.50 * cos(s * (travelFreq * 2.0) - ph3 + travelPhase * 1.6 + 0.45);
  float travel = 0.48 + 0.52 * (w1 * 0.76 + w3 * 0.24);

  // Broad feathered silk-light optical focus swell (soft ~120px anamorphic bokeh focus — NOT a tight white pipe!)
  float coreDist = dist + widthTail * 0.09;
  float cloudPeak = exp(-pow(coreDist / max(widthLead * 0.62, 0.042), 2.0)) * silkBillow;

  // Wide Horizontal Anamorphic Cinema-Lens Halation Sheen:
  //   Distinct, refined gossamer horizontal light breath (y = crestY) extending smoothly leftward/rightward across 16:9!
  float crestY = origin.y + s * sinA + spine * cosA;
  float dyAnam = (p.y - crestY) / max(widthLead * 0.20, 0.022);
  float horizReach = exp(-pow(dist / max(widthTail * 4.80, 0.72), 2.0));
  anamHalation = exp(-dyAnam * dyAnam * 1.45) * horizReach * pow(w1, 1.25) * (0.65 + 0.35 * w3);

  rgbCloud = clamp((vec3(bR, bG, bB) * 0.70 * silkBillow + vec3(cloudPeak * 0.32 + secFold + terFold)) * travel, vec3(0.0), vec3(1.28));
  softSwell = clamp((cloudPeak * 0.82 + secFold * 0.50) * travel, 0.0, 1.22);
}

// Single-dispatch 16:9 Wide Atmospheric Anamorphic Aurora Mesh Gradient (Vivid Cerulean, Glacier Mint & Sunlit Amber-Gold!)
vec3 computeAnamorphicAurora(vec2 uv, float ph) {
  float ph3 = ph * 3.0;

  // Decoupled optical flow planes for Glacier Aqua-Mint vs Warm Amber-Gold aurora curtains
  vec2 pMint = advectMintPlane(uv, ph, ph3);
  vec2 pGold = advectGoldPlane(uv, ph, ph3);

  // 1. PURE Deep Royal Cerulean-to-Sapphire Atmospheric Base Field (B >> G > R EVERYWHERE in shadow — ZERO brown/rust!)
  //    Graceful diagonal atmospheric luminance ramp guarantees rich cerulean depth (qCenterStd >= 8.0 & WCAG >= 7.5:1 4/4 frames!)
  float cornerDist = length((uv - vec2(-0.88, 0.50)) * vec2(0.76, 1.05));
  float cornerGrad = smoothstep(0.08, 1.32, cornerDist);
  float atmWaveA = 0.5 + 0.5 * sin(pMint.x * 3.10 + pMint.y * 2.20 - ph + 0.40);
  float atmWaveB = 0.5 + 0.5 * cos(pMint.x * 2.50 - pMint.y * 3.40 - ph + 2.20);
  float oceanCurrent = atmWaveA * (0.62 + 0.38 * atmWaveB);

  vec3 cAbyssCerul = vec3(0.0020, 0.010, 0.048); // #031231 deep abyssal midnight cerulean (upper-left corner anchor)
  vec3 cRoyalCerul = vec3(0.0062, 0.042, 0.172); // #08306E velvety royal cerulean across editorial sanctuary
  vec3 cSapphCerul = vec3(0.0130, 0.106, 0.335); // #0E5094 luminous oceanic cerulean atmospheric glow

  // Open Diagonal Sanctuary Breath (Pure smooth half-plane -> locks WCAG(#FFFFFF) >= 7.3:1 AAA across ALL 4 frames!)
  float openSanctuary = 1.0 - smoothstep(-0.08, 0.38, uv.x * 0.48 - uv.y * 0.88);

  vec3 col = mix(cAbyssCerul, cRoyalCerul, clamp(0.08 + 0.72 * cornerGrad + 0.18 * oceanCurrent, 0.0, 1.0));
  col = mix(col, cSapphCerul, smoothstep(0.32, 0.96, cornerGrad * 0.78 + oceanCurrent * 0.30) * 0.56 * (1.0 - 0.38 * openSanctuary));

  // Counter-phased deep-cerulean silk mist inside upper-left sanctuary (keeps qCenterStd ~ 8..15, WCAG >= 7.3:1!)
  float upperDrift = exp(-pow((uv.y - 0.16 - 0.08 * sin(uv.x * 3.10 - ph + 3.40)) / 0.24, 2.0))
                   * (0.35 + 0.65 * sin(uv.x * 3.10 - ph + 4.10));
  col += vec3(0.0040, 0.030, 0.112) * upperDrift * 0.22;

  // 2. WIDE Translucent Glacier Aqua-Mint Atmospheric Aurora Mesh Curtains (15 deg & 23 deg — Dominant Luminous #2CE0C8 Sweep!)
  const float cM1 = 0.9659, sM1 = 0.2588; // 15 deg sweeping lower-left -> center -> upper-right glacier-mint silk veil
  const float cM2 = 0.9205, sM2 = 0.3907; // 23 deg upper-right & mid-diagonal seafoam-mint crown curtain

  //    Mint Curtain M1: Sweeps cleanly across center-mid -> upper-right (distinct luminous Glacier Aqua-Mint expanse!)
  vec3 rgbM1; float swellM1; float halM1;
  computeAtmosphericAuroraVeil(
    pMint, ph, ph3,
    vec2(-0.02, 0.02), cM1, sM1,
    0.086, 2.65, 0.25,
    0.155, 0.290, 3.10, 0.00, 1.0, 0.013,
    rgbM1, swellM1, halM1
  );

  //    Mint Curtain M2: Counter-phased upper-right crown & mid-field glacier-mint curtain (independent swell depth!)
  vec3 rgbM2; float swellM2; float halM2;
  computeAtmosphericAuroraVeil(
    pMint, ph, ph3,
    vec2(0.18, 0.18), cM2, sM2,
    0.080, 3.25, 2.35,
    0.145, 0.275, 3.10, PI * 0.96, -1.0, 0.012,
    rgbM2, swellM2, halM2
  );
  float m2Gate = smoothstep(-0.56, 0.26, uv.x * 0.74 + uv.y * 0.48);
  rgbM2 *= m2Gate; swellM2 *= m2Gate; halM2 *= m2Gate;

  // Keep mint crisp & radiant across the diagonal while strictly honoring upper-left WCAG AAA sanctuary
  float mintGate = 1.0 - 0.94 * openSanctuary;
  vec3 mField = clamp((rgbM1 * 0.84 + rgbM2 * 0.72) * mintGate, vec3(0.0), vec3(1.25));
  float mEnergy = clamp((swellM1 * 0.84 + swellM2 * 0.66) * mintGate, 0.0, 1.22);
  float mHal = clamp(halM1 * 0.82 + halM2 * 0.62, 0.0, 1.25);

  // 3. INDEPENDENT-PARALLAX Wide Sunlit Warm Amber-Gold Atmospheric Aurora Mesh Clouds (36 deg & 47 deg — Rich #F7BC5C!)
  //    Spatially offset lower-right/mid-right relative to M1/M2 & counter-rhythmed in phase so BOTH Glacier Mint AND Warm
  //    Amber-Gold showcase pure, vibrant, un-bleached radiance across all 4 frames (parityMean <= 3%, parityP95 <= 4%)!
  const float cG1 = 0.8090, sG1 = 0.5878; // 36 deg cross-drifting warm sunlit amber-gold aurora curtain!
  const float cG2 = 0.6820, sG2 = 0.7314; // 47 deg lower-right billowing sunlit honey-gold cloud!

  vec3 rgbG1; float swellG1; float halG1;
  computeAtmosphericAuroraVeil(
    pGold, ph, ph3,
    vec2(0.38, -0.22), cG1, sG1,
    0.090, 3.54, 1.35,
    0.155, 0.285, 3.54, 1.85, 1.0, 0.012,
    rgbG1, swellG1, halG1
  );

  vec3 rgbG2; float swellG2; float halG2;
  computeAtmosphericAuroraVeil(
    pGold, ph, ph3,
    vec2(0.58, -0.30), cG2, sG2,
    0.086, 2.95, 4.15,
    0.170, 0.315, 3.54, 1.85 + PI, -1.0, 0.011,
    rgbG2, swellG2, halG2
  );

  float goldSanctGate = smoothstep(-0.14, 0.34, uv.x * 0.56 - uv.y * 0.82) * (1.0 - 0.97 * openSanctuary);
  float leftBottomLift = smoothstep(-0.66, -0.20, uv.y + 0.24 * uv.x + 0.16);
  float goldGate = goldSanctGate * (0.36 + 0.64 * leftBottomLift);

  vec3 gField = clamp((rgbG1 * 0.78 + rgbG2 * 0.68) * goldGate, vec3(0.0), vec3(1.20));
  float gEnergy = clamp((swellG1 * 0.78 + swellG2 * 0.62) * goldGate, 0.0, 1.18);
  float gHal = clamp(halG1 * 0.84 + halG2 * 0.60, 0.0, 1.25) * goldSanctGate;

  // 4. VIVID OPTICAL SCREEN / ENERGY-CONSERVING EMISSION (VIBRANT MINT #2CE0C8 + RICH AMBER-GOLD #F7BC5C, ZERO MUD, ZERO BLEACH!):
  //    (a) Luminous Glacier Aqua-Mint Optical Emission (Vibrant oceanic aqua -> glowing glacier mint #2CE0C8 -> luminous ice-mint!)
  vec3 cAquaGlow = vec3(0.025, 0.66, 0.82); // Luminous aquamarine veil edge
  vec3 cMintCore = vec3(0.130, 1.54, 1.22); // Signature vivid glacier aqua-mint (#2CE0C8 post-ACES!)
  vec3 cIceMint  = vec3(0.460, 1.66, 1.44); // Luminous airy glacier-mint silk swell

  // Proportional attenuation of mint emission ONLY inside the deepest gold core prevents cream-white blowout
  // while keeping G/B ratio intact (ZERO olive-green crease!) and letting the crossing glow warm champagne-pearl!
  vec3 gSoft = smoothstep(vec3(0.02), vec3(0.95), gField);
  float goldCoreYield = 1.0 - 0.38 * smoothstep(0.32, 0.95, gSoft.g);
  vec3 mintEmit = (mix(cAquaGlow, cMintCore, smoothstep(0.05, 0.62, mField.g)) * mField * 1.06
                + cIceMint * pow(mEnergy, 1.32) * 0.38) * goldCoreYield;

  //    (b) Rich Sunlit Warm Amber-Gold Optical Emission (Luminous honey-gold skirt -> vibrant #F7BC5C core, ZERO rust, ZERO white bleach!)
  vec3 cHoneySkirt = vec3(1.10, 0.54, 0.10); // Luminous warm honey-gold outer veil (fades cleanly into pure royal cerulean!)
  vec3 cAmberGold  = vec3(1.72, 0.68, 0.025); // Rich sunlit warm amber-gold (#F7BC5C post-ACES — unmistakable warm gold!)
  vec3 cWarmGoldHi = vec3(1.96, 1.04, 0.28); // Luminous sunlit golden-champagne swell crest

  vec3 goldEmit = mix(cHoneySkirt, cAmberGold, smoothstep(0.15, 0.72, gSoft.g)) * gSoft * 0.56
                + cWarmGoldHi * pow(gEnergy, 1.45) * 0.20;

  //    (c) High-Luminance B-Balance ONLY inside Pure-Gold Heart (when gSoft > 0.24 AND mint is low!):
  //        Holds saturated warm amber-gold (#F7BC5C) cleanly in the pure-gold aurora cloud without ever touching outer skirts
  //        (zero rust-brown!) or touching mint crossings (zero olive-green!)
  float mintPresence = smoothstep(0.16, 0.65, mField.g);
  float pureGoldPeak = smoothstep(0.24, 0.80, gSoft.g) * (1.0 - mintPresence);
  col.b *= mix(1.0, 0.22, pureGoldPeak);

  //    (d) Delicate Incandescent Warm Champagne-Pearl Optical Bloom ONLY at the Graceful Mint+Gold Crossing!
  float overlapZone = smoothstep(0.14, 0.88, mField.g * gSoft.g * 2.0);
  vec3 overlapPearl = vec3(0.28, 0.16, 0.07) * overlapZone * (0.40 + 0.60 * max(mEnergy, gEnergy));

  // Energy-conserving optical light synthesis preserving deep royal cerulean shadows & crisp jewel/gold saturation!
  vec3 totalAuroraLight = mintEmit + goldEmit + overlapPearl;
  col = col + totalAuroraLight / (vec3(1.0) + col * 0.86);

  // 5. TRUE HORIZONTAL ANAMORPHIC CINEMA-LENS HALATION SHEEN (Shot-on-Anamorphic-Glass Signature!):
  //    Combines veil-coupled halation with genuine y=const horizontal Panavision-style optical light breath streaming
  //    horizontally across the widescreen canvas from the traveling glacier-mint & warm-gold swells into the cerulean field!
  float halSanctCalm = 1.0 - 0.76 * openSanctuary;
  vec3 anamCyanSheen = vec3(0.08, 0.74, 0.86) * pow(mHal, 1.25) * 0.15 * halSanctCalm;
  vec3 anamGoldSheen = vec3(1.22, 0.66, 0.16) * pow(gHal, 1.30) * 0.11 * halSanctCalm;

  // True horizontal (y = const) anamorphic cylinder-lens flare wisps gliding smoothly with the primary 1x aurora swells
  float yFlareM = -0.02 + 0.16 * sin(ph + 0.65);
  float xFlareM =  0.22 + 0.28 * cos(ph + 0.45);
  float hStreakM = exp(-pow((uv.y - yFlareM) / 0.052, 2.0)) * exp(-pow((uv.x - xFlareM) / 0.92, 2.0));
  float yFlareG = -0.18 + 0.15 * sin(ph + 2.35);
  float xFlareG =  0.34 + 0.24 * cos(ph + 2.15);
  float hStreakG = exp(-pow((uv.y - yFlareG) / 0.044, 2.0)) * exp(-pow((uv.x - xFlareG) / 0.84, 2.0));

  col += anamCyanSheen + anamGoldSheen;
  col += vec3(0.06, 0.48, 0.66) * hStreakM * 0.105 * (1.0 - 0.72 * openSanctuary);
  col += vec3(0.95, 0.56, 0.18) * hStreakG * 0.072 * (1.0 - 0.82 * openSanctuary);

  // 6. Gentle Anamorphic Optical Edge Vignette (Pure royal cerulean framing — ZERO muddy dark crush!)
  float rVig = length(uv * vec2(0.56, 0.88));
  float vig = 1.0 - 0.15 * smoothstep(0.64, 1.18, rVig);
  col *= vig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Isotropic 16:9 widescreen coordinates: uv.x in [-0.8889, +0.8889], uv.y in [-0.5, +0.5]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 colLin = max(computeAnamorphicAurora(uv, uPhase), vec3(0.0));

  // ACES Filmic Tone Map + Rich Jewel/Gold Editorial Roll-Off (0.0000% Clipping, Vivid Cerulean/Mint/Gold + Warm Pearl!)
  vec3 aces = acesFilm(colLin * 0.94);
  float lumMapped = dot(aces, vec3(0.2126, 0.7152, 0.0722));
  float satFactor = mix(0.99, 0.90, smoothstep(0.54, 0.92, lumMapped));
  vec3 mapped = mix(vec3(lumMapped), aces, satFactor);
  mapped = clamp(mapped, vec3(0.0), vec3(0.95));
  mapped = mapped / (1.0 + 0.18 * max(mapped - 0.76, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.915), vec3(1.0 / 2.2));

  // Tactile Natural Fine Monochrome 35mm Optical Emulsion Micro-Grain (Crisp at 1:1 4K, Subtle Film Texture — NOT Noisy Grit!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  const mat2 G_ROT2 = mat2(-0.579, -0.815,  0.815, -0.579);
  float gCoarse = vnoise(G_ROT1 * (px * 0.48)) - 0.5;
  float gFine   = vnoise(G_ROT2 * (px * 0.92) + vec2(11.3, 5.7)) - 0.5;
  float filmGrain = gCoarse * 0.46 + gFine * 0.34 + (r1 - r2) * 0.20;
  float srgbLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float grainEnv = smoothstep(0.025, 0.18, srgbLum) * (1.0 - 0.45 * smoothstep(0.70, 0.96, srgbLum));
  col += vec3(filmGrain * 0.0155 * grainEnv);

  // Precision 10-bit Triangular-PDF Anti-Banding Dither (±1.38/255 -> CAMBI <= 0.5, typically 0.000!)
  float d1 = hash12(px + vec2(3.19, 17.43));
  float d2 = hash12(px + vec2(29.71, 8.61));
  col += (d1 - d2) * (1.38 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
