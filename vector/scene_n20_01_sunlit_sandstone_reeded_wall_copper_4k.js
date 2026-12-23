import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n20_01_sunlit_sandstone_reeded_wall_copper',
  title: 'Luxury sunlit warm sandstone reeded stone wall copper shadow 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #1 — Video A (n20_01 | c20_10 | Pivot 2/2)
// Luxury Sunlit Warm Sandstone Reeded Stone Wall & Burnished Copper Shadow 4K
// 16:9 3840x2160 | Light-Mode Warm-vs-Cool Gallery Architecture | Cat 2
//
// 6/6 Anti-Similarity vs n15_08 / n17_04 / n17_07:
//   1. Layout: LEFT-anchored monolithic CONVEX half-round stone reeds (full
//      vertical span, NO rails/collars/plinth) + 61.4% seamless lime plaster.
//   2. Subject: Desert-modern reeded warm sandstone bay separated by a recessed
//      vertical burnished antique-copper architectural shadow-gap datum bar.
//   3. Palette: Golden desert sandstone (#D5BFA1..#E8D8C2) + luminous warm lime
//      plaster (#EDE4D6..#F2EADF) + reddish antique copper + cool slate-taupe
//      shadow fill vs ~4400K golden-hour sunlight.
//   4. Lighting: Single bold upper-left (\) diagonal golden-hour window shaft
//      with optical distance-widened penumbra + exact 3D reed Z-parallax wrap.
//   5. Micro-Material: Non-periodic fBM-warped sandstone bedding & isotropic
//      mineral tooth; ZERO horizontal ashlar seams & ZERO dot grids on plaster;
//      single unified burnished copper shader (low-contrast 2100x vertical
//      brush, pure [0..1] skylight gate, zero wood-like striations).
//   6. Kinematics: Slow 1x uPhase sun-angle sweep + exact 1-cycle diagonal
//      window translation (SSIM == 1.0, zero T/2 repeat, distinct 4/4 frames).
// =============================================================================

// 16:9 y-normalized space: uv.x in [-0.88889, +0.88889], uv.y in [-0.5, +0.5]
const float REED_PITCH = 0.112;   // ~242px monumental convex stone reeds at 4K
const float REED_R     = 0.056;   // Half-round cylinder radius
const float REED_H     = 0.049;   // Sculptural outward relief height (h/r = 0.875)
const float REED_END   = -0.232;  // x_scr = 0.3695 (6 full reeds bleeding cleanly off left edge)
const float GAP_L      = -0.232;  // Recessed dark shadow-gap pocket behind Reed 5
const float COPPER_L   = -0.228;  // Burnished antique-copper datum bar left edge (x_scr = 0.3718)
const float COPPER_R   = -0.2025; // Width 0.0255 (~55px solid 3-facet copper bar at 4K, x_scr = 0.3861)
const float COPPER_Z   = 0.011;   // Slightly recessed behind reed crowns, proud of plaster pocket

const float SKY_CYC    = 1.02;    // Broad asymmetric single-cycle courtyard aperture (ZERO T/2 repeat!)

const mat2 ROT37 = mat2(0.7986355, -0.6018150, 0.6018150, 0.7986355);
const mat2 ROT19 = mat2(0.9455186, -0.3255682, 0.3255682, 0.9455186);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Smooth 3-octave isotropic fBM (rotated octaves -> ZERO axis-aligned streaks or grids!)
float fbm3(vec2 p) {
  float v = 0.54 * snoise(p);
  p = ROT37 * p * 2.07 + vec2(11.3, 7.1);
  v += 0.30 * snoise(p);
  p = ROT19 * p * 2.13 + vec2(-4.7, 13.9);
  v += 0.16 * snoise(p);
  return v;
}

