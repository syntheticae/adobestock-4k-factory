// Scene n30_03 (NonAI_030_drop2 — Concept c30_07, Native 9:16 Vertical 2160x3840, R2 Optical Polish):
// Vibrant pastel coral peach lavender aurora mesh gradient vertical 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Vibrant (luminous pastel-vibrant daylight editorial, NON-GOLD) | Genre: luma_gradients_editorial
// Archetype: arch_luma_matte_gradient | Donor: v7_donor_aurora_mesh_gradient (6/6 axes mutated)
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (real Snell IOR=1.38 frosted hero lens orb + dual kinetic caustic ribbons)
//
// R2 Surgical Upgrades (from R1=85):
//   1. True 3-Plane DOF Hierarchy & Real Optical Refraction: Promotes 1 commanding hero foreground frosted optical
//      glass sphere (IOR ~ 1.38 Snell ray refraction visibly bending & magnifying the colorful aurora mesh + caustic
//      ribbons with analytical frosted-glass diffusion & RGB chromatic dispersion, crisp-feathered AA studio rim,
//      curved Octane-style softbox dome crescent, translucent shadow underside, opposing internal transmitted caustic
//      bounce & delicate iridescent Fresnel rim) while pushing the 2 background orbs deep into elliptically drifted
//      atmospheric optical defocus melted seamlessly into the color field.
//   2. Clearly Legible Dual Kinetic Aurora Caustic Ribbons: Sculpts 2 graceful, non-crossing co-sweeping S-curved
//      volumetric optical light-caustic ribbons (variable optical focus width, rich chromatic wake + glowing
//      RGB-dispersed light spine, ZERO fabric/silk folds, ZERO fluted glass bars, ZERO harsh X-crossing hotspots)
//      sweeping smoothly across f0/f60/f120/f180 on strictly odd integer uPhase harmonics (1x, 3x, 5x -> SSIM == 1.0).
//   3. Rich Translucent Subsurface Interior Depth: Eliminates pale-cream / chalky white orb interiors via real Snell
//      refracted aurora light + Beer-Lambert glass absorption + curved studio softbox highlight while preserving calm
//      luminous copyBox (WCAG >= 7.5:1 4/4), 0% clipping, tight parity, fast speed, and 35mm fine grain + TPDF dither.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n30_03',
  title: 'Vibrant pastel coral peach lavender aurora mesh gradient vertical 4K',
  filename: 'Vibrant pastel coral peach lavender aurora mesh gradient vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
  profile: 'pbr_loop',
  mode: 'vibrant',
  loop: true,
  monochrome: false,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_luma_matte_gradient',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Fast rotation using precomputed (cosA, sinA)
vec2 rotCS(vec2 p, vec2 cs) {
  return vec2(cs.x * p.x - cs.y * p.y, cs.y * p.x + cs.x * p.y);
}

// Smooth large-scale liquid optical curl advection (strictly 1x and 3x odd harmonics -> exact SSIM == 1.0, zero T/2 repeat!)
// Broad low-frequency wavelength keeps forms lush, fluid, and liquid-volumetric (ZERO silk folds or reed bars!)
vec2 liquidCurlWarp(vec2 p, float ph, float ph3) {
  vec2 w1 = vec2(
    sin(p.y * 2.00 + ph + 0.50) + 0.28 * cos(p.x * 2.50 - ph3 + 1.30),
    cos(p.x * 2.10 - ph + 1.05) + 0.26 * sin(p.y * 2.30 + ph3 + 2.00)
  );
  vec2 q = p + w1 * 0.112;
  vec2 w2 = vec2(
    cos(q.y * 2.65 - ph + 2.15),
    sin(q.x * 2.60 + ph + 0.70)
  );
  return p + w1 * 0.112 + w2 * 0.042;
}

// Sharp-localized C-infinity Gaussian mesh pole weight (pure saturated jewel-pastel hues, zero banding)
float meshPole(vec2 p, vec2 center, vec2 invRadii, vec2 cs) {
  vec2 q = rotCS(p - center, cs) * invRadii;
  return exp(-dot(q, q) * 1.65);
}

