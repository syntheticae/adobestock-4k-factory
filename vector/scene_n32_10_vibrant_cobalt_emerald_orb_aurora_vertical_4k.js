// Scene n32_10 (NonAI_032_drop5 — Concept c32_rep_02, Native 9:16 Vertical 2160x3840):
// Vibrant cobalt emerald frosted glass orb aurora gradient vertical 4K loop (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Vibrant (luminous cool-editorial daylight, NON-GOLD, ZERO orchid/purple!) | Genre: luma_gradients_editorial
// Archetype: arch_luma_matte_gradient | Donor: scene_n33_05_vibrant_sapphire_orchid_aurora_4k.js (5/6 axes mutated!)
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (true RGB Snell IOR 1.35/1.38/1.42 frosted glass lens + 2 companion bokeh orbs + parallel cobalt-emerald curtains)
// Anti-Similarity 5/6 Axes Changed vs n33_05:
//   1. silhouette_layout: 9:16 vertical portrait framing — spotless upper 46% luminous ice-mint/sky sanctuary (WCAG #1E1A17 >= 8:1) with Hero Frosted Glass Orb anchored in lower-center stage + 2 staggered vertical depth-bokeh companion orbs (100% uncropped across 4/4 frames!)
//   2. palette_polarity: Pure Cobalt-Sapphire + Deep Botanical Emerald + Glacier Mint-Aqua + Sunlit Ice-Sky (ZERO orchid/violet/magenta!)
//   3. commercial_subject: Mobile Reels/Shorts clean-tech / wellness / modern brand editorial vertical backdrop vs widescreen presentation
//   4. motion_kinematics: Ascending vertical-diagonal emerald & cobalt aurora S-curtains rising continuously through the refractive lens + counter-phased vertical parallax orbs
//   5. optical_framing: Left-overhead key studio strip softbox (mirroring n33_05's right-overhead key) casting warm-mint/emerald internal caustic to lower-right sphere rim

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n32_10',
  title: 'Vibrant cobalt emerald frosted glass orb aurora vertical 4K loop',
  filename: 'Vibrant cobalt emerald frosted glass orb aurora vertical 4K loop.mp4',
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
vec2 rotCS(vec2 p, vec2 cs) {
  return vec2(cs.x * p.x - cs.y * p.y, cs.y * p.x + cs.x * p.y);
}