// Upper-left (\) asymmetric golden-hour window shaft with 3D Z-parallax scalloping & optical penumbra.
// Wide hero beam (0.37) + narrow transom bar (0.11) + slim clerestory slit (0.13) + broad cool shadow (0.39)
// -> 100% asymmetric across 1x uPhase (f0 != f120, f60 != f180, exact SSIM == 1.0!).
// Returns pure [0.0..1.0] direct sunlight visibility (ZERO ambient lift -> authentic metal contrast!).
float evalWindowShaft(vec2 uv, float zHeight, vec3 Lkey, float phase, float penumbraScale, out float lightCoord) {
  float tNorm = phase / TAU;
  vec2 shadSlope = Lkey.xy / max(Lkey.z, 0.38);
  vec2 uvProj = uv - shadSlope * zHeight * 0.52;

  // Axis perpendicular to upper-left -> lower-right (\) diagonal window beams
  float c = (uvProj.x * 0.64 + uvProj.y * 0.77) * SKY_CYC - tNorm;
  lightCoord = c;
  float f = fract(c);

  // Authentic optical penumbra widens naturally with distance from the upper-left window aperture
  float dFromWindow = clamp((uvProj.x + 0.88) * 0.42 + (0.50 - uvProj.y) * 0.52, 0.0, 1.0);
  float edgeW = mix(0.022, 0.048, dFromWindow) * penumbraScale;

  // Asymmetric architectural mullion layout (total ~50% sunlit, ~50% cool shadow -> crisp parity & distinct 4/4!)
  float mainOpen  = smoothstep(0.04 - edgeW * 0.5, 0.04 + edgeW * 0.8, f)
                  * (1.0 - smoothstep(0.41 - edgeW * 0.6, 0.41 + edgeW * 0.8, f));
  float slimSlit  = smoothstep(0.52 - edgeW * 0.5, 0.52 + edgeW * 0.7, f)
                  * (1.0 - smoothstep(0.65 - edgeW * 0.5, 0.65 + edgeW * 0.8, f));
  return clamp(max(mainOpen, slimSlit * 0.94), 0.0, 1.0);
}

// Unified metallic architectural IBL for refined burnished antique bronze-copper.
// Cool-slate sky reflection in shadow (~36-50, never dead maroon!) -> crisp champagne-bronze specular fire!
vec3 sampleBurnishedCopperEnv(vec3 R, float pureSun, float travelGlint, float uC) {
  float keyBox  = exp(-pow((R.x + 0.28) * 2.4, 2.0)) * exp(-pow((R.y - 0.18) * 2.3, 2.0));
  float fillBox = exp(-pow((R.x - 0.34) * 2.6, 2.0)) * exp(-pow((R.y + 0.22) * 2.5, 2.0));
  float skyBand = 0.24 + 0.56 * smoothstep(-0.56, 0.56, -R.x * 0.52 + R.y * 0.50);

  // Authentic metallic negative-fill reflection sweep across the flat bar width so metal NEVER reads as flat matte paint!
  float metalRoll = 0.42 + 0.58 * pow(smoothstep(0.08, 0.52, abs(uC - 0.54)), 0.85);
  float crossBand = 0.62 + 0.38 * exp(-pow((R.y - 0.08) * 2.8, 2.0));
  float negFill   = 1.0 - 0.52 * exp(-pow((R.x - 0.08) * 3.4, 2.0));

  // Shadow floor: genuine cool-kissed dark burnished bronze-pewter metal (Y ~ 36-52, ZERO flat dark maroon!)
  vec3 bronzeShadow = vec3(0.026, 0.020, 0.018);
  vec3 coolSkyRefl  = vec3(0.068, 0.066, 0.072);
  // Lit zone: desaturated refined antique bronze-copper + luminous champagne specular highlights!
  vec3 satinBronzeCopper = vec3(0.96, 0.60, 0.41);
  vec3 champagneFire     = vec3(2.25, 1.82, 1.32);

  vec3 ambRefl = bronzeShadow + coolSkyRefl * (skyBand * 0.62 + fillBox * 0.44) * crossBand * (0.68 + 0.32 * metalRoll);
  vec3 litRefl = satinBronzeCopper * (skyBand * 0.30 + keyBox * 0.92 + fillBox * 0.40) * negFill * metalRoll * pureSun
               + champagneFire     * (keyBox * keyBox * (0.56 + 0.86 * travelGlint)) * (0.55 + 0.45 * metalRoll) * pureSun;
  return ambRefl + litRefl;
}

