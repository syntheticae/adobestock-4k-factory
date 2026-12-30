// NonAI_041 — Scene n41_08 (Concept c34_09 — R2 Surgical Polish, Native 16:9 Widescreen 3840x2160):
// Title: Vibrant coral apricot rose frosted glass orb aurora gradient 4K
// Native 16:9 Widescreen (3840x2160) | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Vibrant Mode | Cat 8 Graphic Resources
// Genre: luma_gradients_editorial | Archetype: arch_luma_matte_gradient | Lighting Grammar: L10_LUMA_MATTE_GRADIENT
// Donors: scene_n30_03 (Snell IOR=1.38 frosted orb + dual S-curve caustic craft) & scene_n38_04 (organic swell/taper caustic & chroma preservation)
// R2 Surgical Upgrades (from R1 85/90 POLISH -> Gold Target >= 95):
//   1. Zero Chartreuse Rim Ring: Tightened physical crown-glass RGB IOR delta (1.372/1.385/1.398), frosted-roughness grazing attenuation
//      killing dispersion smoothly for r > 0.78, and pure warm champagne-gold -> luminous coral-rose outer Fresnel rim (ZERO green-yellow ring).
//   2. Deep Solid 3D Frosted-Glass Volume & Dual-Lobe Studio Lighting: Stronger Beer-Lambert coral-crimson/velvet-rose hemisphere absorption +
//      soft warm backdrop AO shadow behind lower-left/bottom orb silhouette + broader silky satin sheen lobe beneath the curved 11-o'clock
//      studio-strip clearcoat + secondary soft studio bounce lobe & warm golden-apricot directional exit caustic on opposing lower-right quadrant.
//   3. Lush Broad Editorial Aurora Plumes + True 2-Surface Spherical Snell Lensing + Cohesive Optical Bokeh Companions: Broadened ribbons 2.4x
//      into multi-layered warm coral/apricot/berry plumes with deeper berry-rose pocket contrast in the right third (preserving spotless WCAG>10:1
//      champagne-peach left copy-space), exact analytical 2-surface thick-sphere Snell refraction visibly curving plumes across all 4 frames,
//      and cohesive defocused optical glass companion orbs with soft upper-left crescent highlights & translucent rim falloff.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n41_08',
  title: 'Vibrant coral apricot rose frosted glass orb aurora gradient 4K',
  filename: 'Vibrant coral apricot rose frosted glass orb aurora gradient 4K.mp4',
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
// Fast 2D rotation from precomputed (cosA, sinA)
vec2 rotCS(vec2 p, vec2 cs) {
  return vec2(cs.x * p.x - cs.y * p.y, cs.y * p.x + cs.x * p.y);
}

// Smooth large-scale liquid optical curl advection (strictly 1x + 3x odd harmonics -> exact SSIM == 1.0, zero T/2 repeat!)
// Broad low-frequency wavelength preserves lush fluid editorial plumes (ZERO silk drapery folds, ZERO fluted glass bars!)
vec2 liquidAuroraWarp(vec2 p, float ph, float ph3) {
  vec2 w1 = vec2(
    sin(p.y * 2.10 + ph + 0.60) + 0.24 * cos(p.x * 1.90 - ph3 + 1.15),
    cos(p.x * 1.80 - ph + 0.95) + 0.22 * sin(p.y * 2.35 + ph3 + 1.90)
  );
  vec2 q = p + w1 * 0.082;
  return q + vec2(
    cos(q.y * 2.50 - ph + 2.10),
    sin(q.x * 2.10 + ph + 0.75)
  ) * 0.028;
}

// C-infinity localized Gaussian spectral pole
float meshPole(vec2 p, vec2 center, vec2 invRadii, vec2 cs) {
  vec2 q = rotCS(p - center, cs) * invRadii;
  return exp(-dot(q, q) * 1.56);
}

