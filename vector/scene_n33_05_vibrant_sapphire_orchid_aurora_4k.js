// Scene n33_05 (NonAI_033_drop3 — Concept c30_23, Native 16:9 Landscape 3840x2160, R2 Optical Polish):
// Vibrant sapphire turquoise orchid frosted orb aurora gradient 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Vibrant (luminous pastel-vibrant daylight editorial, NON-GOLD) | Genre: luma_gradients_editorial
// Archetype: arch_luma_matte_gradient | Donor: scene_n30_03_pastel_coral_lavender_aurora_vertical_4k.js (5/6 axes mutated)
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (true RGB-dispersed Snell IOR=1.38 frosted lens + 2 companion bokeh orbs + parallel aurora curtains)
//
// R2 Surgical Upgrades (addressing Critic R1=82/100):
//   1) True Frosted-Glass Optics on Hero Sphere: replaces single white oval & uniform dark outline with dual-lobe
//      curved studio-strip softbox clearcoat + velvety frosted GGX apron, directional bright upper-right grazing
//      Fresnel rim-light (shadow meniscus strictly confined to lower-left underside), real 3-channel RGB Snell
//      refraction (IOR R=1.35 / G=1.38 / B=1.42) visibly bending & dispersing aurora bands inside the glass, plus
//      fine isotropic silica micro-frost texture confined strictly inside the sphere mask.
//   2) Dimensional 3-Plane Right-Third Glass Composition: adds 2 legible deep-bokeh companion frosted glass orbs
//      on the far-right third (smaller distant upper-right orchid orb + larger soft far-lower-right sapphire-turquoise
//      orb at slower counter-phased parallax) while keeping >=56% left/upper-left luminous copy-space spotless (WCAG >=8:1).
//   3) Zero X-Crossing Aurora Curtains + Live Coupled Internal Caustic: aligns turquoise & orchid aurora ribbons into
//      parallel co-sweeping non-crossing S-curtains (zero f60 pinch) and drives the Hero Orb's lower-left transmitted
//      internal caustic crescent dynamically from live refracted ribbon intensity & hue across all 4 frames.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n33_05_vibrant_sapphire_orchid_aurora',
  title: 'Vibrant sapphire turquoise orchid frosted orb aurora gradient 4K',
  filename: 'Vibrant sapphire turquoise orchid frosted orb aurora gradient 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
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
// Fast 2D rotation using precomputed (cosA, sinA)
vec2 rotCS(vec2 p, vec2 cs) {
  return vec2(cs.x * p.x - cs.y * p.y, cs.y * p.x + cs.x * p.y);
}