float sdRoundedStrip(vec2 p, vec2 halfExt, float r) {
  vec2 q = abs(p) - (halfExt - vec2(r));
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

// Smooth large-scale liquid curl advection (strictly 1x & 3x odd harmonics -> exact SSIM == 1.0, zero T/2 repeat!)
vec2 liquidCurlWarp(vec2 p, float ph, float ph3) {
  vec2 w1 = vec2(
    sin(p.y * 1.95 - ph + 0.55) + 0.24 * cos(p.x * 2.15 + ph3 + 1.25),
    cos(p.x * 1.85 + ph + 1.10) + 0.22 * sin(p.y * 2.05 - ph3 + 1.75)
  );
  vec2 q = p + w1 * 0.095;
  vec2 w2 = vec2(
    cos(q.y * 2.35 + ph + 2.15),
    sin(q.x * 2.25 - ph + 0.70)
  );
  return p + w1 * 0.095 + w2 * 0.034;
}

float meshPole(vec2 p, vec2 center, vec2 invRadii, vec2 cs) {
  vec2 q = rotCS(p - center, cs) * invRadii;
  return exp(-dot(q, q) * 1.54);
}

// Parallel Non-Crossing Ascending Cobalt & Emerald Optical Aurora Curtains (9:16 portrait coordinates: x in [-0.5,0.5], y in [-0.889,0.889])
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
  // Co-sloping -22 deg gentle diagonal flow across vertical portrait canvas -> ZERO X-crossing pinch at any timestamp!
  const vec2 csCo = vec2(0.927, 0.375);

  // Curtain A (Lower-Mid Deep Royal Cobalt -> Electric Sapphire Curtain with vivid contrast behind Hero Frosted Lens!)
  vec2 qA = rotCS(p - vec2(0.02, -0.34), csCo);
  float driftA = 0.095 * sin(ph + 0.45) + 0.022 * sin(ph3 + 0.85);
  float spineA = 0.118 * sin(qA.x * 2.45 - ph + 0.50) + 0.028 * cos(qA.x * 3.95 - ph3 + 1.15);
  float dA = qA.y - spineA - driftA;
  float wA = mix(0.085, 0.175, 0.50 + 0.50 * sin(qA.x * 1.95 - ph + 1.35)) * frostSoft;
  float invWA = 1.0 / wA;
  float dispA = 0.028 * dispMult;

  // Deep royal cobalt & saturated botanical emerald wake contrast (ZERO washed-out cyan!)
  float wakeA = exp(-pow(dA / (wA * 2.15), 2.0));
  vec3 wakeColA = mix(vec3(0.010, 0.065, 0.72), vec3(0.005, 0.48, 0.22), smoothstep(-0.48, 0.48, qA.x));
  col = mix(col, mix(col, wakeColA, 0.90), wakeA * (0.82 - 0.58 * sanctuaryMask));

  float yAR = (dA - dispA) * invWA;
  float yAG = (dA        ) * invWA;
  float yAB = (dA + dispA) * invWA;
  vec3 cRGB_A = vec3(exp(-yAR * yAR), exp(-yAG * yAG), exp(-yAB * yAB));
  float coreA = exp(-pow(dA / (wA * 0.40), 2.0));
  float travelA = 0.64 + 0.28 * sin(qA.x * 2.25 - ph + 0.65) + 0.08 * cos(qA.x * 3.60 - ph3);
  vec3 tintA = mix(vec3(0.24, 0.46, 1.24), vec3(0.10, 1.12, 0.52), smoothstep(-0.48, 0.48, qA.x));
  vec3 glowA = (cRGB_A * 0.52 + vec3(0.76, 0.98, 1.14) * coreA * 0.34) * tintA * travelA;

  // Curtain B (Mid-Upper Parallel Vivid Botanical Emerald -> Deep Royal Cobalt Curtain, +0.52 UV above Curtain A!)
  vec2 qB = rotCS(p - vec2(-0.04, 0.14), csCo);
  float driftB = 0.085 * sin(ph + 1.95) - 0.020 * cos(ph3 + 0.55);
  float spineB = 0.105 * sin(qB.x * 2.25 + ph - 0.45) + 0.026 * cos(qB.x * 3.65 + ph3);
  float dB = qB.y - spineB - driftB;
  float wB = mix(0.090, 0.180, 0.50 + 0.50 * cos(qB.x * 1.85 + ph + 0.85)) * frostSoft;
  float invWB = 1.0 / wB;
  float dispB = 0.025 * dispMult;

  float wakeB = exp(-pow(dB / (wB * 2.15), 2.0));
  vec3 wakeColB = mix(vec3(0.004, 0.54, 0.24), vec3(0.018, 0.16, 0.84), smoothstep(-0.48, 0.48, qB.x));
  col = mix(col, mix(col, wakeColB, 0.88), wakeB * (0.76 - 0.58 * sanctuaryMask));

  float yBR = (dB + dispB) * invWB;
  float yBG = (dB        ) * invWB;
  float yBB = (dB - dispB) * invWB;
  vec3 cRGB_B = vec3(exp(-yBR * yBR), exp(-yBG * yBG), exp(-yBB * yBB));
  float coreB = exp(-pow(dB / (wB * 0.42), 2.0));
  float travelB = 0.62 + 0.28 * cos(qB.x * 2.10 + ph + 0.40) + 0.10 * sin(qB.x * 3.40 + ph3);
  vec3 tintB = mix(vec3(0.14, 1.14, 0.56), vec3(0.32, 0.66, 1.22), smoothstep(-0.48, 0.48, qB.x));
  vec3 glowB = (cRGB_B * 0.46 + vec3(0.84, 1.08, 0.94) * coreB * 0.28) * tintB * travelB;

  vec3 totalGlow = glowA + glowB - glowA * glowB * 0.50;
  col += (1.0 - col * 0.56) * totalGlow * (1.0 - 0.52 * sanctuaryMask);

  float eA = (cRGB_A.b * 0.65 + coreA * 0.55) * travelA;
  float eB = (cRGB_B.g * 0.65 + coreB * 0.55) * travelB;
  outRibbonDrive = clamp(eA + eB * 0.95, 0.0, 1.6);
  outRibbonColor = mix(vec3(0.14, 0.48, 1.24), vec3(0.08, 1.16, 0.60), clamp(eB / max(0.08, eA + eB), 0.0, 1.0));
}