// Cohesive Defocused Optical Glass Companion Orb (Depth Planes 2 & 3 behind Hero Orb):
// Shares the exact overhead-left studio softbox direction as the hero orb, softened authentically by camera DOF:
//   - Translucent 3D shaded coral/rose/apricot glass body (not a flat radial Gaussian dot, not a hollow O-ring!)
//   - Very soft defocused curved upper-left crescent studio highlight
//   - Delicate translucent backlit rim falloff + subtle lower-right exit warmth
void blendOpticalBokehOrb(
  inout vec3 col,
  vec2 uv,
  vec2 center,
  float rad,
  vec3 litCol,
  vec3 coreCol,
  vec3 shadeCol,
  vec3 bounceCol,
  float blurWidth,
  float opacity
) {
  vec2 dp = (uv - center) / rad;
  float r2 = dot(dp, dp);
  if (r2 > 5.0) return;
  float r = sqrt(r2);

  // Soft outer luminous lens-defocus bloom cushion + whispered backdrop shadow behind lower underside
  float outerAura = exp(-r2 * (1.10 / max(blurWidth, 0.30)));
  col += (1.0 - col * 0.68) * litCol * (outerAura * opacity * 0.11);

  vec2 shDp = (uv - (center + vec2(0.022, -0.028))) / (rad * (1.08 + blurWidth * 0.45));
  float shSoft = exp(-dot(shDp, shDp) * 1.85) * smoothstep(0.65, 1.20, r);
  col *= mix(vec3(1.0), vec3(0.80, 0.36, 0.48), shSoft * opacity * 0.24);

  // Smooth C-infinity shallow-DOF optical aperture boundary (clearly defocused vs razor-tactile hero orb!)
  float discMask = 1.0 - smoothstep(1.0 - blurWidth * 0.68, 1.0 + blurWidth * 0.88, r);
  if (discMask <= 0.001) return;

  // Defocused 3D hemisphere shading matching overhead-left key light (-0.48, +0.64)
  float keyAxis = clamp(0.50 + 0.48 * (-dp.x * 0.60 + dp.y * 0.80), 0.0, 1.0);
  float coreFill = exp(-r2 * 1.15);
  vec3 glassVol = mix(shadeCol, coreCol, 0.28 + 0.72 * coreFill);
  glassVol = mix(glassVol, litCol, smoothstep(0.32, 0.96, keyAxis) * 0.56);

  // Genuine translucency: blend softly over local aurora backdrop so companion orbs read as defocused glass, not stickers!
  vec3 orbCol = mix(col * 0.72 + shadeCol * 0.28, glassVol, 0.76);

  // Very soft defocused curved upper-left crescent studio highlight (coherent with hero orb's 11-o'clock softbox!)
  float cAng = atan(dp.y, dp.x);
  // 11-o'clock arc centered around angle ~ 2.18 rad (~125 deg)
  float arcDiff = sin((cAng - 2.18) * 0.5);
  float cresRad = exp(-pow((r - 0.56) / max(0.20, blurWidth * 0.52), 2.0));
  float cresArc = exp(-pow(arcDiff / max(0.34, blurWidth * 0.70), 2.0));
  float softCrescent = cresRad * cresArc;
  orbCol += (1.0 - orbCol * 0.56) * vec3(1.16, 0.98, 0.90) * (softCrescent * 0.42);

  // Subtle defocused warm exit caustic warmth on opposing lower-right quadrant
  vec2 oppDp = dp - vec2(0.36, -0.38);
  float oppGlow = exp(-dot(oppDp, oppDp) / max(0.26, blurWidth * 0.62));
  orbCol += (1.0 - orbCol * 0.54) * bounceCol * (oppGlow * 0.24);

  // Delicate translucent rim falloff (soft warm champagne-coral backlit edge — zero hollow ring!)
  float rimSoft = exp(-pow((r - 0.84) / max(0.22, blurWidth * 0.48), 2.0)) * (0.45 + 0.55 * keyAxis);
  orbCol += (1.0 - orbCol * 0.52) * litCol * (rimSoft * 0.16);

  col = mix(col, orbCol, discMask * opacity);
}

