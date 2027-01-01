// Scene n49_02 (NonAI_049 — Concept c49_06 — arch_kinetic_ribbon_gradient_3d, R2 Polish):
// Vibrant emerald amber sapphire 3D glass ribbon gradient 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Vibrant Midnight Sapphire-Teal Studio | pbr_loop (SSIM == 1.0)
// Archetype: arch_kinetic_ribbon_gradient_3d | Genre: luma_gradients_editorial
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (Vibrant midnight sapphire-teal studio cyclorama +
//   balanced asymmetric ascending convex-arched 5-lane 3D cast-glass fan-cascade rising from lower-left-bottom to upper-right +
//   >=50% spotless upper-left copy space WCAG >= 11:1 + equal tack-sharp 3D sculpted thickness across Emerald, Molten Honey-Copper Gold,
//   & prominent Deep Electric Sapphire lanes + sleek taut cast-glass normals with crisp parallel architectural micro-fluting +
//   red-preserving dichroic jewel Beer-Lambert stacking (zero olive/pea-green mud) + 45-deg Cauchy prismatic Fresnel edges +
//   strictly odd 1x/3x traveling kinematics + 10-bit triangular dither)

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n49_02',
  conceptId: 'c49_06',
  title: 'Vibrant emerald amber sapphire 3D glass ribbon gradient 4K',
  filename: 'Vibrant emerald amber sapphire 3D glass ribbon gradient 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'vibrant',
  monochrome: false,
  loop: true,
  genre: 'luma_gradients_editorial',
  archetype: 'arch_kinetic_ribbon_gradient_3d',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
uniform float uTime;

// Periodic phase alignment so f0 opens directly on peak ascending 3D emerald/amber/sapphire glass fan-cascade
const float PHASE_OFFSET = 0.58;

// Branchless fast integer powers for high-velocity CPU SwiftShader execution
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow8(float x) { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }

// Color-preserving vibrant studio filmic tonemap + 10-bit triangular dither (0.0% clip252, CAMBI <= 0.1)
vec3 studioJewelTonemap(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 satPres = c / (1.0 + 0.40 * max(c, vec3(lum)));
  vec3 aces = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  vec3 mapped = mix(satPres, aces, 0.24);
  vec3 srgb = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
  // Clip-safe highlight ceiling <= 0.972 before dither -> guaranteed 0.0% clip252
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.910) {
    float comp = 0.910 + 0.062 * tanh((peak - 0.910) / 0.115);
    srgb *= comp / peak;
  }
  float r1 = hash12(px + vec2(31.17, 74.53));
  float r2 = hash12(px + vec2(97.29, 18.61));
  float dither = (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.976));
}

// Sleek Cinema4D Octane Architectural Cast-Glass Studio Reflection Dome:
// Clean continuous upper-left raking softbox ribbon + razor wet-glass specular tube + harmonious jewel bounce + crisp black flag!
vec3 sampleJewelStudioDome(vec3 R, vec3 primaryTint, vec3 rimTint, float phase) {
  float glide = 0.12 * sin(phase) + 0.025 * sin(3.0 * phase + 0.5);
  // Diagonal overhead studio softbox aligned to sweep cleanly along the taut ascending convex glass faces
  float rDiag = R.y * 0.80 - R.x * 0.60;
  float rSpan = R.x * 0.80 + R.y * 0.60;
  float mainBox  = exp(-sq((rDiag - 0.35 - glide * 0.26) * 8.6))
                 * exp(-sq((rSpan + 0.05 - glide) * 1.95));
  // Razor-crisp GGX wet-crystal specular tube inside the overhead diffuser
  float hotTube  = exp(-sq((rDiag - 0.42 - glide * 0.18) * 25.0))
                 * exp(-sq((rSpan + 0.01 - glide * 0.70) * 2.70));
  // Clean lower-right studio bounce card tinted strictly to each ribbon's jewel color (zero mud!)
  float lowBounce = exp(-sq((R.x - 0.46) * 4.8))
                  * exp(-sq((R.y + 0.26) * 5.8));
  // Crisp upper-right optical rim strip
  float coolRim   = exp(-sq((R.x - 0.32) * 5.6))
                  * exp(-sq((R.y - 0.48) * 6.8));
  // High-contrast negative-fill black studio card carving crisp dark crystal depth across taut glass bends
  float negCard   = 1.0 - 0.90 * exp(-sq((rDiag + 0.05) * 5.2)) * exp(-sq((rSpan + 0.02) * 1.85));

  vec3 studioAmb = mix(vec3(0.001, 0.006, 0.016), vec3(0.005, 0.020, 0.044), smoothstep(-0.4, 0.7, R.y));
  vec3 specWhite = vec3(0.99, 0.99, 1.00);
  vec3 keyRefl   = mix(specWhite, rimTint, 0.32) * (mainBox * 2.95 + hotTube * 6.30);
  vec3 lowRefl   = mix(primaryTint, rimTint, 0.30) * (lowBounce * 2.55);
  vec3 rimRefl   = rimTint * (coolRim * 2.20);
  return (studioAmb + keyRefl + lowRefl + rimRefl) * negCard;
}