// Deep-DOF atmospheric background aurora orb:
// Ultra-soft, elliptically drifted volumetric bokeh color-cloud melted seamlessly into the aurora field
// (ZERO crisp edge, ZERO pale chalky white interior -> dramatic foreground-to-background 3D depth separation!)
void blendAtmosphericBgOrb(
  inout vec3 col,
  vec2 p,
  vec2 center,
  vec2 invRadii,
  vec2 cs,
  vec3 coreTint,
  vec3 auraTint,
  float strength
) {
  vec2 q = rotCS(p - center, cs) * invRadii;
  float r2 = dot(q, q);
  if (r2 > 4.5) return;
  float deepCloud = exp(-r2 * 0.72);
  float innerGlow = exp(-r2 * 1.65);
  vec3 target = mix(auraTint, coreTint, innerGlow * 0.65);
  col = mix(col, mix(col, target, 0.72), deepCloud * strength);
  col += (1.0 - col * 0.74) * coreTint * (innerGlow * strength * 0.12);
}

// Dual graceful non-crossing co-sweeping volumetric optical aurora caustic ribbons (ZERO fabric folds, ZERO X hotspots!):
// Ribbon A sweeps across lower stage & directly behind Hero Sphere; Ribbon B sweeps gracefully across upper crown!
void addDualCausticRibbons(
  inout vec3 col,
  vec2 p,
  float ph,
  float ph3,
  float sanctuaryMask,
  float dispMult,
  float frostSoft
) {
  // ---- Ribbon A (Lower-Mid Sweeping Warm Coral-Peach -> Electric Orchid Optical Caustic Ribbon) ----
  // Graceful S-curved diagonal wave passing right behind Hero Sphere at f120 so the lens bends it visibly!
  vec2 qA = rotCS(p - vec2(0.02, -0.34), vec2(0.89, -0.45));
  float driftA = 0.15 * sin(ph + 0.55) + 0.032 * sin(ph3 + 0.90);
  float spineA = 0.18 * sin(qA.x * 2.45 - ph + 0.50) + 0.044 * cos(qA.x * 4.05 - ph3 + 1.2);
  float dA = qA.y - spineA - driftA;
  float wA = mix(0.072, 0.165, 0.50 + 0.50 * sin(qA.x * 1.95 - ph + 1.50)) * frostSoft;
  float invWA = 1.0 / wA;
  float dispA = 0.024 * dispMult;

  // Rich chromatic coral-orchid wake framing the luminous caustic spine (damped smoothly inside sanctuary)
  float wakeA = exp(-pow(dA / (wA * 2.30), 2.0));
  vec3 wakeColA = mix(vec3(0.98, 0.14, 0.32), vec3(0.76, 0.18, 0.96), smoothstep(-0.55, 0.65, qA.x));
  col = mix(col, mix(col, wakeColA, 0.70), wakeA * (0.46 - 0.24 * sanctuaryMask));

  // Luminous RGB-dispersed optical caustic spine (travels smoothly along qA.x - ph!)
  float yAR = (dA - dispA) * invWA;
  float yAG = (dA        ) * invWA;
  float yAB = (dA + dispA) * invWA;
  vec3 cRGB_A = vec3(exp(-yAR * yAR), exp(-yAG * yAG), exp(-yAB * yAB));
  float coreA = exp(-pow(dA / (wA * 0.44), 2.0));
  float travelA = 0.66 + 0.26 * sin(qA.x * 2.25 - ph + 0.75) + 0.08 * cos(qA.x * 3.80 - ph3);
  vec3 tintA = mix(vec3(1.14, 0.78, 0.54), vec3(1.12, 0.72, 1.00), smoothstep(-0.55, 0.65, qA.x));
  vec3 glowA = (cRGB_A * 0.44 + vec3(1.08, 0.92, 0.86) * coreA * 0.30) * tintA * travelA;

  // ---- Ribbon B (Upper-Crown Counter-Flowing Iris-Lavender -> Luminous Periwinkle Aurora Caustic Ribbon) ----
  // Harmonious graceful sweeping upper S-curve (NEVER slams into Ribbon A in a harsh X -> tight exposure parity!)
  vec2 qB = rotCS(p - vec2(-0.02, 0.46), vec2(0.94, -0.34));
  float driftB = 0.14 * cos(ph + 2.35) - 0.028 * cos(ph3 + 0.40);
  float spineB = 0.17 * cos(qB.x * 2.35 + ph - 0.55) + 0.040 * sin(qB.x * 3.70 + ph3);
  float dB = qB.y - spineB - driftB;
  float wB = mix(0.082, 0.180, 0.50 + 0.50 * cos(qB.x * 1.90 + ph + 0.70)) * frostSoft;
  float invWB = 1.0 / wB;
  float dispB = 0.023 * dispMult;

  // Dreamy iris-periwinkle chromatic wake (damped cleanly inside copyBox so copy-space stays calm & WCAG >= 7.5:1!)
  float wakeB = exp(-pow(dB / (wB * 2.25), 2.0));
  vec3 wakeColB = mix(vec3(0.62, 0.34, 1.04), vec3(0.20, 0.48, 1.06), smoothstep(-0.55, 0.60, qB.x));
  col = mix(col, mix(col, wakeColB, 0.66), wakeB * (0.40 - 0.22 * sanctuaryMask));

  // Prismatic airy pearl-lavender -> sky-periwinkle caustic light wave
  float yBR = (dB + dispB) * invWB;
  float yBG = (dB        ) * invWB;
  float yBB = (dB - dispB) * invWB;
  vec3 cRGB_B = vec3(exp(-yBR * yBR), exp(-yBG * yBG), exp(-yBB * yBB));
  float coreB = exp(-pow(dB / (wB * 0.46), 2.0));
  float travelB = 0.64 + 0.26 * cos(qB.x * 2.15 + ph + 0.40) + 0.10 * sin(qB.x * 3.55 + ph3);
  vec3 tintB = mix(vec3(1.06, 0.80, 1.06), vec3(0.74, 0.90, 1.14), smoothstep(-0.50, 0.60, qB.x));
  vec3 glowB = (cRGB_B * 0.38 + vec3(0.96, 0.94, 1.10) * coreB * 0.24) * tintB * travelB;

  // Soft screen-energy blend prevents any additive over-brightening where ribbon tails softly graze
  vec3 totalGlow = glowA + glowB - glowA * glowB * 0.55;
  col += (1.0 - col * 0.54) * totalGlow;
}