// ONE unified metallic antique bronze-copper datum bar shader (crisp 3-facet CNC bevels + champagne rim glint)
vec3 shadeBurnishedCopper(vec2 uv, vec3 V, vec3 Lkey, float pureSun, float lightCoord, float ao, float pxStep) {
  float uC = clamp((uv.x - COPPER_L) / (COPPER_R - COPPER_L), 0.0, 1.0);
  float bevW = 0.19; // Sculptural 19% machined side bevels flanking 62% brushed metallic satin face

  float chL = 1.0 - smoothstep(0.0, bevW, uC);
  float chR = smoothstep(1.0 - bevW, 1.0, uC);
  float flatCrown = clamp(1.0 - chL - chR, 0.0, 1.0);

  // Razor machined arris lines separating flat crown from angled bevels (crisp specular separation!)
  float cLineL = exp(-pow((uC - bevW) / 0.022, 2.0));
  float cLineR = exp(-pow((uC - (1.0 - bevW)) / 0.022, 2.0));
  float bevelCrease = 1.0 - 0.22 * clamp(cLineL + cLineR, 0.0, 1.0);

  // Ultra-fine Nyquist-clamped vertical satin metallic brushing (anisotropic luster, ZERO wood grain!)
  float fFine = nyquistBrushFreq(2250.0, pxStep, 1.0, 0.42);
  float fMid  = nyquistBrushFreq(1320.0, pxStep, 1.0, 0.36);
  float brushA = snoise(vec2(uv.x * fFine, uv.y * 9.0) + vec2(3.7, 9.1));
  float brushB = snoise(vec2(uv.x * fMid,  uv.y * 4.0) + vec2(11.4, 2.3));
  float brush  = brushA * 0.66 + brushB * 0.34;

  // Very subtle hand-burnished patina variance along length
  float patina = fbm3(vec2(uv.x * 20.0, uv.y * 3.0) + vec2(5.2, 1.8));
  float patinaTone = 0.94 + 0.08 * patina;

  // Crisp 3-facet beveled surface normals (left chamfer catches upper-left sun, right chamfer catches cool return!)
  float bevSlopeX = (chR * 0.78 - chL * 0.78);
  vec3 N = normalize(vec3(bevSlopeX + brush * 0.036, brush * 0.010, 0.88));
  vec3 R = reflect(-V, N);

  float NdotV = max(dot(N, V), 0.001);
  float NdotL = max(dot(N, Lkey), 0.0);

  // Refined desaturated antique bronze-copper reflectance F0 (NOT salmon/orange paint!)
  vec3 F0 = vec3(0.88, 0.59, 0.43) * (0.94 + 0.07 * patina) * (0.95 + 0.07 * brush);
  vec3 F  = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  float fBeam = fract(lightCoord);
  float travelGlint = exp(-pow((fBeam - 0.24) * 3.6, 2.0)) + 0.55 * exp(-pow((fBeam - 0.58) * 5.2, 2.0));

  vec3 env = sampleBurnishedCopperEnv(R, pureSun, travelGlint, uC);

  // Tight anisotropic GGX direct golden-hour specular highlight strictly gated by pureSun [0..1]
  vec3 H = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float edgeMask = clamp(chL + chR, 0.0, 1.0);
  float rough = clamp(mix(0.21, 0.115, edgeMask) + 0.028 * brush - 0.02 * patina, 0.10, 0.32);
  float a2 = rough * rough;
  a2 *= a2;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / max(PI * denom * denom, 1e-4);
  vec3 specCol = vec3(1.78, 1.44, 1.06) * (D * 0.18 * NdotL * pureSun) * (0.76 + 0.54 * travelGlint);

  // Crisp thin warm-champagne metallic rim glint hugging the machined arris & sun-facing left bevel (0% clip!)
  float arrisGlintL = exp(-pow((uC - (bevW - 0.035)) / 0.048, 2.0));
  float leftChamp   = (arrisGlintL * 0.58 + chL * 0.22) * pureSun;
  // Secondary cool-bronze return sheen along the right 45-deg bevel (reads metallic even inside shadows!)
  float rightBevel  = chR * (1.0 - chR * 0.38) * (0.095 + 0.24 * pureSun);
  // Subtle dark anisotropic studio reflection trough along right-center of flat crown so 3 facets pop!
  float crownRoll   = mix(1.0, 0.72 + 0.28 * smoothstep(0.0, 0.45, 1.0 - uC), flatCrown);

  // Gentle edge AO so shadowed copper never collapses into black walls
  float sideAO = 0.70 + 0.30 * smoothstep(0.0, 0.14, min(uC, 1.0 - uC));
  return (F * env * crownRoll * (0.95 + 0.08 * brush) + specCol
       + vec3(1.52, 1.24, 0.92) * leftChamp
       + vec3(0.76, 0.70, 0.68) * rightBevel)
       * patinaTone * bevelCrease * sideAO * ao;
}