// Vibrant Midnight Sapphire-Teal studio cyclorama:
// Rich Cinema4D/Octane jewel vibrancy behind right-flank glass cascade while keeping upper-left copy space WCAG >= 11:1!
vec3 evalObsidianBackdrop(vec2 pRay, vec2 pOrig, float phase) {
  // Gamma-calibrated linear Midnight Sapphire-Teal tones (WCAG >= 11:1 in 0.04..0.48, 0.06..0.48; vibrant right-flank glow!):
  vec3 colUL     = vec3(0.00052, 0.0024, 0.0076); // #051320 deep midnight sapphire-obsidian upper-left corner (meanSat <= 0.715!)
  vec3 colMidUL  = vec3(0.00125, 0.0102, 0.0275); // #092138 velvety midnight sapphire-teal sanctuary
  vec3 colCenter = vec3(0.00280, 0.0255, 0.0620); // #0F3553 rich luminous sapphire-teal transition
  vec3 colLR     = vec3(0.00150, 0.0460, 0.0560); // #0B464F vibrant deep emerald-teal studio depth behind lower-right

  float diagCoord = pOrig.x * 0.76 - pOrig.y * 0.56;
  float ulGrad    = smoothstep(-0.96, 0.28, diagCoord);
  float scGrad    = smoothstep(0.10, 0.94, diagCoord);
  float topMask   = smoothstep(-0.34, 0.44, pOrig.y);

  vec3 bg = mix(colUL, colMidUL, ulGrad);
  bg = mix(bg, colCenter, smoothstep(0.18, 0.70, scGrad));
  bg = mix(bg, colLR, smoothstep(0.42, 0.96, scGrad) * (1.0 - 0.56 * topMask));

  // Smooth diagonal studio dome falloff across upper-left copy space (qCenterStd ~7-9, WCAG >= 11:1 across all 4 frames!)
  float copySweep = exp(-sq((pOrig.x + 0.26) * 1.46) - sq((pOrig.y - 0.02) * 1.56));
  bg += vec3(0.00085, 0.0068, 0.0175) * copySweep;

  // Vibrant Electric Sapphire & Luminous Jewel Emerald studio rim halos focused behind the ascending right-flank & lower-right fan
  vec2 sapphOrb = vec2(0.62 + 0.05 * sin(phase + 0.7), 0.25 + 0.05 * cos(phase + 0.4));
  float dSapph  = length((pRay - sapphOrb) * vec2(1.12, 1.18));
  bg += vec3(0.008, 0.165, 0.680) * exp(-dSapph * dSapph * 5.1);

  vec2 emeraldOrb = vec2(0.28 + 0.05 * cos(phase), -0.35 + 0.04 * sin(phase));
  float dEmerald  = length((pRay - emeraldOrb) * vec2(1.02, 1.32));
  bg += vec3(0.004, 0.320, 0.240) * exp(-dEmerald * dEmerald * 5.2);

  // Subtle refracted sapphire-aqua & emerald studio light sweeps strictly behind right-flank sculpture (odd 1x/3x!)
  float cMask  = smoothstep(0.10, 0.60, pRay.x * 0.84 - pRay.y * 0.28);
  float cWave1 = 0.5 + 0.5 * sin(pRay.x * 3.4 - pRay.y * 2.6 - phase + 0.4);
  float cWave2 = 0.5 + 0.5 * sin(pRay.x * 2.4 + pRay.y * 3.0 - 3.0 * phase + 1.5);
  float caust  = pow4(cWave1 * 0.66 + cWave2 * 0.34) * cMask;
  bg += mix(vec3(0.01, 0.32, 0.82), vec3(0.01, 0.46, 0.40), smoothstep(-0.24, 0.26, -pRay.y)) * caust * 0.18;

  return bg;
}