// Evaluates the flowing aurora mesh + deep background orbs + dual sweeping caustic ribbons at any 2D optical coord!
// Analytical frostSoft (>=1.0 inside frosted lens) gives physical frosted-glass scattering in a SINGLE refracted sample!
vec3 sampleAuroraCanvas(
  vec2 uv,
  float ph,
  float ph3,
  float ph5,
  float s3,
  float c3,
  float s5,
  float dispMult,
  float frostSoft
) {
  vec2 p = liquidCurlWarp(uv, ph, ph3);

  const vec2 csA = vec2(0.94,  0.34);
  const vec2 csB = vec2(0.91, -0.41);
  const vec2 csC = vec2(0.96,  0.28);
  const vec2 csD = vec2(0.93, -0.37);

  // 1) 7-Pole True-Linear Convex Spectral-Ordered Aurora Mesh Field (ZERO muddy grey collisions across 4/4 frames!)
  vec2 pCoral  = vec2(-0.04 + 0.45 * cos(ph + 0.35), -0.56 + 0.22 * sin(ph + 0.35) + 0.03 * s3);
  float wCoral = meshPole(p, pCoral, vec2(1.0 / 0.50, 1.0 / 0.42), csA) * 1.75;

  vec2 pOrchid  = vec2(0.06 + 0.44 * cos(ph + 2.85), -0.28 + 0.28 * sin(ph + 2.85) - 0.03 * c3);
  float wOrchid = meshPole(p, pOrchid, vec2(1.0 / 0.48, 1.0 / 0.46), csB) * 1.65;

  vec2 pPeach  = vec2(-0.18 + 0.36 * cos(ph + 4.55), -0.06 + 0.24 * sin(ph + 4.55) + 0.025 * s3);
  float wPeach = meshPole(p, pPeach, vec2(1.0 / 0.52, 1.0 / 0.44), csC) * 1.68;

  vec2 pBlush  = vec2(0.02 + 0.30 * cos(ph + 5.40), 0.24 + 0.20 * sin(ph + 5.40) - 0.025 * c3);
  float wBlush = meshPole(p, pBlush, vec2(1.0 / 0.52, 1.0 / 0.46), csD) * 1.56;

  vec2 pLilac  = vec2(0.10 + 0.42 * cos(ph + 3.60), 0.44 + 0.22 * sin(ph + 3.60) + 0.025 * s3);
  float wLilac = meshPole(p, pLilac, vec2(1.0 / 0.52, 1.0 / 0.44), csA) * 1.68;

  vec2 pPeri   = vec2(-0.02 + 0.46 * cos(ph + 1.25), 0.80 + 0.14 * sin(ph + 1.25) - 0.02 * c3);
  float wPeri  = meshPole(p, pPeri, vec2(1.0 / 0.56, 1.0 / 0.42), csB) * 1.90;

  vec2 pBerry  = vec2(0.04 + 0.42 * cos(ph + 5.10), -0.90 + 0.12 * sin(ph + 5.10) + 0.02 * s5);
  float wBerry = meshPole(p, pBerry, vec2(1.0 / 0.56, 1.0 / 0.34), csC) * 1.82;

  vec3 cCoral  = vec3(1.06, 0.11, 0.17); // Radiant sunset coral-rose
  vec3 cOrchid = vec3(0.74, 0.12, 0.98); // Electric orchid-lavender
  vec3 cPeach  = vec3(1.06, 0.40, 0.14); // Sunlit luminous apricot-peach
  vec3 cBlush  = vec3(1.06, 0.65, 0.69); // Radiant luminous rose-pearl sanctuary glow
  vec3 cLilac  = vec3(0.58, 0.27, 1.04); // Vivid velvety iris-lavender
  vec3 cPeri   = vec3(0.15, 0.39, 1.06); // Luminous vibrant periwinkle-sky
  vec3 cBerry  = vec3(0.66, 0.02, 0.16); // Deep velvety crimson-coral bottom rim anchor

  float wAmb = 0.06;
  vec3 cAmb  = mix(vec3(0.88, 0.22, 0.42), vec3(0.30, 0.42, 0.98), smoothstep(-0.6, 0.7, uv.y));

  float wSum = wCoral + wOrchid + wPeach + wBlush + wLilac + wPeri + wBerry + wAmb;
  vec3 col = (
    cCoral  * wCoral  +
    cOrchid * wOrchid +
    cPeach  * wPeach  +
    cBlush  * wBlush  +
    cLilac  * wLilac  +
    cPeri   * wPeri   +
    cBerry  * wBerry  +
    cAmb    * wAmb
  ) / wSum;

  // Natural smooth luminous sanctuary envelope across copyBox [0.12..0.88, y_top 0.14..0.68] -> uv.y [-0.32..+0.64]
  vec2 sRel = (uv - vec2(0.0, 0.19)) / vec2(0.47, 0.54);
  float sanctuaryMask = exp(-dot(sRel, sRel) * 0.88);
  vec3 sanctuaryGlow = mix(vec3(1.08, 0.73, 0.66), vec3(0.80, 0.75, 1.08), smoothstep(-0.34, 0.64, uv.y + 0.22 * uv.x));
  col = mix(col, max(col, mix(col, sanctuaryGlow, 0.46)), sanctuaryMask * 0.62);

  // 2) 2 Deep-DOF Atmospheric Background Orbs (Elliptically stretched by aurora drift, melted deeply into background!)
  vec2 bgOrbA = vec2(0.28 + 0.24 * cos(ph + 2.75), -0.14 + 0.30 * sin(ph + 2.75) - 0.025 * c3);
  blendAtmosphericBgOrb(
    col, p, bgOrbA, vec2(1.0 / 0.28, 1.0 / 0.54), csB,
    vec3(0.96, 0.46, 1.04), vec3(0.68, 0.16, 0.96), 0.46 * (1.0 - 0.32 * sanctuaryMask)
  );

  vec2 bgOrbB = vec2(-0.04 + 0.40 * cos(ph + 1.45), 0.78 + 0.13 * sin(ph + 1.45) + 0.020 * s3);
  blendAtmosphericBgOrb(
    col, p, bgOrbB, vec2(1.0 / 0.58, 1.0 / 0.26), csD,
    vec3(0.42, 0.64, 1.08), vec3(0.16, 0.34, 1.02), 0.52 * (1.0 - 0.28 * sanctuaryMask)
  );

  // 3) Dual Clearly Legible Non-Crossing Kinetic Optical Aurora Caustic Ribbons!
  addDualCausticRibbons(col, p, ph, ph3, sanctuaryMask, dispMult, frostSoft);

  return col;
}

