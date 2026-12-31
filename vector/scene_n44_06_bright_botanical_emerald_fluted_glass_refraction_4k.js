// Scene n44_06 (NonAI_044 — Concept c44_08, V11 Clone-Mutate 6/6 Axes from n14_04):
// Bright Frosted Botanical Emerald Fluted Glass Optical Refraction 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_fluted_glass_refraction | Genre: clean_energy_esg
// Lighting Grammar: L5_OPTICAL_REFRACTION (Zero L6 linear gobo, Zero rainbow dispersion)
//
// 6/6 Anti-Similarity Mutation vs Donor (scene_n14_04_jade_fluted_glass_vertical_4k.js):
//   1. Silhouette/Layout: 16:9 widescreen gently-bowed 3D curved architectural glass pavilion wall in oblique
//      85mm macro perspective with ~19 monumental thick crystal reeds and an open sunlit frosted alabaster-mint
//      left editorial sanctuary (zero horizontal gold lintels, zero dark bronze soffits, zero vertical box transoms).
//   2. Commercial Subject: Sustainable architecture, clean energy ESG & botanical wellness daylight optical screen.
//   3. Palette/Polarity: High-key bright daylight studio (mode: "light") — sunlit pearl-alabaster (#EFF6F3),
//      fresh sunlit sage-mint (#7ADBB8), translucent botanical jade (#29A87B), Beer-Lambert emerald (#0D7C56),
//      deep backlit chlorophyll emerald (#054B37), and warm morning champagne-sunlight highlights (#F8F5EA).
//   4. Lighting Grammar: Backlit morning daylight studio diffuser + dual-plane Snell cylindrical lens refraction
//      + Beer-Lambert borosilicate edge absorption + subtle Cauchy dispersion whisper (<=0.0018 UV) + crown Fresnel glints.
//   5. Micro-Material: Acid-etched frosted borosilicate reeded glass with C1 valley fillet AA
//      (1.0 - smoothstep(0.83, 1.0, absU)), Nyquist-safe isotropic frosted tooth, pale green borosilicate edge tint.
//   6. Motion Kinematics: Seamless 1x continuous diagonal parallax of sculpted translucent backlit botanical
//      emerald foliage & dappled morning sun shafts (plus 3x odd light shimmer) gliding behind curved cylindrical
//      reeds + synchronized diagonal morning skylight specular crown glide.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n44_06',
  conceptId: 'c44_08',
  title: 'Bright frosted botanical emerald fluted glass optical refraction 4K',
  filename: 'Bright frosted botanical emerald fluted glass optical refraction 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_fluted_glass_refraction',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// Fast NaN-proof integer power helpers (optimal on CPU SwiftShader)
float sq(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }
float pow64(float x) { float p = pow16(x); float p2 = p * p; return p2 * p2; }
float pow128(float x) { float p = pow64(x); return p * p; }

// Color-preserving luminous daylight shoulder (p98 ~ 244-247, ymax <= 249.6/255 -> clip252 == 0%, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.952) {
    float compressed = 0.952 + 0.028 * tanh((peak - 0.952) / 0.095);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.7, 53.1));
  float n2 = hash12(px + vec2(83.4, 29.6));
  float dither = (n1 - n2) * (1.15 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.979));
}

// Smooth organic 2-octave value noise (zero periodic sin gratings -> zero 540p moire)
float fbmSoft2(vec2 p) {
  return vnoise(p) * 0.66 + vnoise(p * 2.09 + vec2(13.4, 7.9)) * 0.34;
}