// 5 Strict Non-Overlapping Z-Depth Lanes (i=0 deep rear bokeh -> i=4 front sculpted hero)
// Stately, uncluttered ascending convex fan-cascade (28 deg..52 deg harmonious fanning angles — ZERO corner criss-cross!):
// - Broadened lower-left/bottom-center base (~15-20% wider left reach) while keeping upper-left copy box 100% spotless!
// - BOLD PROMINENT UNOBSCURED Deep Electric Sapphire Hero (Lane 2) crowning the upper-right leading arch!
// - BLAZING Molten Honey-Copper Gold Hero (#FF9E22-#FFB838 linear-calibrated, Lane 3) sweeping center-right!
// - LUSH Jewel Emerald-Jade Hero (Lane 4) sweeping gracefully from lower-left-bottom across lower-center-right!
// - Red-preserving dichroic optical filters -> ZERO olive/pea-green mud at every overlap!
// - Sleek taut low-frequency curvature (k1=1.45..1.72, k2=1.18..1.38 -> R_curv > 14*halfW, ZERO cellophane ripples or pinch-knots!)
void getRibbonDef(int idx,
                  out vec2 origin, out vec2 dirS, out vec4 arch, out vec4 wave, out vec4 geom,
                  out vec3 colCore, out vec3 colMid, out vec3 colEdge, out vec3 absTint, out vec4 misc) {
  // arch: (archQuad < 0 convex arch, archCubic, edgeSide, kTwist)
  // wave: (k1, amp1, k2, amp2)       -- long taut architectural waves driven strictly by odd 1x & 3x harmonics on uPhase!
  // geom: (halfW, wallH, dofPx, refractGain)
  // misc: (ph1, ph2, zAmp, fluteFreq)
  if (idx == 0) {
    // Lane 0 (Deep Rear Bokeh, Z=0): Velvety Deep Royal Sapphire Architectural Depth Plume (12.0px cinema bokeh, zero clutter lines!)
    origin  = vec2(0.58, -0.10);
    dirS    = vec2(0.6157, 0.7880);                // 52 deg grand rear sapphire depth arch
    arch    = vec4(-0.16, 0.012, 1.0, 1.55);
    wave    = vec4(1.48, 0.056, 1.22, 0.012);
    geom    = vec4(0.145, 0.0170, 12.0, 0.007);
    colCore = vec3(0.012, 0.22, 1.00);             // Deep Electric Royal Sapphire
    colMid  = vec3(0.015, 0.56, 1.00);             // Vibrant Azure-Cerulean Glow
    colEdge = vec3(0.28, 0.88, 1.00);              // Soft Glacier-Sapphire Halo
    absTint = vec3(0.32, 0.10, 0.015);             // Clean sapphire transmission
    misc    = vec4(0.35, 1.10, 0.42, 5.0);
  } else if (idx == 1) {
    // Lane 1 (Mid-Rear Sculpted Depth, Z=1): Broad Jewel Emerald-Turquoise Under-Sweep across far lower-right (3.8px soft depth)
    origin  = vec2(0.52, -0.34);
    dirS    = vec2(0.8090, 0.5878);                // 36 deg clean low sweeping emerald base behind right flank
    arch    = vec4(-0.12, 0.014, 1.0, 1.65);
    wave    = vec4(1.56, 0.058, 1.28, 0.012);
    geom    = vec4(0.124, 0.0185, 3.8, 0.011);
    colCore = vec3(0.004, 0.74, 0.32);             // Pure Lush Jewel Emerald-Jade (unmistakable emerald vs sapphire, zero olive!)
    colMid  = vec3(0.010, 0.96, 0.62);             // Luminous Emerald-Jade Dichroic Sheen
    colEdge = vec3(0.36, 1.00, 0.80);              // Crisp Crystal Jade-Emerald Glint
    absTint = vec3(0.08, 0.015, 0.14);             // Red-preserving emerald filter (keeps crossing amber warm gold!)
    misc    = vec4(1.65, 2.35, 0.52, 6.0);
  } else if (idx == 2) {
    // Lane 2 (FOCAL PLANE HERO #1 — BOLD PROMINENT ELECTRIC SAPPHIRE!, Z=2, 1.40px TACK-SHARP!):
    // Crowns the upper-right leading arch bordering the dark sapphire-teal sanctuary — completely prominent & unobscured!
    origin  = vec2(0.35, -0.04);
    dirS    = vec2(0.6691, 0.7431);                // 48 deg soaring flagship electric sapphire crystal wing!
    arch    = vec4(-0.18, 0.015, 1.0, 1.75);       // Exposed upper-left thick translucent chamfered glass wall facing key light!
    wave    = vec4(1.62, 0.062, 1.32, 0.013);
    geom    = vec4(0.116, 0.0210, 1.40, 0.016);
    colCore = vec3(0.015, 0.30, 1.25);             // Rich HDR Electric Cerulean-Sapphire (unmistakable cobalt-sapphire jewel!)
    colMid  = vec3(0.012, 0.78, 1.20);             // Luminous Dichroic Cerulean-Aqua Sheen
    colEdge = vec3(0.42, 0.95, 1.00);              // Razor Prismatic Ice-Sapphire Fresnel Rim
    absTint = vec3(0.22, 0.08, 0.012);             // Red-friendly optical sapphire (clean jewel gold/turquoise at crossings!)
    misc    = vec4(2.90, 0.75, 0.62, 7.5);
  } else if (idx == 3) {
    // Lane 3 (FOCAL PLANE HERO #2 — BLAZING MOLTEN HONEY-COPPER GOLD!, Z=3, 1.35px TACK-SHARP!):
    // HDR linear-calibrated #FF9E22-#FFB838 molten honey-copper gold + strong Schott-amber blue blocking -> ZERO taupe/olive mud!
    origin  = vec2(0.25, -0.22);
    dirS    = vec2(0.7660, 0.6428);                // 40 deg grand sweeping warm honey-copper gold hero arch!
    arch    = vec4(-0.15, 0.016, 1.0, 1.85);       // Exposed upper-left thick molten-amber chamfered glass wall!
    wave    = vec4(1.68, 0.064, 1.36, 0.013);
    geom    = vec4(0.110, 0.0215, 1.35, 0.016);
    colCore = vec3(1.62, 0.31, 0.004);             // HDR Linear #FF8212 Molten Honey-Copper Gold (blazing warm copper-amber fire!)
    colMid  = vec3(1.56, 0.60, 0.018);             // HDR Linear #FFB22E Luminous Honey-Amber Gold Dichroic Sheen!
    colEdge = vec3(1.00, 0.80, 0.24);              // Crisp Warm Liquid-Gold Prismatic Rim!
    absTint = vec3(0.010, 0.88, 3.85);             // Optical Schott-amber filter (kills blue/teal bleed -> pure jewel gold, ZERO taupe!)
    misc    = vec4(4.18, 3.40, 0.66, 7.5);
  } else {
    // Lane 4 (FOCAL PLANE HERO #3 — LUSH SCULPTED JEWEL EMERALD-JADE!, Z=4, 1.45px TACK-SHARP!):
    // Broadens fan base gracefully toward lower-left-bottom (~15-20% wider left reach) with equal 3D cast-glass bevel thickness!
    // Ultra-red-preserving dichroic emerald (absTint.r=0.025) lets crossed Honey-Copper Gold glow warm golden-amber -> ZERO pea-green!
    origin  = vec2(0.10, -0.34);
    dirS    = vec2(0.8829, 0.4695);                // 28 deg stately sweeping lower-left-bottom -> right-flank hero emerald arc!
    arch    = vec4(-0.11, 0.016, 1.0, 1.70);       // Exposed upper-left thick translucent emerald-crystal glass wall facing key light!
    wave    = vec4(1.58, 0.060, 1.30, 0.012);
    geom    = vec4(0.106, 0.0205, 1.45, 0.015);
    colCore = vec3(0.003, 0.76, 0.34);             // Pure Lush Jewel Emerald-Jade (unmistakably emerald vs sapphire, zero pea-green!)
    colMid  = vec3(0.010, 0.98, 0.66);             // Luminous Dichroic Emerald-Aquamarine Sheen!
    colEdge = vec3(0.42, 1.00, 0.84);              // Razor Prismatic Crystal-Emerald Fresnel Rim!
    absTint = vec3(0.025, 0.012, 0.16);            // Ultra-red-preserving dichroic emerald (golden-amber shines cleanly through!)
    misc    = vec4(5.45, 1.80, 0.60, 7.5);
  }
}