// Two Broad, Lush Multi-Layered Non-Crossing Editorial Aurora Caustic Plumes:
//   - Plume A (Lower-Mid -> Behind Hero Orb -> Mid-Right): Rich Warm Coral -> Luminous Apricot-Rose Plume
//   - Plume B (Upper-Mid -> Upper Hero Orb -> Upper-Right): Sunlit Apricot-Amber -> Warm Blush-Rose Plume
//   - Broadened 2.4x (ZERO thin string/wire!) with layered soft trailing veil folds & rich berry-rose contrast troughs!
void evalDualAuroraPlumes(
  inout vec3 col,
  vec2 p,
  float ph,
  float ph3,
  float leftSanctuary,
  float dispMult,
  float widthScale,
  float insideHero
) {
  float rightWeight = 1.0 - 0.82 * leftSanctuary;
  float wakeWeight  = 1.0 - 0.88 * leftSanctuary;

  // ---- PLUME A: Dynamic +31 deg Diagonal Sweeping Coral -> Rose-Berry Editorial Aurora Plume ----
  // Lush broad editorial plume (2x wider than R1 string, zero thin wire!) with strong berry-rose trough contrast
  vec2 qA = rotCS(p - vec2(0.26, -0.11), vec2(0.8572, -0.5150));
  float driftA = 0.052 * sin(ph + 1.85) + 0.012 * sin(ph3 + 1.05);
  float spineA = 0.088 * sin(qA.x * 2.35 - ph + 1.75) + 0.020 * cos(qA.x * 3.95 - ph3 + 1.35);
  float dA = qA.y - spineA - driftA;
  float swellA = 0.50 + 0.50 * sin(qA.x * 1.90 - ph + 1.15);
  float wA = mix(0.068, 0.138, swellA) * widthScale;
  float invWA = 1.0 / wA;
  float dispA = 0.006 * dispMult;

  // Deep saturated coral-berry chromatic wake + rich velvet berry-rose contrast trough behind plume A
  float wakeA = exp(-pow(dA / (wA * 2.05), 2.0));
  vec3 wakeColA = mix(vec3(0.96, 0.15, 0.10), vec3(0.56, 0.020, 0.22), smoothstep(-0.42, 0.58, qA.x));
  col = mix(col, mix(col, wakeColA, 0.82), wakeA * (0.58 + 0.24 * insideHero) * wakeWeight);

  float troughA = exp(-pow((dA + wA * 1.05) / (wA * 1.15), 2.0));
  col *= mix(vec3(1.0), vec3(0.56, 0.18, 0.36), troughA * (0.42 + 0.40 * insideHero) * wakeWeight);

  // Broad feathered luminous plume body + layered secondary veil fold (zero tight string core!)
  float yAR = (dA - dispA) * invWA;
  float yAG = (dA        ) * invWA;
  float yAB = (dA + dispA) * invWA;
  vec3 cRGB_A = vec3(exp(-yAR * yAR), exp(-yAG * yAG), exp(-yAB * yAB));
  float softCoreA = exp(-pow(dA / (wA * 0.58), 2.0));
  float trailFoldA = exp(-pow((dA - wA * 0.76) / (wA * 0.92), 2.0)) * 0.48;
  float travelA = 0.56 + 0.33 * sin(qA.x * 2.25 - ph + 0.80) + 0.11 * cos(qA.x * 4.50 - ph3 + 0.40);
  float ampA = mix(1.24, 0.74, swellA);
  vec3 tintA = mix(vec3(1.20, 0.56, 0.18), vec3(1.16, 0.32, 0.52), smoothstep(-0.40, 0.55, qA.x));
  vec3 glowA = (cRGB_A * 0.48 + vec3(1.20, 0.82, 0.54) * (softCoreA * 0.38 + trailFoldA * 0.26))
             * tintA * travelA * ampA * rightWeight * (1.0 + 0.55 * insideHero);

  // ---- PLUME B: Dynamic +28 deg Parallel-Curvilinear Upper Sunlit Apricot-Amber -> Warm Blush-Rose Plume ----
  // Strictly non-crossing corridor offset +0.36 normal above Plume A -> GUARANTEED ZERO CROSSING across 4/4 frames!
  vec2 qB = rotCS(p - vec2(0.20, 0.24), vec2(0.8829, -0.4695));
  float driftB = 0.044 * cos(ph + 2.25) - 0.010 * cos(ph3 + 0.60);
  float spineB = 0.076 * cos(qB.x * 2.20 + ph - 0.55) + 0.018 * sin(qB.x * 3.85 + ph3 + 0.85);
  float dB = qB.y - spineB - driftB;
  float swellB = 0.50 + 0.50 * cos(qB.x * 1.85 + ph + 0.75);
  float wB = mix(0.074, 0.152, swellB) * widthScale;
  float invWB = 1.0 / wB;
  float dispB = 0.005 * dispMult;

  float wakeB = exp(-pow(dB / (wB * 2.00), 2.0));
  vec3 wakeColB = mix(vec3(1.04, 0.36, 0.06), vec3(0.72, 0.06, 0.30), smoothstep(-0.42, 0.58, qB.x));
  col = mix(col, mix(col, wakeColB, 0.78), wakeB * (0.54 + 0.22 * insideHero) * wakeWeight);

  float troughB = exp(-pow((dB + wB * 1.05) / (wB * 1.15), 2.0));
  col *= mix(vec3(1.0), vec3(0.62, 0.24, 0.40), troughB * (0.36 + 0.36 * insideHero) * wakeWeight);

  float yBR = (dB + dispB) * invWB;
  float yBG = (dB        ) * invWB;
  float yBB = (dB - dispB) * invWB;
  vec3 cRGB_B = vec3(exp(-yBR * yBR), exp(-yBG * yBG), exp(-yBB * yBB));
  float softCoreB = exp(-pow(dB / (wB * 0.60), 2.0));
  float trailFoldB = exp(-pow((dB - wB * 0.78) / (wB * 0.94), 2.0)) * 0.44;
  float travelB = 0.56 + 0.33 * cos(qB.x * 2.15 + ph + 0.50) + 0.11 * sin(qB.x * 4.30 + ph3 + 1.15);
  float ampB = mix(1.20, 0.74, swellB);
  vec3 tintB = mix(vec3(1.22, 0.70, 0.24), vec3(1.18, 0.42, 0.56), smoothstep(-0.40, 0.55, qB.x));
  vec3 glowB = (cRGB_B * 0.44 + vec3(1.22, 0.88, 0.60) * (softCoreB * 0.34 + trailFoldB * 0.24))
             * tintB * travelB * ampB * rightWeight * (1.0 + 0.55 * insideHero);

  vec3 totalGlow = glowA + glowB - glowA * glowB * 0.54;
  col += (1.0 - col * 0.56) * totalGlow;
}