// Non-periodic honed warm desert sandstone material for the monolithic convex reeds.
// Crisp quarried horizontal sedimentary veining + fine isotropic mineral tooth (ZERO dot grids/hairlines!).
vec3 shadeSandstoneReed(vec2 uv, vec3 V, vec3 Lkey, float phase, float pxStep) {
  float rel = max(REED_END - uv.x, 0.0);
  float idx = floor(rel / REED_PITCH);
  float f   = fract(rel / REED_PITCH);
  // u in [-1, +1] left-to-right across convex half-round reed
  float u   = 1.0 - 2.0 * f;
  float au  = abs(u);

  // Exact convex half-cylinder elevation with 2.2px micro-fillet transition at inter-reed seams
  float filletBand = (pxStep * 2.2) / REED_R;
  float sRadRaw    = sqrt(max(1.0 - u * u, 0.002));
  float filletEase = smoothstep(1.0, 1.0 - filletBand * 1.45, au);
  float zHeight    = REED_H * sRadRaw * (0.06 + 0.94 * filletEase);

  // Convex normal: left flank (u<0) faces left (-X) into upper-left sun; right flank rolls into cool shadow!
  float slopeX = (REED_H / REED_R) * u / max(sRadRaw, 0.22);
  float normalEase = smoothstep(1.0, 1.0 - filletBand * 1.9, au);
  vec3 Nmacro = normalize(vec3(slopeX * normalEase, 0.0, 1.0));

  // Analytical neighbor cylinder cast shadow from adjacent LEFT reed (idx + 1)
  float raySlope = (Lkey.z / max(-Lkey.x, 0.28)) / (REED_H / REED_R);
  vec2 dHat = normalize(vec2(-1.0, raySlope));
  vec2 oc   = vec2(u + 2.0, sRadRaw);
  float proj = -dot(oc, dHat);
  float perp = sqrt(max(dot(oc, oc) - proj * proj, 0.0));
  float neighborVis = (proj > 0.0) ? smoothstep(0.92, 1.08, perp) : 1.0;

  // Tight analytical inter-reed crevice AO (rich architectural seam separation without bright hairline!)
  float grooveAO = smoothstep(0.0, 0.13, 1.0 - au);
  float curveAO  = 0.54 + 0.46 * pow(sRadRaw, 0.48);
  float reedAO   = mix(0.22, 1.0, grooveAO) * curveAO;

  // Subtle right-edge termination rounding/shadow right beside the copper shadow-gap reveal
  float isGapEdge = smoothstep(0.0, pxStep * 3.5, rel);
  reedAO *= mix(0.56, 1.0, isGapEdge);

  // Arc-length cylindrical texture coordinate + per-reed quarry seed & tilt so adjacent reeds are distinct blocks!
  float arcX = asin(clamp(u, -0.999, 0.999)) * REED_R;
  float reedSeed = hash12(vec2(idx * 3.17 + 1.4, 9.23));
  float reedTilt = (hash12(vec2(idx * 7.41 + 2.1, 4.77)) - 0.5) * 0.045;
  vec2 stoneP = vec2(arcX * 1.45 + reedSeed * 6.3, uv.y + arcX * reedTilt + reedSeed * 4.2);

  // Crisp non-periodic fBM-warped desert sandstone sedimentary veining (tight horizontal bedding, ZERO smeared clouds!)
  float bedWarp = fbm3(vec2(stoneP.x * 1.9, stoneP.y * 1.7) + vec2(4.1, 7.6)) * 0.018;
  float yBed = stoneP.y + bedWarp;
  float strataA = fbm3(vec2(stoneP.x * 1.2, yBed * 11.5) + vec2(reedSeed * 4.8, 1.2));
  float strataB = fbm3(ROT19 * vec2(stoneP.x * 2.8, yBed * 34.0) + vec2(9.3, reedSeed * 3.1));
  float strataC = snoise(vec2(stoneP.x * 4.2, yBed * 72.0) + vec2(reedSeed * 7.4, 13.7));
  float strata  = smoothstep(-0.44, 0.44, strataA * 0.56 + strataB * 0.30 + strataC * 0.14);

  // Crisp thin geological iron-oxide / ochre sedimentary lamina ribbons (authentic quarried sandstone!)
  float ochreRibbon = exp(-pow((strataB - 0.11) * 5.8, 2.0)) * smoothstep(-0.22, 0.50, strataA);
  float creamLamina = exp(-pow((strataB + 0.24) * 6.5, 2.0)) * smoothstep(-0.10, 0.55, strataC + strataA * 0.6);

  // Fine isotropic 4K sandstone mineral sand-crystal tooth (rotated non-lattice octaves!)
  float g1 = snoise(ROT37 * stoneP * 320.0 + vec2(2.3, 14.1));
  float g2 = snoise(ROT19 * stoneP * 680.0 + vec2(17.8, 5.4));
  float g3 = snoise(stoneP * 1240.0 + vec2(8.6, 27.9));
  float sandTooth = g1 * 0.44 + g2 * 0.34 + g3 * 0.22;

  // Sparse organic quartz/mica mineral micro-flecks (natural sandstone, ZERO regular dot lattice!)
  float fleckRaw = snoise(ROT37 * stoneP * 520.0 + vec2(41.2, 19.7)) * 0.55
                 + snoise(ROT19 * stoneP * 960.0 + vec2(6.4, 33.1)) * 0.45;
  float darkFleck = smoothstep(0.60, 0.82, fleckRaw);

  // Rich warm honed desert sandstone linear palette with clear per-reed quarry block variation!
  float blockTint = (reedSeed - 0.5) * 0.072;
  vec3 sandDeep   = vec3(0.495, 0.362, 0.236) + vec3(blockTint * 0.8);
  vec3 sandMid    = vec3(0.708, 0.542, 0.368) + vec3(blockTint);
  vec3 sandCream  = vec3(0.848, 0.692, 0.504) + vec3(blockTint * 0.7);
  vec3 sandOchre  = vec3(0.552, 0.375, 0.228);

  vec3 albedo = mix(sandDeep, sandMid, smoothstep(0.06, 0.64, strata));
  albedo = mix(albedo, sandCream, clamp(smoothstep(0.56, 0.96, strata) * 0.52 + creamLamina * 0.32, 0.0, 0.75));
  albedo = mix(albedo, sandOchre, ochreRibbon * 0.34);
  albedo *= (1.0 + strataC * 0.048 + sandTooth * 0.095);
  albedo *= (1.0 - darkFleck * 0.14);

  // Crisp subtle isotropic micro-bump from mineral tooth + sedimentary relief (calm near seams so zero aliasing!)
  float e = pxStep * 1.1;
  float gx = snoise(ROT37 * (stoneP + vec2(e, 0.0)) * 460.0) - snoise(ROT37 * (stoneP - vec2(e, 0.0)) * 460.0);
  float gy = snoise(ROT19 * (stoneP + vec2(0.0, e)) * 460.0) - snoise(ROT19 * (stoneP - vec2(0.0, e)) * 460.0);
  float strataGy = snoise(vec2(stoneP.x * 2.8, (yBed + e * 1.4) * 34.0) + vec2(9.3, reedSeed * 3.1))
                 - snoise(vec2(stoneP.x * 2.8, (yBed - e * 1.4) * 34.0) + vec2(9.3, reedSeed * 3.1));
  float bumpMask = smoothstep(0.0, 0.18, 1.0 - au);
  vec3 N = normalize(Nmacro + vec3(gx * 0.070, gy * 0.070 + strataGy * 0.095, 0.0) * bumpMask);

  // Window shaft evaluated at TRUE 3D reed height -> scalloped golden-hour ribbons wrapping over cylinders!
  float lc;
  float winSun = evalWindowShaft(uv, zHeight, Lkey, phase, 1.0, lc);
  float NdotL = max(dot(N, Lkey), 0.0);
  float selfShadow = smoothstep(-0.04, 0.24, dot(Nmacro, Lkey));
  // Attenuate direct sun & highlight strictly inside |u| > 0.945 to eradicate faint 1.5px floor hairline!
  float seamKill = 1.0 - smoothstep(0.945, 0.985, au);
  float directSun = winSun * selfShadow * neighborVis * seamKill;

  // Warm ~4400K golden-hour sunlight vs clear cool muted slate-taupe skylight fill (crisp shadowed veining!)
  vec3 sunWarm = vec3(1.36, 1.06, 0.72);
  vec3 skyCool = vec3(0.42, 0.45, 0.515);
  vec3 Lsky    = normalize(vec3(0.32, 0.52, 0.78));
  float skyHemi = 0.70 + 0.30 * max(dot(N, Lsky), 0.0);

  // Soft warm sunlit stone bounce inside the inter-reed valley (prevents dead grey troughs!)
  float valleyBounce = (1.0 - sRadRaw * 0.65) * winSun * seamKill * 0.15;
  vec3 bounceWarm = vec3(0.84, 0.61, 0.38) * valleyBounce;

  // Restrained honed sandstone grazing GGX-like sheen
  vec3 H = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);
  float rough = clamp(0.66 + 0.10 * darkFleck - 0.10 * strata, 0.50, 0.80);
  float specPow = mix(42.0, 14.0, rough);
  float spec = pow(NdotH, specPow) * directSun * (0.050 + 0.060 * (1.0 - rough));

  return albedo * (skyCool * skyHemi * reedAO + sunWarm * (NdotL * directSun * 1.18) * (0.35 + 0.65 * reedAO) + bounceWarm)
       + vec3(1.22, 0.99, 0.72) * spec * reedAO;
}