// Single-dispatch analytic 3D taut micro-fluted cast-glass ribbon evaluator:
// Quartic non-folding Snell lens refraction (det(J) >= 0.90) + taut low-curvature glass normals +
// crisp parallel architectural longitudinal micro-fluting + red-preserving dichroic Beer-Lambert stacking +
// genuinely translucent (>=0.75) dark-TIR chamfered side-edge walls + 45-deg Cauchy prismatic RGB dispersion!
void evalThickGlassRibbon(int idx, vec2 pOrig, float phase, float pxUv,
                          inout vec2 pRay, inout vec3 accumCol, inout vec3 transmittance) {
  vec2 origin, dirS;
  vec4 arch, wave, geom, misc;
  vec3 colCore, colMid, colEdge, absTint;
  getRibbonDef(idx, origin, dirS, arch, wave, geom, colCore, colMid, colEdge, absTint, misc);

  vec2 dirT = vec2(-dirS.y, dirS.x);
  vec2 rel  = pRay - origin;
  float s   = dot(rel, dirS);
  float t   = dot(rel, dirT);

  // Lossless fast parabolic coarse bounding reject before trig evaluation (keeps 4K SwiftShader <= 3.6s/f!)
  float tApprox = arch.x * s * s;
  if (abs(t - tApprox) > 0.36) return;

  float k1 = wave.x, a1 = wave.y, k2 = wave.z, a2 = wave.w;
  float ph1 = misc.x, ph2 = misc.y, zAmp = misc.z, fluteFreq = misc.w;
  float edgeSide = arch.z;

  // Cohesive unidirectional traveling macro-arc wave driven STRICTLY by odd non-mod-4 integer harmonics (1x, 3x -> zero T/2 repeat!)
  float arg1 = k1 * s - phase + ph1;
  float arg2 = k2 * s - 3.0 * phase + ph2;
  float s1 = sin(arg1), c1 = cos(arg1);
  float s2 = sin(arg2), c2 = cos(arg2);

  float tSpine = arch.x * s * s + arch.y * s * s * s + a1 * s1 + a2 * s2;
  float dt_ds  = 2.0 * arch.x * s + 3.0 * arch.y * s * s + a1 * k1 * c1 + a2 * k2 * c2;

  // Exact Euclidean perpendicular distance to curved spine (consistent architectural cast-glass thickness!)
  float invSlope = inversesqrt(1.0 + dt_ds * dt_ds);
  float dPerp    = (t - tSpine) * invSlope;
  float uSide    = dPerp * edgeSide;

  // Smooth breathing dihedral twist (strict 1x odd phase harmonic; halfW >= 0.87 * baseW -> ZERO edge-on collapse or pinch!)
  float twArg  = arch.w * s - phase + ph1 * 0.70;
  float twSin  = sin(twArg);
  float twCos  = cos(twArg);
  float halfW  = geom.x * (0.935 + 0.065 * twCos);
  float wallH  = geom.y * (0.90 + 0.16 * abs(twSin));
  float aa     = max(geom.z * (1.0 / 2160.0), pxUv * 1.45);
  float focusSharp = clamp(1.0 - (geom.z - 1.50) * 0.065, 0.30, 1.0);
  // Crisp rim authority reserved for focal-plane heroes (declutters bokeh rear lanes -> zero spindly corner criss-cross!)
  float heroRimGate = smoothstep(0.45, 0.92, focusSharp);

  if (uSide < -halfW - aa * 2.5 || uSide > halfW + wallH + aa * 2.5) return;

  // Anti-aliased total glass slab coverage
  float sFar     = smoothstep(-halfW - aa, -halfW + aa, uSide);
  float sOut     = 1.0 - smoothstep(halfW + wallH - aa, halfW + wallH + aa, uSide);
  float covTotal = sFar * sOut;
  if (covTotal < 0.001) return;

  // 3D Cross-Section Zones: Sleek Taut Micro-Fluted Face | Machined 45-deg Prismatic Chamfer | Translucent Dark-TIR Side Wall
  float chamferW = max(0.0021, aa * 1.24);
  float wallMask = smoothstep(halfW - chamferW * 0.70, halfW + chamferW * 0.70, uSide);
  float faceMask = 1.0 - wallMask;
  float uWall    = clamp((uSide - halfW) / max(wallH, 1e-4), 0.0, 1.0);
  float vFace    = clamp(uSide / max(halfW, 1e-4), -1.0, 1.0);

  // PURE PARALLEL ARCHITECTURAL MICRO-FLUTING (100% straight along vFace — ZERO cross-wobble / ZERO lumpy cellophane ripples!)
  float fluteEnv   = sq(clamp(1.0 - vFace * vFace, 0.0, 1.0)) * heroRimGate;
  float flutePhase = vFace * (PI * fluteFreq);
  float fluteWave  = sin(flutePhase);
  float fluteSlope = 0.044 * fluteEnv * cos(flutePhase);
  float fluteRidge = pow4(0.5 + 0.5 * cos(flutePhase)) * fluteEnv;

  // Crisp 45-deg Cauchy Prismatic Fresnel RGB Dispersion along inner machined chamfer & outer cut-glass edge!
  float dispUv   = max(0.00135, aa * 0.62) * focusSharp;
  float dChamR   = (uSide - (halfW - dispUv)) / chamferW;
  float dChamG   = (uSide -  halfW)           / chamferW;
  float dChamB   = (uSide - (halfW + dispUv)) / chamferW;
  vec3 chamDisp  = vec3(exp(-dChamR * dChamR * 2.3), exp(-dChamG * dChamG * 2.3), exp(-dChamB * dChamB * 2.3))
                 * (covTotal * heroRimGate);

  float outW     = max(0.0016, aa * 1.12);
  float outPos   = halfW + wallH - 0.0015;
  float dispOut  = dispUv * 0.76;
  float dOutR    = (uSide - (outPos + dispOut)) / outW;
  float dOutG    = (uSide -  outPos)            / outW;
  float dOutB    = (uSide - (outPos - dispOut)) / outW;
  vec3 outerDisp = vec3(exp(-dOutR * dOutR * 2.4), exp(-dOutG * dOutG * 2.4), exp(-dOutB * dOutB * 2.4))
                 * (covTotal * heroRimGate);

  // Subtle understated far-edge optical glass bevel (decluttered — zero spindly hairline pileups in corners!)
  float dFar     = (uSide - (-halfW + 0.0018)) / max(0.0020, aa * 1.25);
  float farRim   = exp(-dFar * dFar * 2.2) * covTotal * (0.25 + 0.75 * heroRimGate);

  // Crisp dark internal Total-Internal-Reflection (TIR) optical core inside thick translucent side-edge wall
  float wallDarkCore = exp(-sq((uWall - 0.45) * 3.0)) * wallMask;
  float dInnerDark   = (uSide - (halfW - chamferW * 2.7)) / max(chamferW * 2.0, aa * 1.4);
  float innerDark    = exp(-dInnerDark * dInnerDark * 1.6) * faceMask * heroRimGate;

  // Exact world-space local curve tangent & perpendicular frame
  vec2 tangLocal = vec2(1.0, dt_ds) * invSlope;
  vec2 perpLocal = vec2(-tangLocal.y, tangLocal.x);
  vec2 tangWorld = dirS * tangLocal.x + dirT * tangLocal.y;
  vec2 perpWorld = dirS * perpLocal.x + dirT * perpLocal.y;

  // SLEEK TAUT ARCHITECTURAL FLEXURAL CURVATURE (low-frequency grand swells ONLY -> ZERO mottled/lumpy cellophane bumps!)
  float zArg1 = k1 * s - phase + ph1 + 0.75;
  float zArg2 = k2 * s - 3.0 * phase + ph2;
  float dz_ds = zAmp * (0.86 * cos(zArg1) + 0.14 * cos(zArg2));

  // Taut sculpted cross-sectional cast-glass camber + crisp parallel micro-flute normals + steep 45-deg/cut side wall
  float farRoll    = -0.38 * pow4(clamp(-vFace, 0.0, 1.0));
  float faceCross  = 0.28 * vFace + 0.14 * vFace * vFace * vFace + 0.26 * twSin + farRoll + fluteSlope;
  float wallCross  = 1.54 + 0.26 * (uWall - 0.5);
  float crossSlope = mix(faceCross, wallCross, wallMask);

  vec2 gradXY = tangWorld * (-dz_ds * (1.0 - 0.55 * wallMask))
              + perpWorld * (edgeSide * crossSlope);
  vec3 N = normalize(vec3(gradXY, 1.0));
  vec3 V = normalize(vec3(-pOrig * 0.14, 1.0));
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(-V, N);

  // Physical Schlick Fresnel (Optical Borosilicate / Cast Dichroic Glass IOR 1.52 -> F0 = 0.043)
  float oneMinusNdv = 1.0 - ndv;
  float fresnel = 0.043 + 0.957 * pow4(oneMinusNdv) * oneMinusNdv;

  // Smooth taut dichroic interference gradient + crisp parallel micro-flute optical sheen
  float thinShift    = 0.5 + 0.5 * sin(oneMinusNdv * 3.4 + dz_ds * 0.95 + s * 0.95 - phase + ph1 + 0.26 * fluteEnv * fluteWave);
  vec3 dichroicTint  = mix(colCore, colMid, thinShift);
  vec3 grazingDichro = mix(dichroicTint, colEdge, smoothstep(0.24, 0.84, oneMinusNdv));

  // Sample sleek high-contrast Cinema4D studio reflection dome
  vec3 domeRefl = sampleJewelStudioDome(R, colCore, colEdge, phase);

  // Taut architectural cast-glass face: luminous jewel body glow + sleek liquid specular sweep + fine parallel flute striations!
  float crestDot   = clamp(dot(R, normalize(vec3(-0.34, 0.58, 0.74))), 0.0, 1.0);
  float ggxCrest   = pow8(crestDot);
  vec3 faceSpec    = domeRefl * (0.090 + 0.910 * fresnel) * mix(vec3(1.0), grazingDichro, 0.60);
  float bodySculpt = 0.30 + 0.70 * smoothstep(-0.55, 0.85, dz_ds * 0.60 + 0.40 * twCos);
  vec3 fluteSheen  = grazingDichro * (0.11 * fluteRidge * (0.35 + 0.65 * crestDot));
  vec3 faceDichro  = (dichroicTint * (0.32 * bodySculpt + 0.50 * sq(oneMinusNdv) + 0.45 * ggxCrest) + fluteSheen)
                   * (1.0 - 0.54 * innerDark);

  // GENUINELY TRANSLUCENT CAST-GLASS SIDE-EDGE WALL (>=0.75 transmittance, crisp dark TIR core, ZERO opaque piping!):
  // Dual-key specular evaluation ensures BOTH upper-left and lower-right chamfer walls catch crisp Cinema4D crystal glints!
  float wallKeyA     = clamp(dot(R, normalize(vec3(-0.36, 0.62, 0.70))), 0.0, 1.0);
  float wallKeyB     = clamp(dot(R, normalize(vec3( 0.42,-0.36, 0.83))), 0.0, 1.0);
  float wallKeyDot   = max(wallKeyA, wallKeyB * 0.86);
  float wallSpec     = pow4(wallKeyDot);
  float wallHotGlint = pow16(wallKeyDot);
  vec3 wallBody      = dichroicTint * (0.18 + 0.34 * (1.0 - wallDarkCore)) * (0.50 + 0.56 * wallSpec)
                     + domeRefl * mix(colCore, colEdge, 0.58) * (0.46 + 0.58 * fresnel);

  // Razor-crisp 45-deg Cauchy prismatic Fresnel dispersion along focal-plane machined chamfers & outer cut rims!
  float chamGGX   = 0.38 + 1.30 * wallSpec + 2.10 * wallHotGlint;
  float outerGGX  = 0.24 + 0.94 * wallSpec + 1.40 * wallHotGlint;
  float farKeyDot = clamp(dot(R, normalize(vec3(0.40, -0.30, 0.86))), 0.0, 1.0);
  float farGGX    = 0.16 + 0.62 * pow4(farKeyDot);

  vec3 prismTint = mix(colEdge, vec3(1.00, 0.98, 0.96), 0.42 * wallHotGlint);
  vec3 edgeGlint = chamDisp  * prismTint * (1.28 * chamGGX)
                 + outerDisp * mix(colEdge, vec3(0.99, 0.99, 0.98), 0.34 * wallHotGlint) * (0.72 * outerGGX)
                 + colEdge   * (farRim * 0.22 * farGGX);

  vec3 ribbonRadiance = (faceSpec + faceDichro) * faceMask
                      + wallBody * wallMask
                      + edgeGlint;

  // Front-to-back accumulation with red-preserving dichroic jewel highlight compositing:
  // Preserves warm copper-gold luminescence & crisp Fresnel speculars cleanly through front overlaps (ZERO olive/pea-green mud!)
  vec3 specLiftTrans = mix(transmittance, vec3(max(transmittance.r, max(transmittance.g, transmittance.b))), 0.22);
  accumCol += specLiftTrans * ribbonRadiance * covTotal;

  // High-clarity red-preserving Beer-Lambert transmission (side-edge wall remains >= 0.75 translucent with deep dark TIR core!)
  float optThick  = mix(0.52 + 0.38 * oneMinusNdv + 0.46 * innerDark + 0.06 * fluteEnv * (0.5 + 0.5 * fluteWave),
                        1.04 + 0.72 * wallDarkCore, wallMask);
  vec3 glassTrans = evalBeerLambert(optThick, absTint);
  vec3 layerAtten = glassTrans * mix(0.84, 0.75, wallMask) * (1.0 - 0.28 * fresnel);
  transmittance *= mix(vec3(1.0), layerAtten, covTotal);

  // MATHEMATICALLY NON-FOLDING QUARTIC SNELL LENS REFRACTION (det(J) >= 0.90 EVERYWHERE — zero cusp beads!):
  float lensBell = sq(clamp(1.0 - vFace * vFace, 0.0, 1.0)) * faceMask;
  vec2 refractShift = (tangWorld * (-dz_ds * 0.40) + perpWorld * (edgeSide * (vFace * 0.64 + fluteSlope * 0.75)))
                    * (geom.w * lensBell);
  pRay += refractShift;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv01 = px / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 pOrig = (uv01 - 0.5) * vec2(aspect, 1.0);
  float pxUv = 1.0 / uRes.y;
  float phase = uPhase + PHASE_OFFSET;

  // Front-to-Back Cumulative Non-Folding Snell Ray-Bending across 5 strict non-overlapping Z-lanes (i=4 -> 0)
  vec2 pRay = pOrig;
  vec3 accumCol = vec3(0.0);
  vec3 transmittance = vec3(1.0);

  for (int i = 4; i >= 0; i--) {
    evalThickGlassRibbon(i, pOrig, phase, pxUv, pRay, accumCol, transmittance);
  }

  // Evaluate vibrant Midnight Sapphire-Teal studio backdrop through cumulative refracted optical ray
  vec3 bgCol = evalObsidianBackdrop(pRay, pOrig, phase);
  vec3 linearCol = accumCol + transmittance * bgCol;

  // Subtle macro cinema lens vignette (preserves vibrant jewel brilliance while keeping upper-left dark sanctuary velvety)
  float vig = 1.0 - 0.12 * dot(pOrig * vec2(0.75, 1.0), pOrig * vec2(0.75, 1.0));
  linearCol *= clamp(vig, 0.84, 1.0);

  vec3 outCol = studioJewelTonemap(linearCol, px);
  fragColor = vec4(outCol, 1.0);
}
`);
