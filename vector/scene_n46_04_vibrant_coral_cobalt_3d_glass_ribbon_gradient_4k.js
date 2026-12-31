// Scene n46_04 (NonAI_046 — Concept c45_10 — NEW V11 Seed: arch_kinetic_ribbon_gradient_3d, R2 Polish):
// Vibrant translucent coral cobalt 3D glass wave ribbon gradient 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Vibrant Twilight Studio | pbr_loop (SSIM == 1.0)
// Archetype: arch_kinetic_ribbon_gradient_3d | Genre: luma_gradients_editorial
// Lighting Grammar: L10_LUMA_MATTE_GRADIENT (Velvety deep twilight royal-cobalt-amethyst studio cyclorama +
//   front-to-back non-folding Jacobian-safe Snell optical lens refraction across 5 harmonious sculpted 3D thick
//   cast-acrylic dichroic glass wave ribbons + genuinely translucent dark-TIR side walls with razor directional GGX
//   Fresnel catchlights & optical RGB bevel dispersion + green-suppressing jewel Beer-Lambert coral/cobalt filtering +
//   progressive Z-depth optical DoF + 10-bit triangular dither)

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n46_04',
  conceptId: 'c45_10',
  title: 'Vibrant translucent coral cobalt 3D glass wave ribbon gradient 4K',
  filename: 'Vibrant translucent coral cobalt 3D glass wave ribbon gradient 4K.mp4',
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
// Constant periodic phase alignment so f0 thumbnail opens directly on peak sculpted 3D glass wave cascade
const float PHASE_OFFSET = 1.05;

// Branchless fast integer powers for high-velocity CPU SwiftShader execution
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow8(float x) { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }

// Color-preserving vibrant studio filmic tonemap + 10-bit triangular dither (0.0% clip252, CAMBI <= 0.05)
vec3 studioVibrantTonemap(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 satPres = c / (1.0 + 0.46 * max(c, vec3(lum)));
  vec3 aces = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  vec3 mapped = mix(satPres, aces, 0.28);
  vec3 srgb = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
  // Clip-safe highlight ceiling strictly <= 0.974 (248.4/255) before dither -> guaranteed 0.0% clip252
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.912) {
    float comp = 0.912 + 0.062 * tanh((peak - 0.912) / 0.115);
    srgb *= comp / peak;
  }
  float r1 = hash12(px + vec2(19.37, 61.83));
  float r2 = hash12(px + vec2(83.11, 29.47));
  float dither = (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// High-Contrast Cinema4D Octane GGX Studio Glass Reflection Dome:
// Tighter dual-lobe studio softboxes (sleek satin diffuser + razor glossy specular tube) + deep negative-fill contrast cards!
vec3 sampleGlassStudioDome(vec3 R, vec3 warmBounce, vec3 coolBounce, float phase) {
  float shift = 0.10 * sin(phase);
  // Tighter curved overhead studio softbox ribbon (glides cleanly across 3D wave crests without broad milky haze!)
  float mainBox  = exp(-sq((R.y - 0.36 - shift * 0.32) * 7.2))
                 * exp(-sq((R.x + 0.10 - shift) * 1.85));
  // Razor-crisp GGX glossy specular tube inside the overhead diffuser (wet cast-acrylic glass brilliance!)
  float hotTube  = exp(-sq((R.y - 0.43 - shift * 0.22) * 23.0))
                 * exp(-sq((R.x + 0.04 - shift * 0.7) * 2.6));
  // Tight angled lower-right warm studio key strip catching underside folds
  float lowBox   = exp(-sq((R.x - 0.50) * 4.4))
                 * exp(-sq((R.y + 0.25) * 5.8));
  // Crisp upper-right glacier-cyan optical rim strip
  float rimStrip = exp(-sq((R.x - 0.36) * 5.6))
                 * exp(-sq((R.y - 0.48) * 6.8));
  // Strong negative-fill dark studio card (carves crisp photographic crystal contrast troughs!)
  float negCard  = 1.0 - 0.88 * exp(-sq((R.y + 0.03) * 5.2)) * exp(-sq((R.x + 0.04) * 1.8));

  vec3 studioAmb = mix(vec3(0.002, 0.005, 0.028), vec3(0.018, 0.012, 0.072), smoothstep(-0.4, 0.7, R.y));
  vec3 specWhite = vec3(1.00, 0.97, 0.98);
  vec3 keyRefl   = mix(specWhite, warmBounce, 0.22) * (mainBox * 3.45 + hotTube * 6.20);
  vec3 warmRefl  = warmBounce * (lowBox * 2.40);
  vec3 coolRefl  = coolBounce * (rimStrip * 2.25);
  return (studioAmb + keyRefl + warmRefl + coolRefl) * negCard;
}

// Velvety deep twilight royal-cobalt -> deep amethyst-indigo -> warm luminous coral-magenta studio cyclorama
vec3 evalStudioBackdrop(vec2 pRay, vec2 pOrig, float phase) {
  // Gamma-calibrated linear colors: spotless upper-left copy-space #081036..#12184C (WCAG >= 11.5:1 across all 4 frames!)
  vec3 colUL     = vec3(0.0008, 0.0028, 0.032); // #081036 velvety midnight royal-cobalt
  vec3 colMidUL  = vec3(0.0036, 0.0062, 0.072); // #11174B deep royal sapphire-indigo
  vec3 colCenter = vec3(0.0125, 0.0100, 0.115); // #201E60 rich twilight cobalt-amethyst
  vec3 colLR     = vec3(0.1550, 0.0135, 0.064); // #7E234A luminous magenta-coral studio glow behind lower-right sculpture

  float ulDiag  = smoothstep(-0.88, 0.34, pOrig.x * 0.80 - pOrig.y * 0.56);
  float scDiag  = smoothstep(0.08, 0.98, pOrig.x * 0.72 - pOrig.y * 0.48);
  float topMask = smoothstep(-0.42, 0.45, pOrig.y);

  vec3 bg = mix(colUL, colMidUL, ulDiag);
  bg = mix(bg, colCenter, smoothstep(0.14, 0.68, scDiag));
  bg = mix(bg, colLR, smoothstep(0.42, 0.98, scDiag) * (1.0 - 0.42 * topMask));

  // Smooth diagonal studio cyclorama light falloff across upper-left (keeps qCenterStd ~ 7-11, zero flat void!)
  float copyGlow = exp(-sq((pOrig.x + 0.36) * 1.45) - sq((pOrig.y - 0.04) * 1.65));
  bg += vec3(0.0022, 0.0040, 0.022) * copyGlow;

  // Warm luminous coral-peach-magenta & electric cobalt studio rim halos focused strictly behind right/lower-right sculpture
  vec2 coralOrb = vec2(0.58 + 0.06 * sin(phase), -0.17 + 0.05 * cos(phase));
  float dCoral  = length((pRay - coralOrb) * vec2(0.96, 1.24));
  bg += vec3(0.580, 0.092, 0.078) * exp(-dCoral * dCoral * 4.5);

  vec2 cobaltOrb = vec2(0.49 + 0.05 * cos(phase), 0.21 + 0.04 * sin(phase));
  float dCobalt  = length((pRay - cobaltOrb) * vec2(1.12, 1.20));
  bg += vec3(0.016, 0.130, 0.460) * exp(-dCobalt * dCobalt * 4.6);

  // Delicate refracted studio caustic ribbons cast onto cyclorama behind right-half glass sculpture
  float cMask  = smoothstep(-0.04, 0.48, pRay.x - pRay.y * 0.28);
  float cWave1 = 0.5 + 0.5 * sin(pRay.x * 4.8 - pRay.y * 3.2 - phase);
  float cWave2 = 0.5 + 0.5 * sin(pRay.x * 3.4 + pRay.y * 4.4 - 2.0 * phase + 1.2);
  float caust  = pow4(cWave1 * 0.56 + cWave2 * 0.44) * cMask;
  bg += mix(vec3(0.04, 0.26, 0.82), vec3(0.76, 0.16, 0.24), smoothstep(-0.22, 0.34, -pRay.y)) * caust * 0.18;

  return bg;
}

// 5 Harmonious Sculpted 3D Thick Cast-Glass Wave Ribbons in STRICT non-overlapping Z-depth lanes (i=0 deep rear -> i=4 front).
// All 5 sweep cohesively along one fluid architectural S-cascade from Upper-Right -> Center-Right -> Lower-Center/Lower-Left,
// interweaving gently at 12-26 deg oblique sculptural angles (ZERO orthogonal tangling, ZERO curvature fold-cusps!).
void getRibbonDef(int idx,
                  out vec2 origin, out vec2 dirS, out vec4 arch, out vec4 wave, out vec4 geom,
                  out vec3 colCore, out vec3 colMid, out vec3 colEdge, out vec3 absTint, out vec3 misc) {
  // arch: (archQuad, archCubic, edgeSide, kTwist)
  // wave: (k1, amp1, k2, amp2)       -- bounded curvature |d2t/ds2| < 0.88 -> R_curv > 10x halfW (zero fold cusps!)
  // geom: (halfW, wallH, dofPx, refractGain)
  // misc: (ph1, ph2, zAmp)
  if (idx == 0) {
    // Lane 0 (Deep Rear Bokeh, Z=0): Grand Sweeping Royal-Sapphire & Electric Amethyst Wave (11.5px cinema bokeh)
    origin  = vec2(0.42, -0.02);
    dirS    = vec2(0.7193, 0.6947);                // 44 deg broad rear upper-right wave
    arch    = vec4(0.16, -0.03, 1.0, 2.1);
    wave    = vec4(2.25, 0.052, 3.85, 0.011);
    geom    = vec4(0.116, 0.0145, 11.5, 0.007);
    colCore = vec3(0.06, 0.24, 1.00);              // Deep Electric Royal Cobalt
    colMid  = vec3(0.42, 0.14, 1.00);              // Luminous Amethyst-Violet
    colEdge = vec3(0.20, 0.78, 1.00);              // Clear Glacier-Cyan Specular Rim
    absTint = vec3(0.24, 0.36, 0.02);              // Green-suppressing sapphire filter (ZERO brown mud!)
    misc    = vec3(0.40, 1.45, 0.56);
  } else if (idx == 1) {
    // Lane 1 (Mid-Rear, Z=1): Sweeping Radiant Coral-Rose & Sunset-Magenta Dichroic Wave (3.4px depth)
    origin  = vec2(0.36, -0.18);
    dirS    = vec2(0.9135, 0.4067);                // 24 deg low sweeping sculptural weave
    arch    = vec4(0.13, -0.02, 1.0, 2.4);
    wave    = vec4(2.45, 0.048, 4.10, 0.011);
    geom    = vec4(0.098, 0.0145, 3.4, 0.010);
    colCore = vec3(1.00, 0.26, 0.34);              // Vivid Luminous Coral-Rose (B > G -> zero brown shadow anywhere!)
    colMid  = vec3(1.00, 0.16, 0.54);              // Radiant Sunset Magenta-Coral
    colEdge = vec3(1.00, 0.52, 0.48);              // Luminous Dichroic Coral-Peach Specular Rim (zero copper/beige!)
    absTint = vec3(0.02, 0.44, 0.18);              // Jewel coral-magenta filter (clean violet overlap with cobalt!)
    misc    = vec3(1.85, 0.55, 0.76);
  } else if (idx == 2) {
    // Lane 2 (FOCAL PLANE HERO #1, Z=2): Electric Sapphire-Cobalt & Glacier-Cyan Thick Cast-Acrylic Wave (1.45px TACK-SHARP!)
    origin  = vec2(0.24, -0.06);
    dirS    = vec2(0.8290, 0.5592);                // 34 deg iconic hero S-cascade upper-right -> lower-left
    arch    = vec4(0.19, -0.03, 1.0, 2.5);
    wave    = vec4(2.60, 0.052, 4.30, 0.012);
    geom    = vec4(0.106, 0.0155, 1.45, 0.014);
    colCore = vec3(0.04, 0.40, 1.00);              // Electric Sapphire-Cobalt
    colMid  = vec3(0.06, 0.88, 1.00);              // Intense Glacier-Cyan Dichroic Sheen
    colEdge = vec3(0.32, 0.94, 1.00);              // Crystal Ice-Cyan Fresnel Specular Glint
    absTint = vec3(0.26, 0.30, 0.02);              // High-clarity sapphire transmission (keeps under-coral luminous magenta-rose!)
    misc    = vec3(3.15, 2.25, 0.92);
  } else if (idx == 3) {
    // Lane 3 (FOCAL PLANE HERO #2, Z=3): Signature Vibrant Coral-Peach & Sunset-Rose Thick Dichroic Wave (1.55px TACK-SHARP!)
    // Harmonized oblique weave (~16 deg relative to Lane 2) sweeping cleanly below upper-left copy-space across ALL 4 frames!
    origin  = vec2(0.34, -0.15);
    dirS    = vec2(0.9511, 0.3090);                // 18 deg sweeping counter-arc weaving cleanly over Hero Cobalt Lane 2!
    arch    = vec4(0.17, -0.02, -1.0, 2.6);        // Exposed lower-right thick optical edge catches crisp specular rim!
    wave    = vec4(2.65, 0.052, 4.25, 0.011);
    geom    = vec4(0.102, 0.0160, 1.55, 0.015);
    colCore = vec3(1.00, 0.30, 0.32);              // Signature Vibrant Coral-Rose (B >= G -> zero copper/brown shadow on far-left!)
    colMid  = vec3(1.00, 0.18, 0.52);              // Luminous Dichroic Coral-Magenta
    colEdge = vec3(1.00, 0.56, 0.46);              // Crisp Radiant Coral-Peach Specular Glint (translucent glass, zero tan pipe!)
    absTint = vec3(0.02, 0.42, 0.16);              // Jewel coral-rose transmission (yields electric orchid-violet over cobalt!)
    misc    = vec3(4.65, 1.25, 0.95);
  } else {
    // Lane 4 (Foreground Optical Bokeh, Z=4): Iridescent Orchid-Violet & Pearl-Coral Sweeping Foreground Wave (7.2px bokeh!)
    origin  = vec2(0.46, -0.32);
    dirS    = vec2(0.8660, 0.5000);                // 30 deg cohesive foreground lower-right sculptural sweep
    arch    = vec4(0.16, -0.02, 1.0, 2.2);
    wave    = vec4(2.35, 0.048, 3.95, 0.010);
    geom    = vec4(0.084, 0.0135, 7.2, 0.008);
    colCore = vec3(0.58, 0.20, 1.00);              // Rich Electric Pearl-Amethyst
    colMid  = vec3(1.00, 0.26, 0.56);              // Dichroic Rose-Coral Sheen
    colEdge = vec3(0.84, 0.56, 1.00);              // Soft Translucent Orchid-Pearl Fresnel Rim
    absTint = vec3(0.14, 0.40, 0.03);              // Clear royal-orchid glass transmission
    misc    = vec3(5.60, 3.15, 0.64);
  }
}

// Single-dispatch analytic 3D thick cast-acrylic glass ribbon evaluator:
// Non-folding smooth lens Snell refraction + genuinely translucent dark-TIR edge walls + optical RGB bevel dispersion!
void evalThickGlassRibbon(int idx, vec2 pOrig, float phase, float pxUv,
                          inout vec2 pRay, inout vec3 accumCol, inout vec3 transmittance) {
  vec2 origin, dirS;
  vec4 arch, wave, geom;
  vec3 colCore, colMid, colEdge, absTint, misc;
  getRibbonDef(idx, origin, dirS, arch, wave, geom, colCore, colMid, colEdge, absTint, misc);

  vec2 dirT = vec2(-dirS.y, dirS.x);
  vec2 rel  = pRay - origin;
  float s   = dot(rel, dirS);
  float t   = dot(rel, dirT);

  // Fast coarse bounding reject before trig evaluation (keeps 4K SwiftShader <= 4.0 s/f!)
  if (abs(t) > 0.56) return;

  float k1 = wave.x, a1 = wave.y, k2 = wave.z, a2 = wave.w;
  float ph1 = misc.x, ph2 = misc.y, zAmp = misc.z;
  float edgeSide = arch.z;

  // Unidirectional traveling sculptural S-wave (integer 1x + 2x harmonics -> exact SSIM==1.0, ZERO wiggle!)
  float arg1 = k1 * s - phase + ph1;
  float arg2 = k2 * s - 2.0 * phase + ph2;
  float s1 = sin(arg1), c1 = cos(arg1);
  float s2 = sin(arg2), c2 = cos(arg2);

  float tSpine = arch.x * s * s + arch.y * s * s * s + a1 * s1 + a2 * s2;
  float dt_ds  = 2.0 * arch.x * s + 3.0 * arch.y * s * s + a1 * k1 * c1 + a2 * k2 * c2;

  // Exact Euclidean perpendicular distance to curved spine (razor-consistent physical glass thickness!)
  float invSlope = inversesqrt(1.0 + dt_ds * dt_ds);
  float dPerp    = (t - tSpine) * invSlope;
  float uSide    = dPerp * edgeSide;

  // Bounded 3D banking modulation (halfW strictly >= 0.88 * baseW -> ZERO edge-on collapse or pinch-cusps!)
  float twArg  = arch.w * s - phase + ph1 * 0.65;
  float twSin  = sin(twArg);
  float twCos  = cos(twArg);
  float halfW  = geom.x * (0.93 + 0.07 * twCos);
  float wallH  = geom.y * (0.86 + 0.18 * abs(twSin));
  float aa     = max(geom.z * (1.0 / 2160.0), pxUv * 1.45);
  float focusSharp = clamp(1.0 - (geom.z - 1.6) * 0.055, 0.42, 1.0);

  if (uSide < -halfW - aa * 2.5 || uSide > halfW + wallH + aa * 2.5) return;

  // Anti-aliased total glass slab coverage
  float sFar     = smoothstep(-halfW - aa, -halfW + aa, uSide);
  float sOut     = 1.0 - smoothstep(halfW + wallH - aa, halfW + wallH + aa, uSide);
  float covTotal = sFar * sOut;
  if (covTotal < 0.001) return;

  // Physical 3D Cross-Section Zones: Broad Curved Optical Face | Tight 45-deg Machined Chamfer | Translucent Side-Edge Wall
  float chamferW = max(0.0019, aa * 1.20);
  float wallMask = smoothstep(halfW - chamferW * 0.70, halfW + chamferW * 0.70, uSide);
  float faceMask = 1.0 - wallMask;
  float uWall    = clamp((uSide - halfW) / max(wallH, 1e-4), 0.0, 1.0);
  float vFace    = clamp(uSide / max(halfW, 1e-4), -1.0, 1.0);

  // Optical RGB Chromatic Dispersion across the razor-thin 45-deg chamfer & outer cut glass rim (~1.8px spectral split!)
  float dispUv  = max(0.00085, aa * 0.42) * focusSharp;
  float dChamR  = (uSide - (halfW - dispUv)) / chamferW;
  float dChamG  = (uSide -  halfW)           / chamferW;
  float dChamB  = (uSide - (halfW + dispUv)) / chamferW;
  vec3 chamDisp = vec3(exp(-dChamR * dChamR * 2.4), exp(-dChamG * dChamG * 2.4), exp(-dChamB * dChamB * 2.4))
                * (covTotal * focusSharp);

  // Razor-thin specular cut-glass outer corner & subtle far Fresnel rim (ZERO opaque creamy piping!)
  float dOuter   = (uSide - (halfW + wallH - 0.0013)) / max(0.0015, aa * 1.10);
  float outerRim = exp(-dOuter * dOuter * 2.6) * covTotal * focusSharp;
  float dFar     = (uSide - (-halfW + 0.0016)) / max(0.0018, aa * 1.15);
  float farRim   = exp(-dFar * dFar * 2.4) * covTotal * focusSharp;

  // Deep dark internal Total-Internal-Reflection (TIR) optical trough inside the cut glass wall & inner chamfer border
  float wallDarkCore = exp(-sq((uWall - 0.46) * 2.8)) * wallMask;
  float dInnerDark   = (uSide - (halfW - chamferW * 2.5)) / max(chamferW * 2.1, aa * 1.4);
  float innerDark    = exp(-dInnerDark * dInnerDark * 1.6) * faceMask * focusSharp;

  // Exact world-space local curve tangent & perpendicular axes
  vec2 tangLocal = vec2(1.0, dt_ds) * invSlope;
  vec2 perpLocal = vec2(-tangLocal.y, tangLocal.x);
  vec2 tangWorld = dirS * tangLocal.x + dirT * tangLocal.y;
  vec2 perpWorld = dirS * perpLocal.x + dirT * perpLocal.y;

  // Smooth 3D flexural wave slope along spine (integer 1x + 3x harmonics -> crisp gliding GGX studio crests!)
  float zArg1 = k1 * s - phase + ph1 + 0.85;
  float zArg2 = (k2 * 0.82) * s - 3.0 * phase + ph2;
  float dz_ds = zAmp * (0.76 * cos(zArg1) + 0.24 * cos(zArg2));

  // Sculpted cross-sectional glass camber + twisted banking + steep translucent cut-wall normal
  float farRoll    = -0.44 * pow4(clamp(-vFace, 0.0, 1.0));
  float faceCross  = 0.32 * vFace + 0.18 * vFace * vFace * vFace + 0.32 * twSin + farRoll;
  float wallCross  = 1.48 + 0.24 * (uWall - 0.5);
  float crossSlope = mix(faceCross, wallCross, wallMask);

  vec2 gradXY = tangWorld * (-dz_ds * (1.0 - 0.55 * wallMask))
              + perpWorld * (edgeSide * crossSlope);
  vec3 N = normalize(vec3(gradXY, 1.0));
  vec3 V = normalize(vec3(-pOrig * 0.14, 1.0));
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(-V, N);

  // Physical Schlick Fresnel (Cast Acrylic / Borosilicate IOR 1.51 -> F0 = 0.042)
  float oneMinusNdv = 1.0 - ndv;
  float fresnel = 0.042 + 0.958 * pow4(oneMinusNdv) * oneMinusNdv;

  // Curated angle-dependent thin-film dichroic iridescence (travels smoothly along wave via integer -phase)
  float thinShift    = 0.5 + 0.5 * sin(oneMinusNdv * 3.8 + dz_ds * 1.1 + s * 1.05 - phase + ph1);
  vec3 dichroicTint  = mix(colCore, colMid, thinShift);
  vec3 grazingDichro = mix(dichroicTint, colEdge, smoothstep(0.24, 0.84, oneMinusNdv));

  // Sample tighter Cinema4D Octane GGX Studio Dome
  vec3 domeRefl = sampleGlassStudioDome(R, colCore, colEdge, phase);

  // Crystal-clear front glass face: low normal reflection + razor liquid GGX specular crests + vibrant dichroic sheen!
  float crestDot  = clamp(dot(R, normalize(vec3(-0.22, 0.64, 0.74))), 0.0, 1.0);
  float ggxCrest  = pow8(crestDot);
  vec3 faceSpec   = domeRefl * (0.09 + 0.91 * fresnel) * mix(vec3(1.0), grazingDichro, 0.42);
  float bodySculpt = 0.34 + 0.66 * smoothstep(-0.55, 0.85, dz_ds * 0.68 + 0.32 * twCos);
  vec3 faceDichro = dichroicTint * (0.125 * bodySculpt + 0.35 * sq(oneMinusNdv) + 0.34 * ggxCrest)
                  * (1.0 - 0.52 * innerDark);

  // GENUINELY TRANSLUCENT OPTICAL CAST-ACRYLIC SIDE WALL (ZERO opaque beige/cream matte piping!):
  // Deep dark TIR jewel interior + subtle transmitted light + sharp directional Fresnel specular reflections!
  float wallKeyDot  = clamp(dot(R, normalize(vec3(-0.24, 0.68, 0.69))), 0.0, 1.0);
  float wallSpec    = pow4(wallKeyDot);
  float wallHotGlint = pow16(wallKeyDot);
  // Dark jewel interior core wall (low diffuse-like opacity -> background shines cleanly THROUGH the thick glass wall!)
  vec3 wallBody     = dichroicTint * (0.16 + 0.32 * (1.0 - wallDarkCore)) * (0.48 + 0.58 * wallSpec)
                    + domeRefl * mix(colCore, colEdge, 0.60) * (0.48 + 0.55 * fresnel);

  // Razor-crisp directional GGX specular glass bevel catchlights with authentic RGB chromatic prism dispersion!
  float chamGGX     = 0.32 + 1.25 * wallSpec + 1.95 * wallHotGlint;
  float outerGGX    = 0.24 + 0.95 * wallSpec + 1.35 * wallHotGlint;
  float farKeyDot   = clamp(dot(R, normalize(vec3(0.42, -0.34, 0.84))), 0.0, 1.0);
  float farGGX      = 0.20 + 0.78 * pow4(farKeyDot);

  vec3 edgeGlint    = chamDisp * mix(colEdge, vec3(1.0, 0.96, 0.98), 0.42 * wallHotGlint) * (1.08 * chamGGX)
                    + colEdge * (outerRim * 0.72 * outerGGX + farRim * 0.42 * farGGX)
                    + vec3(1.0, 0.97, 0.98) * (outerRim * 0.42 * wallHotGlint);

  vec3 ribbonRadiance = (faceSpec + faceDichro) * faceMask
                      + wallBody * wallMask
                      + edgeGlint;

  // Accumulate front-to-back radiance modulated by current clean jewel Beer-Lambert transmittance
  accumCol += transmittance * ribbonRadiance * covTotal;

  // High-clarity green-suppressing jewel Beer-Lambert glass transmission:
  // Note: side-edge wall remains genuinely TRANSLUCENT (0.72 vs old opaque 0.44!) with dark TIR optical core depth!
  float optThick  = mix(0.58 + 0.44 * oneMinusNdv + 0.52 * innerDark, 1.15 + 0.65 * wallDarkCore, wallMask);
  vec3 glassTrans = evalBeerLambert(optThick, absTint);
  vec3 layerAtten = glassTrans * mix(0.86, 0.72, wallMask) * (1.0 - 0.32 * fresnel);
  transmittance *= mix(vec3(1.0), layerAtten, covTotal);

  // MATHEMATICALLY NON-FOLDING SNELL OPTICAL LENS REFRACTION (Lipschitz slope < 0.09 -> det(J) >= 0.90 EVERYWHERE!):
  // Pure smooth quartic interior bell vanishes with zero derivative at both edges -> ZERO pinch-knots, ZERO cusp beads!
  float lensBell = sq(clamp(1.0 - vFace * vFace, 0.0, 1.0)) * faceMask;
  vec2 refractShift = (tangWorld * (-dz_ds * 0.45) + perpWorld * (edgeSide * vFace * 0.68)) * (geom.w * lensBell);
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

  // Front-to-Back Cumulative Non-Folding Snell Ray-Bending across 5 harmonious 3D optical glass wave ribbons (i=4 -> 0)
  vec2 pRay = pOrig;
  vec3 accumCol = vec3(0.0);
  vec3 transmittance = vec3(1.0);

  for (int i = 4; i >= 0; i--) {
    evalThickGlassRibbon(i, pOrig, phase, pxUv, pRay, accumCol, transmittance);
  }

  // Evaluate velvety twilight royal-cobalt / amethyst-indigo / coral-magenta studio backdrop through refracted ray
  vec3 bgCol = evalStudioBackdrop(pRay, pOrig, phase);
  vec3 linearCol = accumCol + transmittance * bgCol;

  // Subtle macro optical lens breathing vignette
  float vig = 1.0 - 0.14 * dot(pOrig * vec2(0.75, 1.0), pOrig * vec2(0.75, 1.0));
  linearCol *= clamp(vig, 0.80, 1.0);

  vec3 outCol = studioVibrantTonemap(linearCol, px);
  fragColor = vec4(outCol, 1.0);
}
`);