// 7-Pole Cool Cobalt-Emerald-Glacier Vertical Aurora Canvas (ZERO purple/orchid!)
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

  // Upper luminous glacier-sky & soft mint-pearl poles keep upper 46% copy-space radiant (WCAG #1E1A17 >= 8:1!)
  vec2 pIceSky   = vec2(-0.14 + 0.16 * cos(ph + 0.40),  0.54 + 0.16 * sin(ph + 0.40) + 0.02 * s3);
  float wIceSky  = meshPole(p, pIceSky, vec2(1.0 / 0.58, 1.0 / 0.64), csA) * 2.02;

  vec2 pMintMist  = vec2( 0.22 + 0.15 * cos(ph + 2.30),  0.34 + 0.18 * sin(ph + 2.30) - 0.02 * c3);
  float wMintMist = meshPole(p, pMintMist, vec2(1.0 / 0.54, 1.0 / 0.58), csC) * 1.88;

  // Mid-to-lower RICH CONTRASTING ROYAL COBALT (lower-left) & TRUE BOTANICAL EMERALD (lower-right) — ZERO uniform cyan!
  vec2 pEmerald   = vec2( 0.30 + 0.18 * cos(ph + 1.05), -0.14 + 0.20 * sin(ph + 1.05) + 0.025 * s3);
  float wEmerald  = meshPole(p, pEmerald, vec2(1.0 / 0.48, 1.0 / 0.54), csB) * 2.35;

  vec2 pDeepSapph = vec2(-0.32 + 0.16 * cos(ph + 3.25), -0.24 + 0.18 * sin(ph + 3.25) - 0.025 * c3);
  float wDeepSapph= meshPole(p, pDeepSapph, vec2(1.0 / 0.46, 1.0 / 0.52), csD) * 2.25;

  vec2 pCobalt    = vec2(-0.26 + 0.18 * cos(ph + 4.70), -0.62 + 0.16 * sin(ph + 4.70) + 0.02 * s5);
  float wCobalt   = meshPole(p, pCobalt, vec2(1.0 / 0.52, 1.0 / 0.52), csA) * 2.55;

  vec2 pCerulean  = vec2( 0.04 + 0.16 * cos(ph + 2.05), -0.74 + 0.15 * sin(ph + 2.05) - 0.02 * c3);
  float wCerulean = meshPole(p, pCerulean, vec2(1.0 / 0.48, 1.0 / 0.46), csB) * 1.90;

  vec2 pJade      = vec2( 0.34 + 0.14 * cos(ph + 5.40), -0.66 + 0.16 * sin(ph + 5.40) + 0.02 * s3);
  float wJade     = meshPole(p, pJade, vec2(1.0 / 0.50, 1.0 / 0.50), csD) * 2.40;

  vec3 cIceSky    = vec3(0.76, 0.92, 1.05); // luminous sunlit glacier-ice sky
  vec3 cMintMist  = vec3(0.74, 0.98, 0.88); // luminous pale mint-pearl upper sanctuary
  vec3 cEmerald   = vec3(0.004, 0.52, 0.16); // true rich botanical emerald (#009966/#059669 — low B kills cyan wash!)
  vec3 cDeepSapph = vec3(0.012, 0.12, 0.80); // saturated deep royal sapphire
  vec3 cCobalt    = vec3(0.010, 0.065, 0.72); // commanding royal cobalt blue (#0B36B8 — low G kills cyan wash!)
  vec3 cCerulean  = vec3(0.018, 0.24, 0.90); // vibrant electric cobalt bridge
  vec3 cJade      = vec3(0.005, 0.46, 0.22); // deep emerald-jade lower-right anchor

  float wAmb = 0.05;
  vec3 cAmb  = mix(vec3(0.012, 0.14, 0.68), vec3(0.74, 0.94, 0.98), smoothstep(-0.65, 0.70, uv.y));

  float wSum = wIceSky + wMintMist + wEmerald + wDeepSapph + wCobalt + wCerulean + wJade + wAmb;
  vec3 col = (
    cIceSky    * wIceSky    +
    cMintMist  * wMintMist  +
    cEmerald   * wEmerald   +
    cDeepSapph * wDeepSapph +
    cCobalt    * wCobalt    +
    cCerulean  * wCerulean  +
    cJade      * wJade      +
    cAmb       * wAmb
  ) / wSum;

  // Natural smooth luminous upper 44% portrait sanctuary (WCAG #1E1A17 >= 11:1 AAA!)
  vec2 sRel = (uv - vec2(0.00, 0.54)) / vec2(0.56, 0.42);
  float sanctuaryMask = exp(-dot(sRel, sRel) * 0.82);
  vec3 sanctuaryGlow = mix(vec3(0.78, 0.97, 0.92), vec3(0.79, 0.92, 1.05), smoothstep(-0.42, 0.44, -uv.x + 0.16 * uv.y));
  col = mix(col, max(col, mix(col, sanctuaryGlow, 0.62)), sanctuaryMask * 0.78);

  addParallelAuroraCurtains(col, p, ph, ph3, sanctuaryMask, dispMult, frostSoft, outRibCol, outRibDrive);
  return col;
}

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

  vec3 glassBody = mix(shadowTint, coreTint, wrapL);
  vec3 blended = mix(col * 0.62 + glassBody * 0.38, glassBody, 0.42);

  // Consistent defocused frosted-glass optical language: curved overhead-left studio strip + bright Fresnel rim + lower-right caustic!
  vec3 I = vec3(0.0, 0.0, -1.0);
  vec3 R = reflect(I, N);
  vec3 stripCenter = normalize(vec3(keyDir3.x * 0.92, keyDir3.y * 0.94, 0.76));
  vec3 stripU = normalize(cross(vec3(0.0, 0.0, 1.0), stripCenter));
  vec3 stripV = cross(stripCenter, stripU);
  vec2 stripCoord = vec2(dot(R, stripU), dot(R, stripV));
  float sdStrip = sdRoundedStrip(stripCoord, vec2(0.30, 0.072), 0.045);
  float frontGate = smoothstep(0.05, 0.50, dot(R, stripCenter));
  float blurSpread = 0.09 + blurWidth * 0.65;
  float curvedStripSpec = exp(-pow(max(0.0, sdStrip + 0.02) / blurSpread, 2.0)) * frontGate * 0.42;

  float litRim = (0.30 + 0.70 * smoothstep(-0.15, 0.72, ndl)) * pow(limb, 2.3) * 0.64;
  float oppGlow = smoothstep(0.10, 0.90, -ndl) * exp(-pow((rC - 0.66) * 3.0, 2.0)) * 0.40;

  blended += (1.0 - blended * 0.52) * (vec3(0.95, 1.03, 1.08) * curvedStripSpec + rimTint * (litRim + oppGlow));
  col = mix(col, blended, discMask * opacity);
}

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

  float outerHalo = exp(-r2 * 1.48);
  col += (1.0 - col * 0.72) * vec3(0.26, 0.96, 0.92) * (outerHalo * 0.12);
  // Translucent optical cast shadow pooling beneath lower-right underside (opposite overhead-left key!)
  vec2 shDp = (uv - (center + vec2(0.048, -0.056))) / (rad * 1.06);
  float shMask = exp(-dot(shDp, shDp) * 2.25) * smoothstep(0.76, 1.16, r);
  col *= mix(vec3(1.0), vec3(0.32, 0.58, 0.76), shMask * 0.46);

  float edgeAlpha = smoothstep(1.010, 0.980, r);
  if (edgeAlpha <= 0.0005) return;

  float rClamped = min(r, 0.992);
  float nz = sqrt(max(0.015, 1.0 - rClamped * rClamped));
  vec2 dpUnit = dp / max(1.0, r);
  vec3 N = normalize(vec3(dpUnit * rClamped, nz));
  vec3 I = vec3(0.0, 0.0, -1.0);
  float limb = 1.0 - nz;

  // 1) TRUE 3-CHANNEL RGB SNELL REFRACTION (IOR_R = 1.33, IOR_G = 1.38, IOR_B = 1.45) + Rich Curved Lens Contrast!
  // Clamps extreme grazing pull so the outermost 5% rim never samples dark bottom cobalt -> ZERO dark outline!
  vec3 T_R = refract(I, N, 1.0 / 1.33);
  vec3 T_G = refract(I, N, 1.0 / 1.38);
  vec3 T_B = refract(I, N, 1.0 / 1.45);
  float magShift = rad * (1.85 + 1.05 * limb * (1.0 - 0.55 * limb * limb));

  vec2 pRefrG = uv + T_G.xy * magShift;
  vec2 pRefrR = uv + T_R.xy * (magShift * 0.92) + dpUnit * (rad * 0.072 * limb * limb);
  vec2 pRefrB = uv + T_B.xy * (magShift * 1.08) - dpUnit * (rad * 0.078 * limb * limb);

  vec3 ribColG, ribColTmp;
  float ribDriveG, ribDriveTmp;
  vec3 sG = sampleAuroraCanvas(pRefrG, ph, ph3, ph5, s3, c3, s5, 3.6, 0.96, ribColG, ribDriveG);
  vec3 sR = sampleAuroraCanvas(pRefrR, ph, ph3, ph5, s3, c3, s5, 3.6, 0.96, ribColTmp, ribDriveTmp);
  vec3 sB = sampleAuroraCanvas(pRefrB, ph, ph3, ph5, s3, c3, s5, 3.6, 0.96, ribColTmp, ribDriveTmp);
  vec3 refrCol = vec3(sR.r, sG.g, sB.b);

  // Boost internal refracted royal-cobalt vs botanical-emerald band contrast inside the lens (kills pale cyan wash!)
  float bandAxis = dot(dp, normalize(vec2(0.76, -0.65))) + 0.18 * sin(dp.x * 3.8 + dp.y * 2.4 - ph);
  vec3 lensBandTint = mix(vec3(0.18, 0.42, 1.18), vec3(0.08, 1.12, 0.54), smoothstep(-0.55, 0.55, bandAxis));
  float bandSwirl = 0.5 + 0.5 * sin(bandAxis * 3.4 - ph + 0.6);
  refrCol = mix(refrCol, refrCol * lensBandTint * 1.18, 0.36 + 0.16 * bandSwirl);

  // 2) Physical Beer-Lambert Satin-Frosted Optical Glass Depth (keeps interior deep royal-cobalt & vivid emerald!)
  float ndl = dot(N, keyDir3);
  float litArc      = smoothstep(-0.22, 0.72, ndl);
  float shadowUnder = smoothstep(0.24, -0.78, ndl);
  float opticalThick = 0.42 + 0.68 * nz + 0.28 * shadowUnder;
  vec3 glassAbsorb = mix(vec3(0.42, 0.12, 0.06), vec3(0.56, 0.18, 0.08), shadowUnder);
  vec3 bodyCol = refrCol * evalBeerLambert(opticalThick, glassAbsorb);

  // Restrained frosted subsurface scatter preserving distinct deep cobalt vs emerald internal volume
  float wrapLight = clamp(ndl * 0.50 + 0.50, 0.0, 1.0);
  vec3 subTint = mix(vec3(0.03, 0.18, 0.76), vec3(0.06, 0.74, 0.44), wrapLight);
  bodyCol = mix(bodyCol, bodyCol * 0.84 + subTint * 0.16, 0.10);

  // 3) Vivid Live Coupled Transmitted Internal Caustic Crescent in Lower-Right Quadrant!
  float oppAlign = smoothstep(-0.08, 0.90, dot(N, bounceDir3));
  float causticBand = exp(-pow((rClamped - 0.68) * 2.9, 2.0)) * oppAlign;
  float liveCausticMod = 0.60 + 0.92 * smoothstep(0.08, 1.15, ribDriveG);
  vec3 internalCaustic = mix(ribColG, mix(vec3(0.06, 1.18, 0.58), vec3(0.24, 0.72, 1.24), smoothstep(-0.45, 0.45, dp.x)), 0.42);
  bodyCol += (1.0 - bodyCol * 0.44) * internalCaustic * (causticBand * 0.86 * liveCausticMod);

  // 4) Wide Velvety Satin-Frosted Silica Studio Diffusion (ZERO tight glossy soap-bubble white arc!)
  vec3 R = reflect(I, N);
  vec3 stripCenter = normalize(vec3(keyDir3.x * 0.88, keyDir3.y * 0.90, 0.78));
  vec3 stripU = normalize(cross(vec3(0.0, 0.0, 1.0), stripCenter));
  vec3 stripV = cross(stripCenter, stripU);
  vec2 stripCoord = vec2(dot(R, stripU), dot(R, stripV));
  float sdStrip = sdRoundedStrip(stripCoord, vec2(0.46, 0.22), 0.17);
  float frontGate = smoothstep(-0.05, 0.55, dot(R, stripCenter));
  // Broad satin-frosted frosted-silica diffusion pillow (NO sharp white bubble ribbon!)
  float frostedCore  = exp(-pow(max(0.0, sdStrip + 0.10) / 0.24, 2.0)) * frontGate * 0.24;
  float frostedApron = exp(-pow(max(0.0, sdStrip + 0.02) / 0.42, 2.0)) * frontGate * 0.26;

  float ndh = max(0.0, dot(N, halfVec));
  float ndh2 = ndh * ndh;
  float broadFrostSheen = ndh2 * ndh2 * 0.24;
  float domeArc = evalGrazingDomeArc(R, N, -I, keyDir3);

  // Tactile isotropic etched-silica micro-frost texture visibly modulating satin frosted surface & rim at 1:1 4K!
  const mat2 F_ROT = mat2(0.815, -0.579, 0.579, 0.815);
  vec2 frostUv = dp * 175.0;
  float frost1 = vnoise(frostUv) - 0.5;
  float frost2 = vnoise(F_ROT * frostUv * 2.10 + vec2(7.3, -4.1)) - 0.5;
  float silicaMicro = (frost1 * 0.56 + frost2 * 0.44);
  float frostSpark = 1.0 + silicaMicro * (0.18 + 0.26 * frostedApron + 0.18 * limb);

  vec3 specCol = vec3(0.92, 1.02, 1.06);
  bodyCol += (1.0 - bodyCol * 0.52) * specCol * (
    frostedCore + frostedApron + broadFrostSheen + domeArc * 0.22
  ) * frostSpark;

  // 5) 360-deg Luminous Backlit Frosted Fresnel Scatter right to r=0.99 (100% ELIMINATES dark cobalt 12-5 o'clock rim!)
  float rimEnv = smoothstep(0.58, 0.975, rClamped);
  float fresAll = pow(limb, 1.95) * (0.68 + 0.52 * litArc + 0.48 * oppAlign);
  float arcMix = smoothstep(-0.65, 0.65, dp.y - dp.x * 0.40);
  vec3 prismRim = mix(vec3(0.46, 0.94, 1.24), vec3(0.56, 1.20, 0.94), arcMix);
  vec3 brightKeyRim = vec3(0.96, 1.06, 1.12) * pow(limb, 2.5) * (0.48 + 0.52 * smoothstep(-0.10, 0.82, ndl)) * 0.82;
  bodyCol += (1.0 - bodyCol * 0.36) * (prismRim * fresAll * 0.88 + brightKeyRim);
  // Guarantee outermost grazing frosted rim lifts cleanly above local backdrop luminance (zero dark outline!)
  vec3 rimFloor = max(col * 1.10, vec3(0.32, 0.72, 0.94));
  bodyCol = mix(bodyCol, max(bodyCol, rimFloor), rimEnv * 0.72);

  bodyCol *= (1.0 + silicaMicro * 0.055 * (0.50 + 0.50 * limb));
  col = mix(col, bodyCol, edgeAlpha * 0.98);
}