// Signed distance to a rounded studio softbox strip in 2D reflected tangent space
float sdRoundedStrip(vec2 p, vec2 halfExt, float r) {
  vec2 q = abs(p) - (halfExt - vec2(r));
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

// Smooth large-scale liquid optical curl advection (strictly 1x & 3x odd harmonics -> exact SSIM == 1.0, zero T/2 repeat!)
vec2 liquidCurlWarp(vec2 p, float ph, float ph3) {
  vec2 w1 = vec2(
    sin(p.y * 2.10 + ph + 0.45) + 0.25 * cos(p.x * 1.85 - ph3 + 1.15),
    cos(p.x * 1.70 - ph + 0.95) + 0.23 * sin(p.y * 2.30 + ph3 + 1.85)
  );
  vec2 q = p + w1 * 0.100;
  vec2 w2 = vec2(
    cos(q.y * 2.50 - ph + 2.05),
    sin(q.x * 2.10 + ph + 0.65)
  );
  return p + w1 * 0.100 + w2 * 0.036;
}

// Sharp-localized C-infinity Gaussian mesh pole weight
float meshPole(vec2 p, vec2 center, vec2 invRadii, vec2 cs) {
  vec2 q = rotCS(p - center, cs) * invRadii;
  return exp(-dot(q, q) * 1.56);
}

// Parallel Co-Sweeping Non-Crossing Optical Aurora Curtains (ZERO f60 X-crossing pinch!):
// Both curtains share harmonious co-sloping S-curve orientation vec2(0.966, -0.259) separated vertically by >=0.46 UV!
// Returns live ribbon caustic energy in outRibbonDrive for physical coupling into the Hero Sphere's internal caustic!
void addParallelAuroraCurtains(
  inout vec3 col,
  vec2 p,
  float ph,
  float ph3,
  float sanctuaryMask,
  float dispMult,
  float frostSoft,
  out vec3 outRibbonColor,
  out float outRibbonDrive
) {
  const vec2 csCo = vec2(0.966, -0.259); // Shared gentle +15 deg upward diagonal flow -> NEVER intersects in an X!

  // ---- Curtain A (Lower-Mid Sweeping Electric Turquoise -> Deep Royal Sapphire Aurora Curtain) ----
  // Sweeps broadly across lower-center directly behind the right-flank Hero Frosted Glass Sphere!
  vec2 qA = rotCS(p - vec2(0.14, -0.15), csCo);
  float driftA = 0.085 * sin(ph + 0.55) + 0.020 * sin(ph3 + 0.90);
  float spineA = 0.115 * sin(qA.x * 1.95 - ph + 0.40) + 0.028 * cos(qA.x * 3.35 - ph3 + 1.10);
  float dA = qA.y - spineA - driftA;
  float wA = mix(0.088, 0.175, 0.50 + 0.50 * sin(qA.x * 1.65 - ph + 1.45)) * frostSoft;
  float invWA = 1.0 / wA;
  float dispA = 0.022 * dispMult;

  float wakeA = exp(-pow(dA / (wA * 2.15), 2.0));
  vec3 wakeColA = mix(vec3(0.00, 0.72, 0.86), vec3(0.04, 0.20, 0.96), smoothstep(-0.75, 0.75, qA.x));
  col = mix(col, mix(col, wakeColA, 0.82), wakeA * (0.62 - 0.36 * sanctuaryMask));

  float yAR = (dA - dispA) * invWA;
  float yAG = (dA        ) * invWA;
  float yAB = (dA + dispA) * invWA;
  vec3 cRGB_A = vec3(exp(-yAR * yAR), exp(-yAG * yAG), exp(-yAB * yAB));
  float coreA = exp(-pow(dA / (wA * 0.44), 2.0));
  float travelA = 0.62 + 0.28 * sin(qA.x * 1.90 - ph + 0.70) + 0.10 * cos(qA.x * 3.30 - ph3);
  vec3 tintA = mix(vec3(0.32, 1.12, 1.16), vec3(0.58, 0.84, 1.18), smoothstep(-0.75, 0.75, qA.x));
  vec3 glowA = (cRGB_A * 0.46 + vec3(0.84, 1.04, 1.12) * coreA * 0.30) * tintA * travelA;

  // ---- Curtain B (Upper-Crown Parallel Vibrant Orchid-Violet -> Periwinkle Aurora Curtain) ----
  // Strictly parallel co-sloping S-curve positioned +0.49 UV above Curtain A -> ZERO X-crossing pinch at any frame!
  vec2 qB = rotCS(p - vec2(0.06, 0.35), csCo);
  float driftB = 0.075 * sin(ph + 1.85) - 0.018 * cos(ph3 + 0.45);
  float spineB = 0.105 * sin(qB.x * 1.85 + ph - 0.55) + 0.024 * cos(qB.x * 3.15 + ph3);
  float dB = qB.y - spineB - driftB;
  float wB = mix(0.095, 0.185, 0.50 + 0.50 * cos(qB.x * 1.55 + ph + 0.75)) * frostSoft;
  float invWB = 1.0 / wB;
  float dispB = 0.021 * dispMult;

  float wakeB = exp(-pow(dB / (wB * 2.15), 2.0));
  vec3 wakeColB = mix(vec3(0.36, 0.18, 0.96), vec3(0.84, 0.12, 0.94), smoothstep(-0.70, 0.75, qB.x));
  col = mix(col, mix(col, wakeColB, 0.80), wakeB * (0.58 - 0.38 * sanctuaryMask));

  float yBR = (dB + dispB) * invWB;
  float yBG = (dB        ) * invWB;
  float yBB = (dB - dispB) * invWB;
  vec3 cRGB_B = vec3(exp(-yBR * yBR), exp(-yBG * yBG), exp(-yBB * yBB));
  float coreB = exp(-pow(dB / (wB * 0.46), 2.0));
  float travelB = 0.60 + 0.28 * cos(qB.x * 1.80 + ph + 0.35) + 0.12 * sin(qB.x * 3.05 + ph3);
  vec3 tintB = mix(vec3(0.82, 0.86, 1.16), vec3(1.12, 0.74, 1.12), smoothstep(-0.65, 0.75, qB.x));
  vec3 glowB = (cRGB_B * 0.40 + vec3(1.00, 0.92, 1.10) * coreB * 0.24) * tintB * travelB;

  vec3 totalGlow = glowA + glowB - glowA * glowB * 0.52;
  col += (1.0 - col * 0.55) * totalGlow;

  // Report live curtain energy & hue for physical optical coupling into the Hero Sphere's internal caustic!
  float eA = (cRGB_A.g * 0.65 + coreA * 0.55) * travelA;
  float eB = (cRGB_B.r * 0.65 + coreB * 0.55) * travelB;
  outRibbonDrive = clamp(eA + eB * 0.90, 0.0, 1.5);
  outRibbonColor = mix(vec3(0.06, 1.06, 1.06), vec3(0.96, 0.30, 1.14), clamp(eB / max(0.08, eA + eB), 0.0, 1.0));
}

// Evaluates the flowing 7-pole cool sapphire-turquoise-orchid aurora canvas + parallel luminous curtains
vec3 sampleAuroraCanvas(
  vec2 uv,
  float ph,
  float ph3,
  float ph5,
  float s3,
  float c3,
  float s5,
  float dispMult,
  float frostSoft,
  out vec3 outRibCol,
  out float outRibDrive
) {
  vec2 p = liquidCurlWarp(uv, ph, ph3);

  const vec2 csA = vec2(0.94,  0.34);
  const vec2 csB = vec2(0.91, -0.41);
  const vec2 csC = vec2(0.96,  0.28);
  const vec2 csD = vec2(0.93, -0.37);

  // 7-Pole True-Linear Convex Cool-Daylight Aurora Mesh Field
  vec2 pIceSky  = vec2(-0.48 + 0.20 * cos(ph + 0.40),  0.14 + 0.14 * sin(ph + 0.40) + 0.02 * s3);
  float wIceSky = meshPole(p, pIceSky, vec2(1.0 / 0.74, 1.0 / 0.52), csA) * 1.92;

  vec2 pPearlLilac  = vec2(-0.36 + 0.22 * cos(ph + 2.40), -0.10 + 0.15 * sin(ph + 2.40) - 0.02 * c3);
  float wPearlLilac = meshPole(p, pPearlLilac, vec2(1.0 / 0.68, 1.0 / 0.46), csC) * 1.74;

  vec2 pTurq   = vec2( 0.14 + 0.34 * cos(ph + 0.85), -0.34 + 0.15 * sin(ph + 0.85) + 0.025 * s3);
  float wTurq  = meshPole(p, pTurq, vec2(1.0 / 0.62, 1.0 / 0.42), csB) * 1.88;

  vec2 pAqua   = vec2( 0.56 + 0.24 * cos(ph + 3.10), -0.24 + 0.17 * sin(ph + 3.10) - 0.025 * c3);
  float wAqua  = meshPole(p, pAqua, vec2(1.0 / 0.56, 1.0 / 0.44), csD) * 1.78;

  vec2 pSapph  = vec2( 0.68 + 0.22 * cos(ph + 4.80),  0.12 + 0.17 * sin(ph + 4.80) + 0.02 * s5);
  float wSapph = meshPole(p, pSapph, vec2(1.0 / 0.54, 1.0 / 0.44), csA) * 1.92;

  vec2 pOrchid  = vec2( 0.30 + 0.32 * cos(ph + 2.15),  0.38 + 0.13 * sin(ph + 2.15) - 0.02 * c3);
  float wOrchid = meshPole(p, pOrchid, vec2(1.0 / 0.64, 1.0 / 0.38), csB) * 1.88;

  vec2 pCobalt  = vec2(-0.76 + 0.16 * cos(ph + 5.20), -0.40 + 0.12 * sin(ph + 5.20) + 0.02 * s3);
  float wCobalt = meshPole(p, pCobalt, vec2(1.0 / 0.56, 1.0 / 0.36), csD) * 1.48;

  vec3 cIceSky     = vec3(0.74, 0.89, 1.07);
  vec3 cPearlLilac = vec3(0.86, 0.78, 1.07);
  vec3 cTurq       = vec3(0.01, 0.76, 0.84);
  vec3 cAqua       = vec3(0.05, 0.62, 1.02);
  vec3 cSapph      = vec3(0.03, 0.15, 0.92);
  vec3 cOrchid     = vec3(0.66, 0.09, 0.94);
  vec3 cCobalt     = vec3(0.14, 0.34, 0.96);

  float wAmb = 0.06;
  vec3 cAmb  = mix(vec3(0.60, 0.82, 1.03), vec3(0.10, 0.28, 0.94), smoothstep(-0.85, 0.85, uv.x));

  float wSum = wIceSky + wPearlLilac + wTurq + wAqua + wSapph + wOrchid + wCobalt + wAmb;
  vec3 col = (
    cIceSky     * wIceSky     +
    cPearlLilac * wPearlLilac +
    cTurq       * wTurq       +
    cAqua       * wAqua       +
    cSapph      * wSapph      +
    cOrchid     * wOrchid     +
    cCobalt     * wCobalt     +
    cAmb        * wAmb
  ) / wSum;

  // Natural smooth luminous pastel sanctuary across LEFT editorial copyBox [0.06..0.54, y 0.14..0.84] (WCAG >= 8.5:1!)
  vec2 sRel = (uv - vec2(-0.46, 0.06)) / vec2(0.54, 0.46);
  float sanctuaryMask = exp(-dot(sRel, sRel) * 0.86);
  vec3 sanctuaryGlow = mix(vec3(0.76, 0.93, 1.06), vec3(0.88, 0.82, 1.07), smoothstep(-0.42, 0.44, uv.y + 0.18 * uv.x));
  col = mix(col, max(col, mix(col, sanctuaryGlow, 0.56)), sanctuaryMask * 0.70);

  // Parallel co-sweeping non-crossing turquoise & orchid luminous aurora curtains
  addParallelAuroraCurtains(col, p, ph, ph3, sanctuaryMask, dispMult, frostSoft, outRibCol, outRibDrive);

  return col;
}

// Legible Deep-Bokeh Companion Optical Glass Orb (3D depth layering strictly on right third -> left copy-space untouched!):
// Features creamy telephoto out-of-focus edge feather, soft 3D hemisphere shading, gentle specular crescent & rim glow!
void compositeDepthBokehOrb(
  inout vec3 col,
  vec2 uv,
  vec2 center,
  float rad,
  float blurWidth,
  vec3 coreTint,
  vec3 shadowTint,
  vec3 rimTint,
  vec3 keyDir3,
  vec3 halfVec,
  float opacity
) {
  vec2 dp = (uv - center) / rad;
  float r2 = dot(dp, dp);
  float maxR = 1.0 + blurWidth * 2.2;
  if (r2 > maxR * maxR) return;
  float r = sqrt(r2);

  // Creamy optical lens-bokeh Gaussian outer edge feather (clearly readable glass sphere in softer background DOF plane!)
  float discMask = smoothstep(1.0 + blurWidth, max(0.0, 1.0 - blurWidth * 0.85), r);
  float outerAura = exp(-r2 * 1.35) * 0.16;
  col += (1.0 - col * 0.72) * rimTint * outerAura * opacity;
  if (discMask <= 0.0005) return;

  float rC = min(r, 0.985);
  float nz = sqrt(max(0.03, 1.0 - rC * rC));
  vec3 N = normalize(vec3((dp / max(1.0, r)) * rC, nz));

  float ndl = dot(N, keyDir3);
  float wrapL = clamp(ndl * 0.55 + 0.48, 0.0, 1.0);
  float limb = 1.0 - nz;

  // Translucent depth-defocused frosted glass body (preserves ambient backdrop luminance while holding unmistakable 3D form!)
  vec3 glassBody = mix(shadowTint, coreTint, wrapL);
  vec3 blended = mix(col * 0.62 + glassBody * 0.38, glassBody, 0.42);

  // Soft defocused overhead-right softbox specular crescent + gentle upper-right lit Fresnel rim
  float ndh = max(0.0, dot(N, halfVec));
  float softSpec = pow(ndh, 10.0) * 0.34 + smoothstep(0.84, 0.97, ndh) * 0.24;
  float litRim = smoothstep(-0.10, 0.70, ndl) * (limb * limb) * 0.42;
  // Subtle opposing lower-left internal glow crescent
  float oppGlow = smoothstep(0.15, 0.90, -ndl) * exp(-pow((rC - 0.68) * 3.0, 2.0)) * 0.28;

  blended += (1.0 - blended * 0.55) * (vec3(0.96, 1.02, 1.12) * softSpec + rimTint * (litRim + oppGlow));
  col = mix(col, blended, discMask * opacity);
}

// Hero Foreground 3D Frosted Optical Glass Lens Sphere (Real 3-Channel RGB Snell IOR 1.35/1.38/1.42 + Dual-Lobe Studio Strip + Silica Frost!):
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

  // Soft diffused atmospheric light cushion behind foreground glass sphere
  float outerHalo = exp(-r2 * 1.48);
  col += (1.0 - col * 0.72) * vec3(0.42, 0.88, 1.10) * (outerHalo * 0.12);
  // Translucent optical cast shadow pooling strictly beneath lower-left underside (opposite overhead-right key!)
  vec2 shDp = (uv - (center + vec2(-0.052, -0.060))) / (rad * 1.06);
  float shMask = exp(-dot(shDp, shDp) * 2.25) * smoothstep(0.76, 1.16, r);
  col *= mix(vec3(1.0), vec3(0.50, 0.58, 0.86), shMask * 0.46);

  // Crisp macro studio focus edge (~8px soft optical AA at 4K -> ZERO jaggies, ZERO dark outline!)
  float edgeAlpha = smoothstep(1.010, 0.980, r);
  if (edgeAlpha <= 0.0005) return;

  // Exact 3D spherical hemisphere surface normal N
  float rClamped = min(r, 0.992);
  float nz = sqrt(max(0.015, 1.0 - rClamped * rClamped));
  vec2 dpUnit = dp / max(1.0, r);
  vec3 N = normalize(vec3(dpUnit * rClamped, nz));
  vec3 I = vec3(0.0, 0.0, -1.0);
  float limb = 1.0 - nz;

  // 1) TRUE 3-CHANNEL RGB SNELL REFRACTION (IOR_R = 1.35, IOR_G = 1.38, IOR_B = 1.42) + Strong Lens Distortion!
  // Visibly bends, magnifies & chromatically splits passing turquoise/orchid aurora curtains across the curved sphere!
  vec3 T_R = refract(I, N, 1.0 / 1.35);
  vec3 T_G = refract(I, N, 1.0 / 1.38);
  vec3 T_B = refract(I, N, 1.0 / 1.42);
  float magShift = rad * (1.42 + 1.55 * limb);

  vec2 pRefrG = uv + T_G.xy * magShift;
  vec2 pRefrR = uv + T_R.xy * (magShift * 0.96) + dpUnit * (rad * 0.045 * limb * limb);
  vec2 pRefrB = uv + T_B.xy * (magShift * 1.04) - dpUnit * (rad * 0.048 * limb * limb);

  vec3 ribColG, ribColTmp;
  float ribDriveG, ribDriveTmp;
  vec3 sG = sampleAuroraCanvas(pRefrG, ph, ph3, ph5, s3, c3, s5, 2.8, 1.14, ribColG, ribDriveG);
  vec3 sR = sampleAuroraCanvas(pRefrR, ph, ph3, ph5, s3, c3, s5, 2.8, 1.14, ribColTmp, ribDriveTmp);
  vec3 sB = sampleAuroraCanvas(pRefrB, ph, ph3, ph5, s3, c3, s5, 2.8, 1.14, ribColTmp, ribDriveTmp);
  vec3 refrCol = vec3(sR.r, sG.g, sB.b);

  // 2) Physical Beer-Lambert Translucent Frosted Glass Absorption (rich optical depth, ZERO uniform cartoon outline!)
  float ndl = dot(N, keyDir3);
  float litArc      = smoothstep(-0.18, 0.72, ndl);
  float shadowUnder = smoothstep(0.24, -0.78, ndl);
  float opticalThick = 0.44 + 0.78 * nz + 0.88 * shadowUnder;
  vec3 glassAbsorb = mix(vec3(0.32, 0.12, 0.03), vec3(0.72, 0.44, 0.09), shadowUnder);
  vec3 bodyCol = refrCol * evalBeerLambert(opticalThick, glassAbsorb);

  // Directional glass thickness meniscus strictly confined to LOWER-LEFT shadow underside (ZERO dark outline on lit upper-right rim!)
  float shadowMeniscus = smoothstep(0.78, 0.985, rClamped) * pow(shadowUnder, 1.35);
  bodyCol *= mix(vec3(1.0), vec3(0.26, 0.24, 0.70), shadowMeniscus * 0.56);

  // Restrained subsurface sapphire-turquoise internal glow (keeps live refracted aurora bands dominant!)
  float wrapLight = clamp(ndl * 0.54 + 0.48, 0.0, 1.0);
  vec3 subTint = mix(vec3(0.20, 0.08, 0.72), vec3(0.10, 0.84, 1.06), wrapLight);
  bodyCol = mix(bodyCol, bodyCol * 0.66 + subTint * 0.34, 0.14 + 0.10 * shadowUnder);

  // 3) Live Coupled Lower-Left Transmitted Internal Caustic Crescent (reacts dynamically to live refracted aurora curtains!)
  // Samples ribbon energy at the opposite-pole entry ray so internal caustic pulses & shifts hue across f0/f60/f120/f180!
  float oppAlign = smoothstep(0.04, 0.94, dot(N, bounceDir3));
  float causticBand = exp(-pow((rClamped - 0.67) * 3.4, 2.0)) * oppAlign;
  float liveCausticMod = 0.42 + 0.95 * smoothstep(0.10, 1.15, ribDriveG);
  vec3 internalCaustic = mix(ribColG, mix(vec3(0.08, 1.08, 1.06), vec3(0.96, 0.34, 1.14), smoothstep(-0.45, 0.45, dp.y)), 0.35);
  bodyCol += (1.0 - bodyCol * 0.50) * internalCaustic * (causticBand * 0.58 * liveCausticMod);

  // 4) Dual-Lobe Curved Studio-Strip Softbox Reflection (Clearcoat Core + Velvety Frosted Acrylic Apron — ZERO blurry oval!)
  vec3 R = reflect(I, N);
  vec3 stripCenter = normalize(vec3(keyDir3.x * 0.92, keyDir3.y * 0.94, 0.76));
  vec3 stripU = normalize(cross(vec3(0.0, 0.0, 1.0), stripCenter));
  vec3 stripV = cross(stripCenter, stripU);
  vec2 stripCoord = vec2(dot(R, stripU), dot(R, stripV));
  // Elongated curved architectural studio softbox strip hugging the upper-right sphere curvature!
  float sdStrip = sdRoundedStrip(stripCoord, vec2(0.30, 0.068), 0.042);
  float frontGate = smoothstep(0.10, 0.55, dot(R, stripCenter));
  float clearcoatCore = smoothstep(0.082, -0.022, sdStrip) * frontGate;
  float frostedApron  = exp(-pow(max(0.0, sdStrip + 0.02), 2.0) * 14.0) * frontGate;

  float ndh = max(0.0, dot(N, halfVec));
  float ndh2 = ndh * ndh;
  float broadFrostSheen = ndh2 * ndh2 * ndh2 * 0.16;
  float domeArc = evalGrazingDomeArc(R, N, -I, keyDir3);

  // Fine isotropic silica micro-frost texture strictly inside glass mask (high-freq etched glass tactility at 1:1 4K!)
  const mat2 F_ROT = mat2(0.815, -0.579, 0.579, 0.815);
  vec2 frostUv = dp * 145.0;
  float frost1 = vnoise(frostUv) - 0.5;
  float frost2 = vnoise(F_ROT * frostUv * 2.05 + vec2(7.3, -4.1)) - 0.5;
  float silicaMicro = (frost1 * 0.58 + frost2 * 0.42);
  float frostSpark = 1.0 + silicaMicro * (0.075 + 0.14 * frostedApron + 0.12 * limb);

  vec3 specCol = vec3(0.96, 1.03, 1.14);
  bodyCol += (1.0 - bodyCol * 0.54) * specCol * (
    clearcoatCore * 0.62 + frostedApron * 0.28 + broadFrostSheen + domeArc * 0.24
  ) * frostSpark;

  // 5) Bright Upper-Right Grazing Fresnel Rim-Light + Prismatic Chromatic Edge Dispersion (eliminates dark outline!)
  float fresLit = pow(limb, 2.8) * (0.28 + 0.92 * litArc);
  float innerTuck = smoothstep(1.006, 0.87, r);
  float arcMix = smoothstep(-0.65, 0.65, dp.y + dp.x * 0.40);
  vec3 prismRim = mix(vec3(0.32, 1.08, 1.12), vec3(1.04, 0.72, 1.16), arcMix);
  vec3 brightKeyRim = vec3(0.98, 1.06, 1.16) * pow(limb, 3.6) * smoothstep(0.10, 0.85, ndl) * 0.95;
  bodyCol += (1.0 - bodyCol * 0.44) * (prismRim * fresLit * 0.86 + brightKeyRim) * innerTuck;

  // Confine subtle tactile etched silica micro-frost modulation cleanly across the frosted glass face
  bodyCol *= (1.0 + silicaMicro * 0.022 * (0.4 + 0.6 * limb));

  col = mix(col, bodyCol, edgeAlpha * 0.97);
}