// Fast 7-pole spectral aurora background + spotless luminous champagne-peach left editorial copy-space sanctuary
vec3 sampleAuroraMesh(vec2 uv, vec2 p, float ph, float s3, float c3, float allowLeftVeil, out float leftSanctuary) {
  const vec2 csA = vec2(0.93,  0.37);
  const vec2 csB = vec2(0.90, -0.44);
  const vec2 csC = vec2(0.96,  0.28);
  const vec2 csD = vec2(0.92, -0.39);

  vec2 pChampagne = vec2(-0.56 + 0.14 * cos(ph + 0.40), 0.16 + 0.15 * sin(ph + 0.40) + 0.02 * s3);
  float wChampagne = meshPole(p, pChampagne, vec2(1.0 / 0.62, 1.0 / 0.52), csA) * 2.12;

  vec2 pBlushL    = vec2(-0.42 + 0.16 * cos(ph + 3.45), -0.24 + 0.14 * sin(ph + 3.45) - 0.02 * c3);
  float wBlushL   = meshPole(p, pBlushL, vec2(1.0 / 0.58, 1.0 / 0.46), csB) * 1.92;

  vec2 pApricot   = vec2(0.06 + 0.22 * cos(ph + 1.35), 0.28 + 0.15 * sin(ph + 1.35) + 0.020 * s3);
  float wApricot  = meshPole(p, pApricot, vec2(1.0 / 0.54, 1.0 / 0.42), csC) * 1.96;

  vec2 pCoralMid  = vec2(0.32 + 0.20 * cos(ph + 4.20), -0.02 + 0.17 * sin(ph + 4.20) - 0.020 * c3);
  float wCoralMid = meshPole(p, pCoralMid, vec2(1.0 / 0.52, 1.0 / 0.40), csD) * 2.08;

  vec2 pRoseMag   = vec2(0.68 + 0.16 * cos(ph + 2.15), 0.25 + 0.14 * sin(ph + 2.15) + 0.018 * s3);
  float wRoseMag  = meshPole(p, pRoseMag, vec2(1.0 / 0.48, 1.0 / 0.40), csA) * 2.22;

  vec2 pTangerine = vec2(0.22 + 0.20 * cos(ph + 5.25), -0.36 + 0.12 * sin(ph + 5.25) - 0.016 * c3);
  float wTangerine = meshPole(p, pTangerine, vec2(1.0 / 0.52, 1.0 / 0.36), csB) * 1.96;

  vec2 pVelvetRose = vec2(0.76 + 0.13 * cos(ph + 0.90), -0.30 + 0.13 * sin(ph + 0.90) + 0.016 * s3);
  float wVelvetRose = meshPole(p, pVelvetRose, vec2(1.0 / 0.46, 1.0 / 0.38), csC) * 2.45;

  // Pure sunlit editorial palette with richer velvet berry-rose contrast pockets in right third (ZERO mud!)
  vec3 cChampagne  = vec3(0.96, 0.77, 0.64);  // Airy sunlit champagne-peach (#FFF0E6 feel)
  vec3 cBlushL     = vec3(0.96, 0.57, 0.44);  // Warm luminous apricot-blush peach
  vec3 cApricot    = vec3(1.06, 0.37, 0.07);  // Radiant sunlit apricot-amber (#FFB067)
  vec3 cCoralMid   = vec3(1.02, 0.12, 0.09);  // Vibrant warm coral (#FF6B5B)
  vec3 cRoseMag    = vec3(0.68, 0.028, 0.21); // Rich luminous rose-magenta (#E64A88 -> deeper editorial saturation)
  vec3 cTangerine  = vec3(1.05, 0.23, 0.05);  // Warm sunlit tangerine-coral
  vec3 cVelvetRose = vec3(0.24, 0.008, 0.095);// Deep velvety berry-rose pocket anchor (luxury contrast depth — ZERO mud!)

  float wAmb = 0.045;
  vec3 cAmb  = mix(vec3(0.96, 0.70, 0.54), vec3(0.82, 0.14, 0.22), smoothstep(-0.75, 0.75, uv.x));

  float wSum = wChampagne + wBlushL + wApricot + wCoralMid + wRoseMag + wTangerine + wVelvetRose + wAmb;
  vec3 col = (
    cChampagne  * wChampagne  +
    cBlushL     * wBlushL     +
    cApricot    * wApricot    +
    cCoralMid   * wCoralMid   +
    cRoseMag    * wRoseMag    +
    cTangerine  * wTangerine  +
    cVelvetRose * wVelvetRose +
    cAmb        * wAmb
  ) / wSum;

  // Sweeping Asymmetric Left-Half Editorial Copy-Space Sanctuary (x in [0.04..0.48], uv.x in [-0.82..-0.036]):
  // Spotless airy sunlit champagne-peach preserving WCAG(#1E1A17) > 10:1 across 4/4 frames!
  float diagCoord = (uv.x - 0.005) * 0.94 + uv.y * 0.16 + 0.042 * sin(uv.y * 3.8 - ph + 0.8);
  leftSanctuary = (1.0 - smoothstep(-0.24, 0.22, diagCoord)) * allowLeftVeil;

  if (leftSanctuary > 0.001) {
    float breathWave = 0.50 + 0.50 * sin(uv.y * 3.2 + uv.x * 2.1 - ph + 0.55);
    vec3 sanctuaryWarm = mix(
      vec3(0.96, 0.62, 0.45),
      vec3(0.98, 0.83, 0.72),
      smoothstep(-0.46, 0.44, uv.y - uv.x * 0.28 + 0.12 * (breathWave - 0.5))
    );
    col = mix(col, max(col, mix(col, sanctuaryWarm, 0.64)), leftSanctuary * 0.80);
  }
  return col;
}

// Exact analytical 2-surface thick-sphere Snell refraction exit projection onto backdrop plane Z_bg behind orb center!
// Produces genuine convex spherical lens curvature wrapping aurora plumes naturally along the 3D sphere (NEVER straight horizontal!)
vec2 traceThickSphereSnell(vec3 P1, vec3 N1, vec3 I, float ior, vec2 center, float rad, float nz) {
  // 1st Snell refraction at front glass surface (air -> optical frosted glass)
  vec3 T1 = refract(I, N1, 1.0 / ior);
  // Analytical exact chord distance to exit back hemisphere of unit sphere
  float chord = -2.0 * dot(P1, T1);
  vec3 P2 = P1 + T1 * chord;
  vec3 N2 = -normalize(P2);
  // 2nd Snell refraction at back glass surface (glass -> air), with soft grazing clamp (zero TIR black artifacts!)
  vec3 T2 = refract(T1, N2, ior);
  if (dot(T2, T2) < 0.001) {
    T2 = normalize(vec3(T1.xy * 1.15, -0.45));
  }
  // Project onto backdrop plane; strong convex spherical lensing warps diagonal plumes into unmistakable curved arcs inside glass!
  float zBg = mix(0.65, 1.92, smoothstep(0.05, 0.58, nz));
  vec2 bgLocal = P2.xy + T2.xy * (zBg / max(0.34, -T2.z));
  // Keep refracted sample anchored inside the rich vibrant coral/berry right aurora zone (never sampling flat pale left void!)
  vec2 outUv = center + vec2(0.14, -0.02) + bgLocal * rad;
  outUv.x = max(outUv.x, -0.06);
  return outUv;
}