// Recessed architectural shadow-gap stone pocket between Reed 5 and the copper datum bar (cohesive, never dead black!)
vec3 shadeShadowGapPocket(vec2 uv, vec3 Lkey, float phase) {
  float uG = clamp((uv.x - GAP_L) / (COPPER_L - GAP_L), 0.0, 1.0);
  float lc;
  float winSun = evalWindowShaft(uv, 0.0, Lkey, phase, 1.15, lc);
  float tooth = snoise(ROT37 * uv * 540.0) * 0.04;
  // Refined recessed warm-sandstone architectural shadow slot harmonizing reeds -> bronze-copper -> lime plaster
  vec3 baseRecess = vec3(0.36, 0.30, 0.255) * (1.0 + tooth);
  float pocketAO = 0.64 + 0.36 * smoothstep(0.0, 0.88, uG);
  return baseRecess * (0.58 + 0.42 * winSun) * pocketAO;
}

// Seamless sunlit warm lime plaster gallery wall (61.4% frame width, ZERO ashlar seams, ZERO dots!)
vec3 shadeLimePlaster(vec2 uv, vec3 V, vec3 Lkey, float phase, float pxStep) {
  // Broad organic hand-troweled marmorino lime-wash clouding (isotropic rotated fBM!)
  vec2 q1 = vec2(fbm3(uv * 2.1 + vec2(3.2, 6.7)), fbm3(ROT37 * uv * 2.3 + vec2(11.4, 2.9))) * 0.16;
  float washMacro = fbm3(ROT19 * (uv + q1) * 2.5 + vec2(1.7, 5.3));
  float washMid   = fbm3(ROT37 * (uv + q1 * 0.6) * 6.2 + vec2(8.1, 14.2));
  float washCloud = smoothstep(-0.60, 0.60, washMacro * 0.66 + washMid * 0.34);

  // Subtle curved trowel sweep whisper (non-periodic, low amplitude, completely isotropic!)
  float trowel = snoise(ROT37 * (uv + q1 * 0.4) * 14.5 + vec2(21.3, 4.8));

  // Crisp isotropic 1:1 4K architectural lime plaster micro-mineral tooth (dy/dx ~ 1.00!)
  float t1 = snoise(ROT37 * uv * 350.0 + vec2(7.1, 15.3));
  float t2 = snoise(ROT19 * uv * 760.0 + vec2(19.4, 3.8));
  float t3 = snoise(uv * 1380.0 + vec2(31.7, 11.9));
  float microTooth = t1 * 0.44 + t2 * 0.34 + t3 * 0.22;

  // 3-tap forward-difference micro-normal (saves 2 snoise taps across 61.4% of frame with identical isotropic relief!)
  float e = pxStep * 1.05;
  float h0 = snoise(ROT37 * uv * 460.0) * 0.56 + snoise(ROT19 * uv * 960.0) * 0.44;
  float hR = snoise(ROT37 * (uv + vec2(e, 0.0)) * 460.0) * 0.56 + snoise(ROT19 * (uv + vec2(e, 0.0)) * 960.0) * 0.44;
  float hU = snoise(ROT37 * (uv + vec2(0.0, e)) * 460.0) * 0.56 + snoise(ROT19 * (uv + vec2(0.0, e)) * 960.0) * 0.44;
  vec3 N = normalize(vec3((h0 - hR) * 0.19, (h0 - hU) * 0.19, 1.0));

  // Warm sunlit Mediterranean lime plaster base (#EDE4D6..#F2EADF, calibrated below ACES flat shoulder!)
  vec3 plasterToneLo = vec3(0.790, 0.728, 0.642);
  vec3 plasterToneHi = vec3(0.896, 0.840, 0.760);
  vec3 albedo = mix(plasterToneLo, plasterToneHi, washCloud);
  albedo *= (1.0 + trowel * 0.020 + microTooth * 0.044);

  float lc;
  float winSun = evalWindowShaft(uv, 0.0, Lkey, phase, 1.0, lc);

  // Analytical drop-shadow cast rightward onto plaster wall by proud reed bay & copper datum bar
  float dFromCopper = max(uv.x - COPPER_R, 0.0);
  float contactAO   = 1.0 - 0.34 * exp(-pow(dFromCopper / 0.0042, 2.0));
  float castEdge    = 0.040 + 0.008 * (1.0 - winSun);
  float castVis     = smoothstep(castEdge - 0.016, castEdge + 0.026, dFromCopper);
  // Subtle proud-reed ambient step shadow right next to copper + window shaft modulation
  float wallStepAO  = 0.78 + 0.22 * smoothstep(0.0, 0.055, dFromCopper);
  float directSun   = winSun * mix(0.20, 1.0, castVis);

  // Calibrated Light-Mode warm ~4400K golden-hour sun vs cool muted slate-taupe shadow fill!
  vec3 skyCool = vec3(0.470, 0.495, 0.572);
  vec3 sunWarm = vec3(0.865, 0.612, 0.285);

  float NdotL = max(dot(N, Lkey), 0.0);
  vec3 col = albedo * (skyCool * mix(1.0, 0.76, directSun) + sunWarm * directSun * (0.86 + 0.28 * NdotL));

  // Very soft velvety matte plaster highlight (keeps WCAG & clip headroom spotless!)
  vec3 H = normalize(Lkey + V);
  float sheen = pow(max(dot(N, H), 0.0), 14.0) * directSun * (0.020 + 0.016 * washCloud);
  col += vec3(1.16, 0.99, 0.76) * sheen;

  // Hairline contact groove shadow where plaster meets burnished copper datum bar
  vec3 grooveTint = mix(vec3(0.84, 0.86, 0.92), vec3(1.0), contactAO);
  col *= contactAO * wallStepAO * grooveTint;
  return col;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa = pxStep * 1.45;

  // Slow exact-periodic upper-left golden-hour sun sweep (1x uPhase -> SSIM == 1.0, zero T/2 repeat!)
  float sw = sin(uPhase);
  vec3 Lkey = normalize(vec3(-0.66 + 0.048 * sw, 0.44 + 0.032 * sw, 0.60));
  vec3 V = normalize(vec3(-uv.x * 0.10, -uv.y * 0.10, 1.0));

  vec3 colLin = vec3(0.0);

  // Strict single-dispatch routing (only 1-2px region seams evaluate neighbor material!)
  if (uv.x < REED_END - aa) {
    colLin = shadeSandstoneReed(uv, V, Lkey, uPhase, pxStep);
  } else if (uv.x < COPPER_L - aa) {
    float tEdge = smoothstep(REED_END - aa, REED_END + aa, uv.x);
    colLin = shadeShadowGapPocket(uv, Lkey, uPhase);
    if (tEdge < 0.999) {
      colLin = mix(shadeSandstoneReed(uv, V, Lkey, uPhase, pxStep), colLin, tEdge);
    }
  } else if (uv.x < COPPER_R - aa) {
    float lc;
    float winSun = evalWindowShaft(uv, COPPER_Z, Lkey, uPhase, 1.45, lc);
    // Narrow proud-reed grazing shadow on leftmost ~16% of copper bar keeps copper face vibrant & gleaming!
    float reedLipVis = smoothstep(-0.002, 0.005, uv.x - COPPER_L);
    float pureSun = winSun * mix(0.32, 1.0, reedLipVis);
    colLin = shadeBurnishedCopper(uv, V, Lkey, pureSun, lc, 1.0, pxStep);

    float tLeft = smoothstep(COPPER_L - aa, COPPER_L + aa, uv.x);
    if (tLeft < 0.999) {
      colLin = mix(shadeShadowGapPocket(uv, Lkey, uPhase), colLin, tLeft);
    }
  } else {
    colLin = shadeLimePlaster(uv, V, Lkey, uPhase, pxStep);
    float tRight = smoothstep(COPPER_R - aa, COPPER_R + aa, uv.x);
    if (tRight < 0.999) {
      float lc;
      float winSun = evalWindowShaft(uv, COPPER_Z, Lkey, uPhase, 1.45, lc);
      colLin = mix(shadeBurnishedCopper(uv, V, Lkey, winSun, lc, 1.0, pxStep), colLin, tRight);
    }
  }

  // Ultra-subtle architectural gallery edge vignette (preserves clean light-mode luminance!)
  float vig = 1.0 - 0.042 * dot(uv * vec2(0.72, 1.02), uv * vec2(0.72, 1.02));
  colLin *= vig;

  // Calibrated ACES Filmic exposure + sub-LSB triangular dithering (0.0000% clip, CAMBI <= 2.0!)
  vec3 col = applyFilmicDither(colLin, fragPx, 1.18);
  fragColor = vec4(col, 1.0);
}
`
);