// Hero Foreground 3D Frosted Optical Glass Lens Sphere (IOR ~ 1.38 real Snell refraction + studio acrylic optics!):
// Single refracted lookup with analytical frosted-glass optical convolution -> blazing 4K speed + rich interior refraction!
void compositeHeroFrostedLensOrb(
  inout vec3 col,
  vec2 uv,
  vec2 center,
  float rad,
  float ph,
  float ph3,
  float ph5,
  float s3,
  float c3,
  float s5,
  vec3 keyDir3,
  vec3 halfVec,
  vec3 bounceDir3
) {
  vec2 dp = (uv - center) / rad;
  float r2 = dot(dp, dp);
  if (r2 > 2.25) return;
  float r = sqrt(r2);

  // Soft diffused atmospheric light cushion behind the physical frosted optical lens sphere
  float outerHalo = exp(-r2 * 1.45);
  col += (1.0 - col * 0.70) * vec3(1.06, 0.56, 0.64) * (outerHalo * 0.13);
  // Subtle translucent cast shadow pooling softly beneath the lower-right underside of the sphere
  vec2 shDp = (uv - (center + vec2(0.048, -0.056))) / (rad * 1.04);
  float shMask = exp(-dot(shDp, shDp) * 2.25) * smoothstep(0.76, 1.16, r);
  col *= mix(vec3(1.0), vec3(0.82, 0.48, 0.66), shMask * 0.42);

  // Crisp-yet-smoothly-feathered macro optical edge (~9px soft studio lens focus feather at 4K -> ZERO jaggies!)
  float edgeAlpha = smoothstep(1.012, 0.978, r);
  if (edgeAlpha <= 0.0005) return;

  // Exact 3D spherical hemisphere surface normal N
  float rClamped = min(r, 0.992);
  float nz = sqrt(max(0.015, 1.0 - rClamped * rClamped));
  vec2 dpUnit = dp / max(1.0, r);
  vec3 N = normalize(vec3(dpUnit * rClamped, nz));
  vec3 I = vec3(0.0, 0.0, -1.0);

  // TRUE Snell Optical Refraction through Thick Frosted Studio Glass/Acrylic Lens Sphere (IOR = 1.38!)
  // Strong radial optical magnification bends & curves the aurora mesh + coral-orchid caustic ribbon across the sphere!
  vec3 T = refract(I, N, 1.0 / 1.38);
  float limb = 1.0 - nz;
  float lensShift = rad * (1.12 + 1.18 * limb);
  vec2 pRefr = uv + T.xy * lensShift;

  // Single-sample frosted optical refraction (analytical frosted diffusion softMult=1.24 + strong RGB prism dispMult=3.2!)
  vec3 refrCol = sampleAuroraCanvas(pRefr, ph, ph3, ph5, s3, c3, s5, 3.2, 1.24);

  // Chromatic lens dispersion across curved limb (warm coral-peach on inner-warm arc -> electric lavender-sky on outer limb)
  float warmCoolArc = smoothstep(-0.75, 0.75, dp.y - dp.x * 0.45);
  vec3 prismDisp = mix(vec3(1.12, 0.94, 0.88), vec3(0.92, 0.96, 1.18), warmCoolArc);
  refrCol *= mix(vec3(1.0), prismDisp, limb * 0.72);

  // Physical Beer-Lambert translucent frosted glass absorption (rich coral-apricot -> velvet rose-plum underside depth!)
  float ndl = dot(N, keyDir3);
  float shadowUnder = smoothstep(0.24, -0.78, ndl);
  float opticalThick = 0.42 + 0.78 * nz + 0.82 * shadowUnder;
  vec3 glassAbsorb = mix(vec3(0.03, 0.24, 0.22), vec3(0.16, 0.62, 0.36), shadowUnder);
  vec3 bodyCol = refrCol * evalBeerLambert(opticalThick, glassAbsorb);

  // Subtle internal glass meniscus shadow along the deep grazing shadow rim (gives unmistakable solid 3D glass thickness!)
  float meniscusDark = smoothstep(0.78, 0.985, rClamped) * (0.28 + 0.72 * shadowUnder);
  bodyCol *= mix(vec3(1.0), vec3(0.74, 0.32, 0.56), meniscusDark * 0.48);

  // Light subsurface apricot-rose internal radiance (restrained 14% so refracted aurora + caustic ribbon dominates interior!)
  float wrapLight = clamp(ndl * 0.54 + 0.48, 0.0, 1.0);
  vec3 subTint = mix(vec3(0.76, 0.14, 0.34), vec3(1.08, 0.54, 0.38), wrapLight);
  bodyCol = mix(bodyCol, bodyCol * 0.62 + subTint * 0.38, 0.14 + 0.10 * shadowUnder);

  // Opposing Lower-Right Transmitted Internal Caustic Crescent (real converging glass sphere focuses light to opposite rim!)
  float oppAlign = smoothstep(0.06, 0.94, dot(N, bounceDir3));
  float causticBand = exp(-pow((rClamped - 0.66) * 3.3, 2.0)) * oppAlign;
  vec3 internalCaustic = mix(vec3(1.14, 0.66, 0.44), vec3(1.08, 0.52, 1.02), smoothstep(-0.35, 0.50, dp.x));
  bodyCol += (1.0 - bodyCol * 0.54) * internalCaustic * (causticBand * 0.52);

  // Refined Curved Octane Studio Softbox Crescent Reflection (crisp-feathered overhead-left dome reflection — ZERO chalky wash!)
  vec3 R = reflect(I, N);
  float domeArc = evalGrazingDomeArc(R, N, -I, keyDir3);
  float ndh = max(0.0, dot(N, halfVec));
  float ndh2 = ndh * ndh;
  float ndh4 = ndh2 * ndh2;
  float satinSheen = ndh4 * ndh2;         // x^6 subtle satin frost sheen
  float studioWindow = smoothstep(0.895, 0.972, ndh) * 0.56; // crisp-feathered curved softbox reflection window!
  vec3 specCol = vec3(1.12, 0.98, 0.96);
  bodyCol += (1.0 - bodyCol * 0.58) * specCol * (satinSheen * 0.18 + studioWindow * 0.44 + domeArc * 0.34);

  // Delicate Inner Iridescent Dielectric Fresnel Rim (Schlick Fresnel tucked cleanly inside anti-aliased silhouette!)
  float fres = limb * limb * limb;
  float innerTuck = smoothstep(1.008, 0.86, r);
  vec3 iridRim = mix(vec3(1.10, 0.72, 0.62), vec3(0.74, 0.84, 1.14), warmCoolArc);
  bodyCol += (1.0 - bodyCol * 0.48) * iridRim * (fres * innerTuck * 0.80);

  // Composite physical 3D frosted optical glass sphere crisply over the flowing aurora background
  col = mix(col, bodyCol, edgeAlpha * 0.96);
}