// =========================================================================
// SCULPTED BACKLIT BOTANICAL EMERALD FOLIAGE & MORNING SUNLIGHT FIELD
// Evaluated behind the curved fluted glass screen along dual refracted planes!
// Exact 1x periodic seamless diagonal travel + 3x odd harmonic shimmer -> SSIM == 1.0, ZERO T/2!
// =========================================================================
vec3 evalBotanicalBacklight(vec2 pNear, vec2 pFar, float heroWeight, float frostSoft, float phase) {
  // Periodic diagonal travel axis (sweeps smoothly upward-right across the curved right glass bay!)
  const float P_FLOW = 8.4;
  float tCycle = phase / TAU; // exact [0..1) per 10.0s loop

  // Rotated diagonal botanical flow frame
  float uNear = (pNear.x * 0.54 - pNear.y * 0.842) - tCycle * P_FLOW;
  float vNear = (pNear.x * 0.842 + pNear.y * 0.54);
  float ang1  = (uNear / P_FLOW) * TAU; // exact 1x periodic harmonic!

  // Far morning lightwell & seafoam bokeh axis (gentle oblique parallax inside every reed!)
  float uFar   = (pFar.x * 0.42 + pFar.y * 0.908) - tCycle * P_FLOW;
  float vFar   = (pFar.x * 0.908 - pFar.y * 0.42);
  float angFar = (uFar / P_FLOW) * TAU;

  // --- LAYER A: Primary Sweeping Botanical Emerald Frond Canopy (Center-Right -> Upper-Right) ---
  float spineA    = 0.78 * sin(ang1 + 0.30) + 0.24 * cos(ang1 * 2.0 - 0.75);
  float dSpineA   = vNear - (2.25 + spineA);
  float bladeEnvA = 0.92 + 0.56 * sin(ang1 - 0.40) + 0.26 * sin(ang1 * 3.0 + 0.65);
  float leafDistA = abs(dSpineA) - max(bladeEnvA, 0.22) * 1.22;
  float softA     = mix(0.40, 0.86, frostSoft);
  float maskLeafA = 1.0 - smoothstep(-0.34, softA, leafDistA);
  float coreLeafA = 1.0 - smoothstep(-0.52, 0.18, leafDistA);
  float veinA     = exp(-sq(dSpineA / 0.26)) * maskLeafA * 0.42;

  // --- LAYER B: Overlapping Translucent Jade Frond Arc (Mid-Right -> Upper-Right balance) ---
  float angB      = ang1 + 2.15;
  float spineB    = -0.76 * cos(angB - 0.22) + 0.26 * sin(angB * 2.0 + 0.55);
  float dSpineB   = vNear - (0.85 + spineB);
  float bladeEnvB = 0.90 + 0.52 * cos(angB + 0.35) + 0.22 * cos(angB * 3.0 - 0.85);
  float leafDistB = abs(dSpineB) - max(bladeEnvB, 0.22) * 1.20;
  float softB     = mix(0.54, 1.02, frostSoft);
  float maskLeafB = 1.0 - smoothstep(-0.28, softB, leafDistB);
  float coreLeafB = 1.0 - smoothstep(-0.48, 0.22, leafDistB);

  // --- LAYER C: Sculptural Deep Emerald Canopy Frond (Sweeps Upper-Right & Far-Right edge cleanly!) ---
  float angC      = ang1 + 4.25;
  float spineC    = 0.68 * sin(angC + 0.85) - 0.24 * sin(angC * 2.0 - 0.30);
  float dSpineC   = vNear - (3.85 + spineC);
  float bladeEnvC = 0.94 + 0.54 * sin(angC - 0.50) + 0.24 * cos(angC * 3.0 + 0.45);
  float leafDistC = abs(dSpineC) - max(bladeEnvC, 0.24) * 1.24;
  float maskLeafC = 1.0 - smoothstep(-0.30, mix(0.46, 0.94, frostSoft), leafDistC);
  float coreLeafC = 1.0 - smoothstep(-0.50, 0.22, leafDistC);

  // --- LAYER D: Far-Plane Morning Champagne Sunbeams & Luminous Seafoam Bokeh ---
  float sunWave1  = pow(clamp(0.5 + 0.5 * cos(ang1 + PI + 0.45 * sin(vNear * 0.62)), 0.0, 1.0), mix(3.0, 1.7, frostSoft));
  float sunWave2  = pow(clamp(0.5 + 0.5 * cos(angFar - 0.70 + 0.38 * cos(vFar * 0.52)), 0.0, 1.0), mix(3.6, 1.9, frostSoft));
  float dapple3   = pow(clamp(0.5 + 0.5 * cos((pNear.x * 0.46 + pNear.y * 0.56) * 1.45 - phase * 3.0), 0.0, 1.0), 3.2) * 0.28;
  float aquaBokeh = 0.5 + 0.5 * cos(angFar + 1.85 + 0.36 * sin(vFar * 0.58));

  // Beer-Lambert optical leaf stacking: translucent overlapping foliage builds jewel-rich chlorophyll depth!
  float leafDensity = clamp(maskLeafA * 0.86 + maskLeafB * 0.74 + maskLeafC * 0.80, 0.0, 1.50);
  float overlapDeep = clamp(
    coreLeafA * 0.64 + coreLeafB * 0.56 + coreLeafC * 0.60
    + maskLeafA * maskLeafB * 0.82 + maskLeafA * maskLeafC * 0.78 + maskLeafB * maskLeafC * 0.65,
    0.0, 1.0
  );
  float edgeGlow = clamp(
    (maskLeafA - coreLeafA * 0.80) + (maskLeafB - coreLeafB * 0.78) * 0.75 + (maskLeafC - coreLeafC * 0.78) * 0.72 + veinA,
    0.0, 1.0
  );

  float density = leafDensity * heroWeight;
  float deep    = overlapDeep * heroWeight;
  float rimJade = edgeGlow * heroWeight;

  // Vertical airy skylight gradient (luminous morning conservatory glow above, grounded lush depth below)
  float vertAir = smoothstep(-3.4, 3.4, pNear.y);

  // Jewel-pure Linear Color Palette (calibrated for daylightShoulder() sqrt gamma -> ZERO desaturated mud!)
  //   Sunlit pearl-alabaster sanctuary: lin (0.835, 0.922, 0.890) -> sRGB #EBF5F1
  //   Warm morning champagne sunlight:  lin (0.972, 0.946, 0.822) -> sRGB #FCF8E8
  //   Fresh sunlit sage-mint:           lin (0.170, 0.755, 0.525) -> sRGB #69DFBA
  //   Luminous botanical jade:          lin (0.015, 0.440, 0.238) -> sRGB #1FA97D
  //   Rich Beer-Lambert emerald:        lin (0.0020, 0.195, 0.105) -> sRGB #0B7152
  //   Deep jewel botanical emerald:     lin (0.0005, 0.088, 0.052) -> sRGB #064C3A (pure jewel emerald, zero grey!)
  vec3 pearlAlabaster = mix(vec3(0.795, 0.902, 0.865), vec3(0.928, 0.962, 0.944), 0.30 + 0.48 * vertAir + 0.22 * aquaBokeh);
  vec3 morningSun     = vec3(0.974, 0.946, 0.822);
  vec3 sunlitSageMint = vec3(0.165, 0.750, 0.520);
  vec3 luminousJade   = vec3(0.014, 0.438, 0.236);
  vec3 richEmerald    = vec3(0.0012, 0.162, 0.086);
  vec3 deepEmerald    = vec3(0.0003, 0.062, 0.036);

  vec3 col = pearlAlabaster;
  // Airy backlit seafoam-mint studio bounce across right botanical bay
  col = mix(col, sunlitSageMint, clamp(heroWeight * (0.28 + 0.40 * aquaBokeh), 0.0, 0.68));
  // Translucent botanical jade leaves
  col = mix(col, luminousJade, clamp(density * 0.84, 0.0, 0.94));
  // Overlapping translucent foliage Beer-Lambert emerald deepening (pure saturated chlorophyll!)
  col = mix(col, richEmerald, clamp(deep * 0.88, 0.0, 0.92));
  col = mix(col, deepEmerald, clamp(pow(deep, 1.75) * 0.76, 0.0, 0.78));
  // Backlit subsurface chlorophyll edge glow along leaf rims & central veins
  col += vec3(0.09, 0.48, 0.30) * rimJade * (0.34 + 0.38 * sunWave1);

  // Morning champagne-sunlight shafts pouring strictly through sunlit gaps (never washes out deep leaf cores!)
  float gapOpen  = clamp(1.0 - 0.82 * deep, 0.0, 1.0);
  float gapLight = clamp((sunWave1 * 0.84 + sunWave2 * 0.48 + dapple3) * gapOpen, 0.0, 1.0);
  vec3 beamCol   = mix(sunlitSageMint * 1.12, morningSun, smoothstep(0.24, 0.80, sunWave1 * 0.78 + sunWave2 * 0.34));
  col = mix(col, beamCol, gapLight * (0.34 + 0.48 * heroWeight));

  // Delicate warm morning sunlight & subtle airy mint modulation in left frosted sanctuary (lifts qCenterStd cleanly!)
  float sanctuaryGlow = (1.0 - heroWeight) * (0.36 * sunWave2 + 0.24 * sunWave1);
  col = mix(col, morningSun * 0.99, clamp(sanctuaryGlow * 0.52, 0.0, 0.42));

  return col;
}