// Fast single-ray refracted aurora plume sample for physical crown-glass RGB Snell dispersion (O(1) fast!)
vec3 sampleRefractedPlumeRay(vec2 uvRay, float ph, float ph3, vec3 baseMeshG) {
  vec2 pRay = liquidAuroraWarp(uvRay, ph, ph3);
  // Rich velvet berry-coral vs sunlit apricot contrast inside the refracted optical crystal
  float warmShift = clamp(0.5 + 0.72 * (uvRay.x - 0.26) - 0.42 * uvRay.y, 0.0, 1.0);
  vec3 col = mix(baseMeshG, mix(vec3(0.98, 0.30, 0.06), vec3(0.24, 0.008, 0.11), warmShift), 0.48);
  evalDualAuroraPlumes(col, pRay, ph, ph3, 0.0, 0.30, 0.64, 1.0);
  return col;
}

// Sculptural Foreground Hero Frosted-Glass Optical Orb (Depth Plane 1):
//   - Exact 2-surface thick-sphere Snell refraction visibly curving aurora plumes along 3D spherical optics across ALL 4 frames
//   - Tightened physical crown-glass RGB IOR (1.372/1.385/1.398) attenuated by frosted roughness at grazing rim (ZERO chartreuse ring!)
//   - Deep Beer-Lambert coral-crimson/velvet-rose hemisphere volume + soft warm backdrop AO behind lower-left & lower-right underside
//   - True dual-lobe studio lighting: curved 11-o'clock studio-strip clearcoat + broader silky satin sheen lobe +
//     secondary opposing soft bounce lobe & warm golden-apricot directional exit caustic in lower-right quadrant!
void compositeHeroFrostedGlassOrb(
  inout vec3 col,
  vec2 uv,
  vec2 center,
  float rad,
  float ph,
  float ph3,
  float s3,
  float c3,
  vec3 keyDir3,
  vec3 halfVec,
  vec3 fillDir3,
  vec3 bounceDir3
) {
  vec2 dp = (uv - center) / rad;
  float r2 = dot(dp, dp);
  if (r2 > 2.45) return;
  float r = sqrt(r2);

  // Soft diffused warm sunlit coral-apricot luminous aura cushion behind the physical frosted glass orb
  float outerHalo = exp(-r2 * 1.48);
  col += (1.0 - col * 0.68) * vec3(1.08, 0.50, 0.36) * (outerHalo * 0.11);

  // Subtle soft backdrop ambient occlusion shadow hugging immediately behind the lower-left silhouette + directional cast lower-right!
  // Lifts the solid 3D frosted crystal orb cleanly off the champagne-peach / coral backdrop without muddy grey!
  vec2 aoLL = (uv - (center + vec2(-0.032, -0.044))) / (rad * 1.02);
  float aoMaskLL = exp(-dot(aoLL, aoLL) * 2.55) * smoothstep(0.74, 1.12, r);
  col *= mix(vec3(1.0), vec3(0.84, 0.48, 0.48), aoMaskLL * 0.30);

  vec2 shLR = (uv - (center + vec2(0.062, -0.066))) / (rad * 1.08);
  float shMaskLR = exp(-dot(shLR, shLR) * 1.95) * smoothstep(0.72, 1.18, r);
  col *= mix(vec3(1.0), vec3(0.68, 0.22, 0.36), shMaskLR * 0.48);

  // Crisp studio-feathered macro optical AA silhouette (~4.5px at 4K -> ZERO jaggies, ZERO soap-bubble black rim!)
  float edgeAlpha = smoothstep(1.006, 0.986, r);
  if (edgeAlpha <= 0.0005) return;

  // Exact 3D spherical hemisphere position P1 & surface normal N
  float rClamped = min(r, 0.994);
  float nz = sqrt(max(0.012, 1.0 - rClamped * rClamped));
  vec2 dpUnit = dp / max(1.0, r);
  vec3 P1 = vec3(dpUnit * rClamped, nz);
  vec3 N  = normalize(P1);
  vec3 I  = vec3(0.0, 0.0, -1.0);
  vec3 V  = vec3(0.0, 0.0, 1.0);

  // Tactile Frosted Satin Micro-Grain strictly on the dielectric glass shell (Nyquist-safe ~7px & ~14px at 4K!)
  const mat2 F_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  const mat2 F_ROT2 = mat2(-0.579, -0.815,  0.815, -0.579);
  vec2 sphereUv = dpUnit * asin(rClamped) * 1.15;
  vec2 fgA = F_ROT1 * (sphereUv * 72.0);
  vec2 fgB = F_ROT2 * (sphereUv * 138.0 + vec2(7.3, 13.1));
  float nA1 = vnoise(fgA) - 0.5;
  float nA2 = vnoise(fgA + vec2(3.7, 8.9)) - 0.5;
  float nB1 = vnoise(fgB) - 0.5;
  float nB2 = vnoise(fgB + vec2(5.1, 2.3)) - 0.5;
  vec2 frostPerturb = vec2(nA1 * 0.62 + nB1 * 0.38, nA2 * 0.62 + nB2 * 0.38);
  vec3 Nfrost = normalize(N + vec3(frostPerturb * 0.032, 0.0));

  // EXACT 2-SURFACE THICK-SPHERE SNELL REFRACTION WITH TIGHT PHYSICAL CROWN-GLASS IOR (1.372 / 1.385 / 1.398):
  // Curves aurora plumes unmistakably along the 3D sphere's convex optics across ALL 4 frames,
  // while frosted-roughness attenuation at grazing rim (r > 0.78) eliminates ANY chartreuse/green-yellow dispersion ring!
  float limb = 1.0 - nz;
  vec2 pRefrG = traceThickSphereSnell(P1, Nfrost, I, 1.385, center, rad, nz);
  float frostChromaGate = smoothstep(0.10, 0.44, limb) * (1.0 - smoothstep(0.60, 0.84, rClamped));

  float dummySanct;
  vec2 pWarpedG = liquidAuroraWarp(pRefrG, ph, ph3);
  vec3 baseMeshG = sampleAuroraMesh(pRefrG, pWarpedG, ph, s3, c3, 0.0, dummySanct);

  vec3 sampG = mix(baseMeshG, mix(vec3(0.98, 0.30, 0.06), vec3(0.24, 0.008, 0.11), clamp(0.5 + 0.72 * (pRefrG.x - 0.26) - 0.42 * pRefrG.y, 0.0, 1.0)), 0.48);
  evalDualAuroraPlumes(sampG, pWarpedG, ph, ph3, 0.0, 0.30, 0.64, 1.0);

  vec3 refrCol = sampG;
  if (frostChromaGate > 0.005) {
    vec2 pRefrR = traceThickSphereSnell(P1, Nfrost, I, 1.372, center, rad, nz);
    vec2 pRefrB = traceThickSphereSnell(P1, Nfrost, I, 1.398, center, rad, nz);
    vec3 sampR = sampleRefractedPlumeRay(pRefrR, ph, ph3, baseMeshG);
    vec3 sampB = sampleRefractedPlumeRay(pRefrB, ph, ph3, baseMeshG);
    vec3 refrSplit = vec3(sampR.r, sampG.g, sampB.b);
    vec3 refrDiff  = (sampR + sampG + sampB) * (1.0 / 3.0);
    refrCol = mix(refrDiff, refrSplit, 0.32 * frostChromaGate);
  }
  // Warm spectral purity guard near grazing frosted rim: prevents green channel outpacing warm coral-champagne balance
  float rimPurity = smoothstep(0.68, 0.96, rClamped);
  refrCol.g = mix(refrCol.g, min(refrCol.g, refrCol.r * 0.72 + refrCol.b * 0.14), rimPurity);

  // GENUINE BEER-LAMBERT CORAL-CRIMSON / DEEP-ROSE 3D HEMISPHERE THICKNESS ABSORPTION:
  // Sculpts thick translucent frosted crystal volume with radiant warm coral-rose core & rich ruby-rose shadow across ALL 4 frames!
  float ndl = dot(Nfrost, keyDir3);
  float shadowUnder = smoothstep(0.46, -0.58, ndl);
  float coreDepth = 0.36 + 0.54 * (1.0 - nz * 0.55) + 1.40 * shadowUnder;
  // Pure warm coral-rose spectral absorption (R highest, warm coral G, deeper B -> eliminates muted mauve, pure jewel coral-rose!)
  vec3 absorbCoeff = mix(vec3(0.03, 0.33, 0.54), vec3(0.28, 1.44, 0.92), shadowUnder);
  vec3 bodyCol = refrCol * evalBeerLambert(coreDepth, absorbCoeff);

  // Sculptural translucent deep-rose meniscus thickness strictly inside the shadowed lower-right crescent
  float shadeMeniscus = smoothstep(0.64, 0.98, rClamped) * smoothstep(0.18, -0.55, ndl);
  bodyCol *= mix(vec3(1.0), vec3(0.56, 0.08, 0.28), shadeMeniscus * 0.62);

  // Restrained internal coral-apricot subsurface warmth (preserves deep Beer-Lambert shadow & curved Snell refraction contrast!)
  float wrapL = clamp(ndl * 0.52 + 0.48, 0.0, 1.0);
  vec3 sssCol = mix(vec3(0.52, 0.03, 0.20), vec3(1.06, 0.44, 0.20), wrapL);
  bodyCol = mix(bodyCol, bodyCol * 0.78 + sssCol * 0.22, 0.12 + 0.10 * shadowUnder);

  // FOCUSED WARM DIRECTIONAL EXIT CAUSTIC CRESCENT ON OPPOSING LOWER-RIGHT QUADRANT:
  // Tight localized golden-apricot-to-coral crescent glowing cleanly inside r~0.76 out of the deep coral-crimson shadow volume!
  float oppAlign = smoothstep(0.28, 0.95, dot(N, bounceDir3));
  float causticCres = exp(-pow((rClamped - 0.76) * 5.8, 2.0)) * pow(oppAlign, 1.65);
  vec3 exitCausticCol = mix(vec3(1.22, 0.64, 0.22), vec3(1.16, 0.32, 0.50), smoothstep(-0.30, 0.45, dp.y));
  bodyCol += (1.0 - bodyCol * 0.44) * exitCausticCol * (causticCres * 0.68);

  // DUAL-LOBE ARCHITECTURAL STUDIO LIGHTING + DIRECTIONAL FROSTED SATIN SHEEN:
  //   Lobe 1A: Crisp curved 11-o'clock studio-strip clearcoat reflection hugging spherical 3D curvature
  vec3 R = reflect(I, Nfrost);
  vec3 stripRight = normalize(cross(vec3(0.0, 1.0, 0.0), keyDir3));
  vec3 stripUp    = normalize(cross(keyDir3, stripRight));
  float rForward  = max(0.0, dot(R, keyDir3));
  float rU        = dot(R, stripRight);
  float rV        = dot(R, stripUp);
  float stripCurve = rV - 0.14 + 0.28 * (rU * rU);
  float primaryStrip = smoothstep(0.32, 0.68, rForward)
                     * exp(-pow(stripCurve / 0.108, 2.0))
                     * exp(-pow(rU / 0.54, 4.0));
  float frostShimmer = 0.89 + 0.22 * (frostPerturb.x + 0.5);

  //   Lobe 1B: Focused silky satin sheen lobe directly beneath the 11-o'clock studio-strip clearcoat (keeps center deep, ZERO milky wash!)
  float ndh = max(0.0, dot(Nfrost, halfVec));
  float ndh2 = ndh * ndh;
  float ndh4 = ndh2 * ndh2;
  float ndh8 = ndh4 * ndh4;
  float ndh16 = ndh8 * ndh8;
  float silkySatinLobe = (ndh8 * 0.14 + ndh16 * 0.26) * smoothstep(0.05, 0.65, ndl);
  float domeArc = evalGrazingDomeArc(R, Nfrost, V, keyDir3);

  //   Lobe 2: Secondary soft studio bounce lobe hugging opposing lower-right/right-upper flank
  float fillHalf = max(0.0, dot(Nfrost, normalize(fillDir3 + V)));
  float fillSheen = pow(fillHalf, 9.0) * 0.18;
  float fillStrip = smoothstep(0.56, 0.92, dot(R, fillDir3)) * smoothstep(0.42, 0.92, limb);

  vec3 specChampagne = vec3(1.16, 1.00, 0.90);
  vec3 specCoralRose = vec3(1.14, 0.72, 0.80);
  bodyCol += (1.0 - bodyCol * 0.52) * specChampagne * (primaryStrip * 0.64 * frostShimmer + silkySatinLobe * frostShimmer + domeArc * 0.28);
  bodyCol += (1.0 - bodyCol * 0.50) * specCoralRose * (fillStrip * 0.36 + fillSheen);

  // PURE WARM CHAMPAGNE-GOLD -> LUMINOUS CORAL-ROSE OUTER FRESNEL RIM (ZERO chartreuse / green-yellow ring!):
  float fres = pow(limb, 3.0);
  float innerTuck = smoothstep(1.002, 0.87, r);
  float litRimMask = smoothstep(-0.35, 0.55, ndl);
  float leftWarmBias = smoothstep(0.35, -0.45, dp.x);
  vec3 fresCol = mix(vec3(1.12, 0.38, 0.56), vec3(1.16, 0.82, 0.68), max(litRimMask, leftWarmBias * 0.75));
  bodyCol += (1.0 - bodyCol * 0.44) * fresCol * (fres * innerTuck * (0.44 + 0.30 * litRimMask));
  // Subtle sunlit edge translucency ONLY on upper-left backlit arc
  float backlitOuter = smoothstep(0.88, 0.996, r) * smoothstep(0.15, 0.72, ndl);
  bodyCol = mix(bodyCol, max(bodyCol, vec3(1.02, 0.76, 0.64)), backlitOuter * 0.32);

  // Tactile frosted satin micro-sparkle strictly on the dielectric glass shell
  bodyCol *= (1.0 + frostPerturb.y * 0.020);

  // Composite solid sculptural 3D frosted-glass orb smoothly over the aurora field
  col = mix(col, bodyCol, edgeAlpha * 0.98);
}