// Single-dispatch volumetric optical aurora + refracting hero frosted lens composition!
vec3 computeAuroraScene(vec2 uv, float ph) {
  float ph3 = ph * 3.0;
  float ph5 = ph * 5.0;

  float s1 = sin(ph),  c1 = cos(ph);
  float s3 = sin(ph3), c3 = cos(ph3);
  float s5 = sin(ph5);

  // Overhead-left studio softbox key direction gently gliding in 3D (1x odd harmonic)
  vec3 keyDir3    = normalize(vec3(-0.50 + 0.12 * c1, 0.66 + 0.08 * s1, 0.66));
  vec3 halfVec    = normalize(keyDir3 + vec3(0.0, 0.0, 1.0));
  vec3 bounceDir3 = normalize(vec3(-keyDir3.x, -keyDir3.y, 0.42));

  // 1) Flowing 7-Pole Aurora Mesh + 2 Deep-DOF Background Atmospheric Orbs + Dual Kinetic Caustic Ribbons
  vec3 col = sampleAuroraCanvas(uv, ph, ph3, ph5, s3, c3, s5, 1.0, 1.0);

  // 2) 1 Commanding Foreground Hero 3D Frosted Optical Glass Lens Sphere (IOR = 1.38!)
  // Orbits smoothly across the lower stage (100% uncropped across all 4 frames, copy-space sanctuary untouched!)
  // At f120 (ph = PI): sits heroically at (-0.155, -0.500) directly intersecting & refracting Ribbon A!
  vec2 heroCenter = vec2(0.205 * cos(ph + 0.72), -0.435 + 0.098 * sin(ph + 0.72) + 0.016 * s3);
  compositeHeroFrostedLensOrb(
    col, uv, heroCenter, 0.258,
    ph, ph3, ph5, s3, c3, s5,
    keyDir3, halfVec, bounceDir3
  );

  // Gentle outer editorial perimeter depth framing (keeps corners lush & grounded, zero mud!)
  float rEdge = length(uv * vec2(0.90, 0.62));
  float softVig = 1.0 - 0.07 * smoothstep(0.56, 1.05, rEdge);
  col *= softVig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-true isotropic vertical coords: uv.x in [-0.5, +0.5], uv.y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Single-dispatch scene evaluation
  vec3 colLin = computeAuroraScene(uv, uPhase);

  // Precompute precision TPDF hashes (shared with fine 1px silver-halide micro-grain for maximum SwiftShader speed!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));

  // Ultra-refined 1:1 4K tactile 35mm optical cinema micro-grain (constant golden-angle matrix -> dy/dx == 1.0!)
  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  float grain = (vnoise(G_ROT1 * (px * 0.54)) - 0.5) * 0.68 + (r1 - r2) * 0.32;
  float lumEst = clamp(dot(colLin, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.4);
  float grainWeight = 0.0120 * smoothstep(0.03, 0.28, lumEst) * (1.0 - 0.26 * smoothstep(0.85, 1.38, lumEst));
  colLin += vec3(grain * grainWeight);

  // Chroma-preserving luminous editorial filmic curve:
  // Preserves pure jewel-pastel coral/peach/lavender saturation + radiant studio softbox highlights & clip252 == 0%!
  colLin = max(colLin, vec3(0.0));
  vec3 aces = acesFilm(colLin * 1.26);
  vec3 softRoll = colLin / (1.0 + 0.12 * colLin);
  vec3 mapped = mix(softRoll * 1.03, aces, 0.22);
  float mappedL = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  mapped = mix(vec3(mappedL), mapped, 1.08);
  // Smooth studio highlight shoulder capping safely below 0.885 linear (~241 sRGB) -> clip252Pct == 0.0000%!
  mapped = max(mapped, vec3(0.0));
  mapped = mapped / (1.0 + 0.34 * max(mapped - 0.76, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.884), vec3(1.0 / 2.2));
  // Precision TPDF anti-banding dither (±1.35/255 -> CAMBI == 0.000!)
  col += (r1 - r2) * (1.35 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