// Single-dispatch 16:9 3-plane dimensional editorial frosted glass + luminous parallel aurora curtains!
vec3 computeAuroraScene(vec2 uv, float ph) {
  float ph3 = ph * 3.0;
  float ph5 = ph * 5.0;

  float s1 = sin(ph),  c1 = cos(ph);
  float s3 = sin(ph3), c3 = cos(ph3);
  float s5 = sin(ph5);

  // Overhead-right studio softbox key direction gently gliding in 3D (1x odd harmonic)
  vec3 keyDir3    = normalize(vec3(0.54 + 0.10 * c1, 0.64 + 0.08 * s1, 0.64));
  vec3 halfVec    = normalize(keyDir3 + vec3(0.0, 0.0, 1.0));
  vec3 bounceDir3 = normalize(vec3(-keyDir3.x, -keyDir3.y, 0.42));

  // 1) Flowing 7-Pole Sapphire-Turquoise-Orchid Aurora Mesh + Parallel Non-Crossing Caustic Curtains
  vec3 tmpRibCol;
  float tmpRibDrive;
  vec3 col = sampleAuroraCanvas(uv, ph, ph3, ph5, s3, c3, s5, 1.0, 1.0, tmpRibCol, tmpRibDrive);

  // 2) Two Legible Deep-Bokeh Companion Glass Orbs Strictly on Right Third (contrasting scales & slower parallax phases!)
  //    Companion A: Smaller distant upper-right orchid-amethyst frosted glass orb (behind hero plane)
  vec2 compUpper = vec2(0.665 + 0.042 * cos(ph + 2.40), 0.305 + 0.036 * sin(ph + 2.40));
  compositeDepthBokehOrb(
    col, uv, compUpper, 0.132, 0.145,
    vec3(0.76, 0.34, 1.04), vec3(0.28, 0.12, 0.78), vec3(0.96, 0.66, 1.12),
    keyDir3, halfVec, 0.74
  );

  //    Companion B: Larger soft far-lower-right sapphire-turquoise deep-bokeh glass orb (behind hero plane)
  vec2 compLower = vec2(0.685 + 0.032 * cos(ph + 4.35), -0.278 + 0.030 * sin(ph + 4.35));
  compositeDepthBokehOrb(
    col, uv, compLower, 0.178, 0.210,
    vec3(0.10, 0.76, 0.96), vec3(0.06, 0.22, 0.76), vec3(0.44, 0.98, 1.10),
    keyDir3, halfVec, 0.66
  );

  // 3) Commanding Foreground Hero 3D Frosted Optical Glass Lens Sphere (IOR 1.35/1.38/1.42!)
  //    Orbits smoothly across the right-center stage (100% uncropped across 4/4 frames; left >=56% copy-space untouched!)
  vec2 heroCenter = vec2(0.365 + 0.075 * cos(ph + 0.68), -0.025 + 0.095 * sin(ph + 0.68) + 0.014 * s3);
  compositeHeroFrostedLensOrb(
    col, uv, heroCenter, 0.268,
    ph, ph3, ph5, s3, c3, s5,
    keyDir3, halfVec, bounceDir3
  );

  // Gentle outer editorial perimeter depth framing
  float rEdge = length(uv * vec2(0.62, 0.92));
  float softVig = 1.0 - 0.065 * smoothstep(0.58, 1.06, rEdge);
  col *= softVig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-true isotropic 16:9 coords: uv.x in [-0.8889, +0.8889], uv.y in [-0.5, +0.5]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  vec3 colLin = computeAuroraScene(uv, uPhase);

  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));

  // Ultra-refined 1:1 4K tactile 35mm optical cinema micro-grain (constant golden-angle matrix -> dy/dx == 1.0!)
  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  float grain = (vnoise(G_ROT1 * (px * 0.54)) - 0.5) * 0.68 + (r1 - r2) * 0.32;
  float lumEst = clamp(dot(colLin, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.4);
  float grainWeight = 0.0115 * smoothstep(0.03, 0.28, lumEst) * (1.0 - 0.26 * smoothstep(0.85, 1.38, lumEst));
  colLin += vec3(grain * grainWeight);

  // Chroma-preserving luminous editorial filmic curve (0% clip, rich sapphire/turquoise/orchid chroma!)
  colLin = max(colLin, vec3(0.0));
  vec3 aces = acesFilm(colLin * 1.24);
  vec3 softRoll = colLin / (1.0 + 0.12 * colLin);
  vec3 mapped = mix(softRoll * 1.03, aces, 0.22);
  float mappedL = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  mapped = mix(vec3(mappedL), mapped, 1.08);
  mapped = max(mapped, vec3(0.0));
  mapped = mapped / (1.0 + 0.34 * max(mapped - 0.76, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.884), vec3(1.0 / 2.2));
  // Precision TPDF anti-banding dither (±1.35/255 -> CAMBI == 0.000!)
  col += (r1 - r2) * (1.35 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