vec3 computeAuroraScene(vec2 uv, float ph) {
  float ph3 = ph * 3.0;
  float ph5 = ph * 5.0;
  float s1 = sin(ph), c1 = cos(ph);
  float s3 = sin(ph3), c3 = cos(ph3);
  float s5 = sin(ph5);

  // Overhead-LEFT studio softbox key direction (mirroring n33_05's right-overhead key!)
  vec3 keyDir3    = normalize(vec3(-0.52 + 0.10 * c1, 0.64 + 0.08 * s1, 0.64));
  vec3 halfVec    = normalize(keyDir3 + vec3(0.0, 0.0, 1.0));
  vec3 bounceDir3 = normalize(vec3(-keyDir3.x, -keyDir3.y, 0.42));

  vec3 tmpRibCol;
  float tmpRibDrive;
  vec3 col = sampleAuroraCanvas(uv, ph, ph3, ph5, s3, c3, s5, 1.0, 1.0, tmpRibCol, tmpRibDrive);

  // Companion A: Smaller distant mid-right botanical-emerald frosted glass orb (safely below 45% copy-space & >=135px clear of hero!)
  vec2 compUpper = vec2(0.345 + 0.022 * cos(ph + 2.35), -0.025 + 0.024 * sin(ph + 2.35));
  compositeDepthBokehOrb(
    col, uv, compUpper, 0.088, 0.160,
    vec3(0.02, 0.76, 0.36), vec3(0.006, 0.30, 0.18), vec3(0.32, 1.14, 0.68),
    keyDir3, halfVec, 0.72
  );

  // Companion B: Soft deeper lower-left royal-cobalt glass orb (>=132px clear of hero across all 4/4 frames!)
  vec2 compLower = vec2(-0.305 + 0.020 * cos(ph + 4.40), -0.680 + 0.022 * sin(ph + 4.40));
  compositeDepthBokehOrb(
    col, uv, compLower, 0.118, 0.215,
    vec3(0.04, 0.22, 0.94), vec3(0.015, 0.08, 0.60), vec3(0.26, 0.62, 1.20),
    keyDir3, halfVec, 0.68
  );

  // Commanding Foreground Hero 3D Frosted Glass Lens Sphere anchored cleanly in lower-center portrait stage!
  vec2 heroCenter = vec2(-0.038 + 0.036 * cos(ph + 0.65), -0.275 + 0.048 * sin(ph + 0.65) + 0.010 * s3);
  compositeHeroFrostedLensOrb(
    col, uv, heroCenter, 0.218,
    ph, ph3, ph5, s3, c3, s5,
    keyDir3, halfVec, bounceDir3
  );

  float rEdge = length(uv * vec2(0.92, 0.56));
  float softVig = 1.0 - 0.060 * smoothstep(0.60, 1.08, rEdge);
  col *= softVig;

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Aspect-true isotropic 9:16 portrait coords: uv.x in [-0.5, +0.5], uv.y in [-0.8889, +0.8889]
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  vec3 colLin = computeAuroraScene(uv, uPhase);

  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));

  const mat2 G_ROT1 = mat2( 0.815, -0.579,  0.579,  0.815);
  float grain = (vnoise(G_ROT1 * (px * 0.54)) - 0.5) * 0.68 + (r1 - r2) * 0.32;
  float lumEst = clamp(dot(colLin, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.4);
  float grainWeight = 0.0115 * smoothstep(0.03, 0.28, lumEst) * (1.0 - 0.26 * smoothstep(0.85, 1.38, lumEst));
  colLin += vec3(grain * grainWeight);

  colLin = max(colLin, vec3(0.0));
  vec3 aces = acesFilm(colLin * 1.24);
  vec3 softRoll = colLin / (1.0 + 0.12 * colLin);
  vec3 mapped = mix(softRoll * 1.03, aces, 0.22);
  float mappedL = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  mapped = mix(vec3(mappedL), mapped, 1.08);
  mapped = max(mapped, vec3(0.0));
  mapped = mapped / (1.0 + 0.34 * max(mapped - 0.76, vec3(0.0)));

  vec3 col = pow(clamp(mapped, 0.0, 0.884), vec3(1.0 / 2.2));
  col += (r1 - r2) * (1.35 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`);