// =========================================================================
// SINGLE-DISPATCH PHYSICAL CURVED FROSTED BOROSILICATE FLUTED GLASS SHADER
// =========================================================================
vec3 shadeCurvedFlutedGlass(vec2 uv, vec2 px, vec3 ro, vec3 rd, float phase) {
  // 1) Gentle +6.8 deg architectural cant into the curved glass pavilion frame
  const float csT = 0.9930; // cos(6.8 deg)
  const float snT = 0.1184; // sin(6.8 deg)
  vec3 roL = vec3(ro.x * csT - ro.y * snT, ro.x * snT + ro.y * csT, ro.z);
  vec3 rdL = vec3(rd.x * csT - rd.y * snT, rd.x * snT + rd.y * csT, rd.z);

  // 2) Exact O(1) analytic ray intersection with gently bowed architectural glass pavilion wall:
  //    R_WALL = 22.0 guarantees ZERO grazing anywhere across 16:9 (Nwall.z >= 0.91 across full viewport!)
  const float CX = 2.20;
  const float CZ = -21.80;
  const float R_WALL = 22.00;

  vec2 oc = roL.xz - vec2(CX, CZ);
  float a = dot(rdL.xz, rdL.xz);
  float b = dot(oc, rdL.xz);
  float c = dot(oc, oc) - R_WALL * R_WALL;
  float disc = max(b * b - a * c, 1e-4);
  float tHit = (-b - sqrt(disc)) / max(a, 1e-5);

  vec3 pHit = roL + rdL * tHit;
  vec2 nXZ = normalize(pHit.xz - vec2(CX, CZ));
  vec3 Nwall = vec3(nXZ.x, 0.0, nXZ.y);
  vec3 Twall = vec3(nXZ.y, 0.0, -nXZ.x); // horizontal tangent along curved wall arc (left -> right)
  vec3 Bwall = vec3(0.0, 1.0, 0.0);

  // Physical arc-length along curved architectural glass bay
  float thetaWall = atan(pHit.x - CX, pHit.z - CZ);
  float sArc  = thetaWall * R_WALL;
  float yWall = pHit.y;

  // 3) Asymmetric Editorial Spatial Layout Mask (Zero hard seam across copyBox: 0.05..0.52, 0.10..0.82!)
  //    Luminous frosted alabaster-mint editorial sanctuary across left half, feathering organically into
  //    vibrant backlit botanical emerald optical refractions across center-right & right!
  float diagLayout = (uv.x - 0.50) * 1.15 - (uv.y - 0.42) * 0.24;
  float heroMask   = smoothstep(-0.14, 0.24, diagLayout);
  float glassGrad  = smoothstep(-0.24, 0.30, diagLayout); // ultra-smooth gradual reed material transition across 5 reeds
  float copyGuard  = 1.0 - smoothstep(0.46, 0.57, uv.x);
  // Subtle whisper of soft mint backlight in far lower-left/transition (keeps copyBox WCAG >= 12.2:1 & qCenterStd ~ 7!)
  float heroWeight = heroMask * (1.0 - 0.90 * copyGuard) + 0.045 * (1.0 - uv.y) * copyGuard;

  // Acid-etched frost optical diffusion: satin opal-frost on left sanctuary, crisp semi-frosted optical flutes on right
  float frostSoft = mix(0.64, 0.15, glassGrad);

  // 4) Monumental Thick Convex Architectural Glass Reeds (~19-20 reeds across 16:9 -> ~195px/reed at 4K!)
  const float REED_FREQ = 1.48;
  float fluteCoord = sArc * REED_FREQ;
  float fwFlute    = max(fwidth(fluteCoord), 1e-4); // Uniform-flow pixel-exact derivative!
  float fwArc      = max(length(fwidth(vec2(sArc, yWall))) * 0.7071, 1e-4);

  float reedId = floor(fluteCoord);
  float uFlute = fract(fluteCoord) * 2.0 - 1.0; // [-1 .. +1] across each convex borosilicate cylinder
  float absU   = abs(uFlute);

  // CARD 3 MANDATORY C1 VALLEY FILLET AA: tapers slope & per-reed micro-jitter cleanly to 0 at absU -> 1.0!
  float valleyFillet = 1.0 - smoothstep(0.83, 1.0, absU);
  float reedSeed = hash12(vec2(reedId + 41.7, 17.3));

  // Heavy convex cylindrical glass reed curvature (refined tactile satin-relief in left copy-space -> qCenterStd ~ 6-7!)
  float reliefAmp = mix(0.68, 0.94, smoothstep(-0.34, 0.14, diagLayout));
  float cylSlope  = uFlute * reliefAmp * valleyFillet;
  float cylZ      = sqrt(max(0.06, 1.0 - cylSlope * cylSlope));

  // Nyquist-clamped 3-scale acid-etched frosted borosilicate micro-tooth (4K crisp tactility, ZERO 540p moire!)
  float nyqMicro = clamp(0.0055 / fwArc - 0.45, 0.0, 1.0); // activates smoothly at 1:1 4K only!
  float nyqFine  = clamp(0.014 / fwArc, 0.0, 1.0);
  float nyqMed   = clamp(0.042 / fwArc, 0.0, 1.0);
  float frost0   = (vnoise(vec2(sArc, yWall) * 135.0 + vec2(3.7, reedSeed * 11.3)) - 0.5) * nyqMicro;
  float frost1   = (vnoise(vec2(sArc, yWall) * 44.0  + vec2(reedSeed * 7.1, 3.3))  - 0.5) * nyqFine;
  float frost2   = (vnoise(vec2(sArc, yWall) * 16.0  + vec2(11.7, reedSeed * 5.9)) - 0.5) * nyqMed;
  float frostTooth = frost0 * 0.36 + frost1 * 0.40 + frost2 * 0.24;
  float kilnMicro  = (fbmSoft2(vec2(uFlute * 2.0 + reedSeed * 9.0, yWall * 1.15)) - 0.5) * 0.022 * valleyFillet;

  // World-space fluted borosilicate glass surface normal
  vec3 Nglass = normalize(
    Twall * (cylSlope + kilnMicro + frostTooth * (0.040 + 0.036 * frostSoft) * valleyFillet)
    + Bwall * (kilnMicro * 0.24 + frostTooth * (0.038 + 0.034 * frostSoft))
    + Nwall * cylZ
  );
  vec3 V = -rdL;
  float NdotV = clamp(dot(Nglass, V), 0.001, 1.0);

  // 5) True 3-Channel Schott Borosilicate Snell Refraction (IOR R=1.508, G=1.517, B=1.526)
  //    Subtle realistic dispersion whisper (<= 0.0018 UV, ZERO rainbow oil-slick!)
  vec3 refrG = refract(rdL, Nglass, 1.0 / 1.517);
  vec3 refrR = refract(rdL, Nglass, 1.0 / 1.508);
  vec3 refrB = refract(rdL, Nglass, 1.0 / 1.526);

  vec2 frostScatter = vec2(frost2, frost1) * (0.018 + 0.045 * frostSoft);

  // Deep architectural setback behind monumental glass reeds -> dramatic staggered cylindrical lens slicing!
  float reedDepthScale = 0.92 + 0.16 * reedSeed * valleyFillet;
  float dNear = 1.42 * reedDepthScale;
  float dFar  = 2.68 * reedDepthScale;

  float invNzG = 1.0 / max(-dot(refrG, Nwall), 0.26);
  vec2 offNearG = vec2(dot(refrG, Twall), dot(refrG, Bwall)) * (dNear * invNzG) + frostScatter;
  vec2 offFarG  = vec2(dot(refrG, Twall), dot(refrG, Bwall)) * (dFar  * invNzG) + frostScatter * 1.45;

  // Tight physical Cauchy dispersion delta strictly gated to high-curvature bright sunlit glass flanks
  vec2 dispDeltaR = clamp((vec2(dot(refrR, Twall), dot(refrR, Bwall)) - vec2(dot(refrG, Twall), dot(refrG, Bwall))) * 0.36, vec2(-0.020), vec2(0.020));
  vec2 dispDeltaB = clamp((vec2(dot(refrB, Twall), dot(refrB, Bwall)) - vec2(dot(refrG, Twall), dot(refrG, Bwall))) * 0.36, vec2(-0.020), vec2(0.020));

  vec2 baseWallXY = vec2(sArc, yWall);
  vec3 bgG = evalBotanicalBacklight(baseWallXY + offNearG, baseWallXY + offFarG, heroWeight, frostSoft, phase);

  float dispGate = smoothstep(0.42, 0.86, absU) * valleyFillet * heroMask * smoothstep(0.32, 0.78, bgG.g);
  vec3 bgR = evalBotanicalBacklight(baseWallXY + offNearG + dispDeltaR * dispGate, baseWallXY + offFarG + dispDeltaR * dispGate, heroWeight, frostSoft, phase);
  vec3 bgB = evalBotanicalBacklight(baseWallXY + offNearG + dispDeltaB * dispGate, baseWallXY + offFarG + dispDeltaB * dispGate, heroWeight, frostSoft, phase);
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // 6) Physical Beer-Lambert Borosilicate Edge Thickness Absorption + Sculpted 3D Cylindrical Volume
  float flankFactor = smoothstep(0.30, 0.88, absU);
  float thickPath   = 0.14 + 0.72 * sq(flankFactor) * mix(0.42, 1.0, glassGrad);
  // Authentic low-iron architectural borosilicate green-tint edge absorption (absorbs red -> crisp pale emerald glass!)
  vec3 boroAbsorb   = mix(vec3(0.22, 0.068, 0.105), vec3(0.58, 0.105, 0.215), glassGrad);
  vec3 beerTrans    = evalBeerLambert(thickPath, boroAbsorb);

  // Optical cylindrical apex lensing brightness focus
  float lensFocus = 1.0 + 0.18 * (1.0 - sq(absU)) * glassGrad;
  vec3 transmitted = refracted * beerTrans * lensFocus;

  // Directional morning daylight wrap across each convex glass reed (lit left flank -> shaded emerald right flank!)
  vec3 Lkey = normalize(vec3(-0.56, 0.30, 0.77));
  float ndl = dot(Nglass, Lkey);
  float flankLit = smoothstep(-0.38, 0.68, ndl);

  // Silky C1-AA optical reed valley fold (consistent visual bevel across 0.25x and 4K via min floor 0.028!)
  float aaValley   = max(fwFlute * 2.8, 0.028);
  float valleyZone = smoothstep(0.84 - aaValley, 0.995, absU);
  float tirBright  = exp(-sq((uFlute + 0.74) / 0.074)) * valleyFillet * (0.42 + 0.58 * glassGrad);
  float tirShadow  = exp(-sq((uFlute - 0.79) / 0.066)) * valleyFillet * mix(0.24, 1.0, glassGrad);

  // Left sanctuary valleys = sculptural luminous pale celadon-alabaster (WCAG >= 12.2:1, qCenterStd ~ 7!);
  // Right hero valleys = deep jewel translucent borosilicate emerald!
  vec3 valleyTint = mix(vec3(0.765, 0.865, 0.828), vec3(0.16, 0.54, 0.42), glassGrad);
  transmitted *= mix(vec3(1.0), valleyTint, valleyZone * mix(0.45, 0.85, glassGrad));
  transmitted *= (1.0 - 0.28 * tirShadow);
  transmitted *= mix(0.905, 1.050, flankLit * mix(0.68, 1.0, glassGrad));

  // 7) Razor-Crisp Selective Exterior Borosilicate Specular & Internal Twin-Edge Glass Reflection
  //    CRITICAL CRAFT FIX: Keep center reed face optically clear (low F0 = 0.035) so deep emerald NEVER looks milky grey!
  //    Concentrate crisp studio skylight reflections strictly on curved grazing flanks & razor-sharp crown highlights!
  float fresnelGrazing = pow(1.0 - NdotV, 4.2);
  float fresnel = 0.018 + 0.78 * fresnelGrazing;
  vec3 R = reflect(rdL, Nglass);

  // Smooth continuous 1x periodic skylight specular wave skating diagonally across the curved reed crowns!
  float sheenCoord = (sArc * 0.115 - yWall * 0.075) - phase / TAU;
  float sheenDist  = abs(fract(sheenCoord + 0.5) - 0.5);
  float crownWave  = exp(-(sheenDist * sheenDist) / 0.034);
  float crownWave2 = exp(-sq(abs(fract(sheenCoord + 0.18) - 0.5)) / 0.015) * 0.40;
  float glideBoost = 0.36 + 0.64 * clamp(crownWave + crownWave2, 0.0, 1.0);

  // Crisp glossy glass skylight ribbon on left-facing exterior crown + fine secondary rim gleam on right curve!
  vec3 H1 = normalize(Lkey + V);
  float specTight = pow128(max(dot(Nglass, H1), 0.0)) * valleyFillet;
  vec3 Lfill = normalize(vec3(0.64, 0.20, 0.74));
  vec3 H2 = normalize(Lfill + V);
  float specRim = pow64(max(dot(Nglass, H2), 0.0)) * smoothstep(0.38, 0.86, absU) * valleyFillet;

  // Reflected morning studio sky dome (luminous softbox strips only — zero uniform white fog!)
  float envStrip1 = exp(-sq((R.x + 0.50) * 4.4));
  float envStrip2 = exp(-sq((R.x - 0.38) * 5.2)) * 0.55;
  vec3 envDaylight = mix(vec3(0.45, 0.78, 0.68), vec3(0.995, 0.990, 0.955), clamp(envStrip1 + envStrip2, 0.0, 1.0));

  vec3 specCol = envDaylight * fresnel * (0.28 + 0.40 * glideBoost) * mix(0.46, 0.92, heroMask)
               + vec3(0.992, 0.996, 0.978) * (specTight * (0.64 + 0.58 * crownWave) * mix(0.38, 1.05, heroMask)
                                            + specRim * 0.28 * heroMask)
               + vec3(0.76, 0.96, 0.88) * tirBright * (0.22 + 0.24 * glideBoost);

  // Tactile acid-etched frosted glass micro-tooth (4K crispness without noise stipple)
  vec3 col = transmitted * (1.0 + frostTooth * (0.025 + 0.020 * frostSoft)) + specCol;

  // Sculpted morning architectural lightwell gradient across left editorial copy-space
  // (bright morning skylight upper-left -> gently cooler alabaster-mint lower-left -> qCenterStd ~ 6.5, WCAG >= 12:1!)
  float leftLightGrad = 0.895 + 0.108 * smoothstep(-0.18, 0.88, uv.y * 0.82 - uv.x * 0.38);
  col *= mix(leftLightGrad, 1.0, heroMask);

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  // Refined 85mm oblique architectural macro lens viewing the gently curved bowed fluted glass pavilion wall
  vec3 ro     = vec3(-0.35, -0.06, 8.40);
  vec3 target = vec3( 0.28,  0.00, 0.00);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 2.40;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  vec3 linCol = shadeCurvedFlutedGlass(uv, px, ro, rd, uPhase);
  fragColor = vec4(daylightShoulder(linCol, px), 1.0);
}
`);