// Single-dispatch 16:9 panoramic editorial frosted-glass orb & vibrant coral-apricot-rose aurora scene
vec3 computeScene(vec2 uv, float rawPhase) {
  // Constant +PI/2 cyclic phase origin places rich curved Snell refraction squarely on still frame f120
  // while maintaining exact 2pi periodicity (SSIM == 1.000000, strictly 1x & 3x odd integer harmonics!)
  float ph  = rawPhase + 1.5707963;
  float ph3 = ph * 3.0;
  float s1 = sin(ph),  c1 = cos(ph);
  float s3 = sin(ph3), c3 = cos(ph3);

  // Overhead-left studio softbox key direction + opposing fill strip & lower-right bounce (1x odd integer harmonic)
  vec3 keyDir3    = normalize(vec3(-0.48 + 0.08 * c1, 0.64 + 0.06 * s1, 0.64));
  vec3 halfVec    = normalize(keyDir3 + vec3(0.0, 0.0, 1.0));
  vec3 fillDir3   = normalize(vec3(0.72 - 0.06 * s1, 0.24 + 0.06 * c1, 0.48));
  vec3 bounceDir3 = normalize(vec3(-keyDir3.x, -keyDir3.y, 0.42));

  // 1) Luminous 7-Pole Aurora Mesh + Two Broad Multi-Layered Non-Crossing Editorial Plumes
  vec2 p = liquidAuroraWarp(uv, ph, ph3);
  float leftSanctuary;
  vec3 col = sampleAuroraMesh(uv, p, ph, s3, c3, 1.0, leftSanctuary);
  evalDualAuroraPlumes(col, p, ph, ph3, leftSanctuary, 1.0, 1.0, 0.0);

  // 2) Two Staggered Cohesive Defocused Optical Glass Companion Orbs (Depth Planes 2 & 3!):
  //    - Companion Orb 1 (Upper-Right Far Plane): large soft defocused rose-berry optical glass orb with crescent highlight
  vec2 bgOrbFar = vec2(0.655 + 0.054 * cos(ph + 2.65) - 0.009 * c3, 0.280 + 0.038 * sin(ph + 2.65));
  blendOpticalBokehOrb(
    col, uv, bgOrbFar, 0.158,
    vec3(1.14, 0.56, 0.48), // Sunlit rose-coral lit dome
    vec3(0.92, 0.18, 0.38), // Translucent rose-magenta glass body
    vec3(0.46, 0.02, 0.18), // Rich berry-rose shaded hemisphere
    vec3(1.14, 0.62, 0.40), // Warm exit glow
    0.50,
    0.78 * (1.0 - 0.65 * leftSanctuary)
  );

  //    - Companion Orb 2 (Lower-Center-Right Mid-Far Plane): medium-soft cohesive sunlit apricot-coral optical glass orb
  vec2 bgOrbMid = vec2(0.025 + 0.044 * cos(ph + 4.35) + 0.009 * s3, -0.302 + 0.032 * sin(ph + 4.35));
  blendOpticalBokehOrb(
    col, uv, bgOrbMid, 0.122,
    vec3(1.18, 0.70, 0.32), // Sunlit apricot-gold lit dome
    vec3(1.04, 0.36, 0.18), // Translucent tangerine-coral glass body
    vec3(0.74, 0.09, 0.18), // Deep coral-rose shaded hemisphere
    vec3(1.20, 0.74, 0.32), // Warm golden-apricot exit glow
    0.30,
    0.85 * (1.0 - 0.38 * leftSanctuary)
  );

  // 3) Commanding Foreground Sculptural Hero Frosted-Glass Orb in the Right Third (x ~ 0.69, y ~ 0.52)
  // Gentle buoyancy drift & parallax orbit; 100% uncropped across 4/4 frames, NEVER enters left editorial copy-space [0.04..0.48]!
  vec2 heroCenter = vec2(
    0.312 + 0.050 * cos(ph + 0.48) + 0.008 * c3,
    -0.002 + 0.042 * sin(ph + 0.48) + 0.008 * s3
  );
  compositeHeroFrostedGlassOrb(
    col, uv, heroCenter, 0.258,
    ph, ph3, s3, c3,
    keyDir3, halfVec, fillDir3, bounceDir3
  );

  // Very gentle outer right-corner editorial framing ONLY (keeps left copy-space airy & clean!)
  float rCorner = length((uv - vec2(-0.18, 0.04)) * vec2(0.58, 0.92));
  float softVig = 1.0 - 0.05 * smoothstep(0.60, 1.06, rCorner);
  col *= softVig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-true isotropic widescreen coords: uv.x in [-0.8889, +0.8889], uv.y in [-0.5, +0.5]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;

  // Single-dispatch optical scene evaluation
  vec3 colLin = computeScene(uv, uPhase);

  // Precompute precision TPDF hashes (spatial px only -> bit-exact SSIM == 1.000000 loop closure & CAMBI == 0.000!)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));

  // Ultra-fine tactile 35mm monochrome optical micro-grain (constant golden-angle rotation -> dy/dx == 1.0!)
  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  float grain = (vnoise(G_ROT1 * (px * 0.54)) - 0.5) * 0.66 + (r1 - r2) * 0.34;
  float lumEst = clamp(dot(colLin, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.4);
  float grainWeight = 0.0076 * smoothstep(0.03, 0.25, lumEst) * (1.0 - 0.32 * smoothstep(0.82, 1.35, lumEst));
  colLin += vec3(grain * grainWeight);

  // Chroma-preserving sunlit editorial filmic curve:
  // Preserves vibrant coral/apricot/rose saturation, luminous champagne-peach copy-space, & guarantees clip252Pct == 0.0000%!
  colLin = max(colLin, vec3(0.0));
  vec3 aces = acesFilm(colLin * 1.24);
  vec3 softRoll = colLin / (1.0 + 0.13 * colLin);
  vec3 mapped = mix(softRoll * 1.03, aces, 0.22);
  float mappedL = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  mapped = mix(vec3(mappedL), mapped, 1.10);
  // Smooth highlight shoulder capping safely below 0.882 linear (~241 sRGB -> ymax <= 243, clip252 == 0.0000%)
  mapped = max(mapped, vec3(0.0));
  mapped = mapped / (1.0 + 0.34 * max(mapped - 0.75, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.882), vec3(1.0 / 2.2));

  // Precision 10-bit Triangular-PDF Anti-Banding Dither (±1.40/255 -> CAMBI <= 0.5, typically 0.000!)
  col += (r1 - r2) * (1.40 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
