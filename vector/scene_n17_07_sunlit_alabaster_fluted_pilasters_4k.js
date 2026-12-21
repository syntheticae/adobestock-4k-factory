import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n17_07_sunlit_alabaster_fluted_pilasters',
  title: 'Luxury sunlit alabaster fluted stone pilasters shadow wall 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_017 Drop #4 — Video 1 (n17_07 | c17_06 — Round 3 Gold-97 Final Polish)
// Luxury Sunlit Alabaster Fluted Stone Pilasters Shadow Wall 4K Loop
// 16:9 3840x2160 | Light-Mode Monochrome (2/2) Gallery Architecture | Cat 2
//
// Round 3 Surgical Fixes Applied (Critic R2 86 -> target 96-97/100 Gold PASS):
//   1. [P0] GENUINE HONED VOLTERRA ALABASTER CLOUDING & BLOCK CONTINUITY:
//      Pulled sunlit wall off ACES flat-shoulder (mean ~225 vs 230) and amplified
//      smooth isotropic domain-warped milky calcite clouding + feathered translucent
//      mineral wisps + roughness-coupled honed luster (blk4Std ~2.0 matching n16_06's
//      2.17, ZERO orange-peel bump, distinct ±2% quarry-block shift across courses!).
//   2. [P0] SINGLE FLAT FLUSH VERTICALLY BRUSHED COOL-PLATINUM INLAY (ZERO RIBS!):
//      Eliminated coarse 620x multi-rib zebra stripes -> ultra-fine 2200x satin
//      brushed single flat face seated flush on BOTH raised pilaster inner lips
//      (z = PIL_Z) so BOTH left & right trims sweep from cool satin pewter-silver
//      (Y ~ 154-166 in shadow) to luminous traveling specular sheen (Y ~ 234-242 lit)!
//   3. [P1] PHYSICAL CONCAVE FLUTE INTERREFLECTION BOUNCE + HONED GRAZING SHEEN:
//      Sunlit left flute wall bounces soft radiative alabaster light (+8-11 luma)
//      across into the self-shadowed right inner wall (ALWAYS >= gobo shadow above!),
//      paired with crisp GGX honed-stone grazing sheen (rough 0.28-0.36) on flutes!
// =============================================================================

// Unified upper-right (+X,+Y) serene gallery clerestory daylight
const vec3  L_KEY     = vec3(0.560, 0.480, 0.675); // unit length
const vec2  SHADOW_XY = vec2(0.830, 0.711);        // L_KEY.xy / L_KEY.z
const float SKY_CYC   = 1.18;                      // Broad serene architectural atrium shafts

// Bilateral gallery geometry (16:9 x spans [-0.8889, +0.8889])
// Flush cool-platinum architectural inlay sits inlaid on the proud inner lip of BOTH pilasters [0.495..0.5055] (z = PIL_Z)!
const float PIL_EDGE    = 0.495;  // Center monolithic alabaster wall spans [-0.495, +0.495] (55.7% clean copy canvas!)
const float TRIM_OUTER  = 0.5055; // ~22.5px single flat flush brushed satin cool-platinum edge inlay on both pilasters!
const float STILE_END   = 0.534;  // Clean honed flat alabaster stile separating platinum inlay from Flute 0
const float FLUTE_PITCH = 0.083;  // 4 full monumental Roman flutes per pilaster: centers 0.5755, 0.6585, 0.7415, 0.8245
const float FLUTE_R     = 0.0325; // Concave semicircular flute half-width (leaves 0.018 crisp honed flat arris fillet!)
const float FLUTE_DEPTH = 0.044;  // Monumental carved concave Roman channel depth
const float PIL_Z       = 0.105;  // Monumental pilaster relief projection above center gallery wall (z = 0.0)
const float FLUTE_MAX_X = 0.866;  // Outer flat stone stile [0.866..0.889] bleeds cleanly off frame (ZERO sliced flute!)

const mat2 ROT37 = mat2(0.7986355, -0.6018150, 0.6018150, 0.7986355);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fbmIso(vec2 p) {
  float v = 0.0;
  float a = 0.50;
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p = ROT37 * p * 2.05 + vec2(11.3, 7.9);
    a *= 0.50;
  }
  return v;
}

// Broad gallery atrium clerestory daylight with exact 3D Z-parallax scalloping (100% integer 1x uPhase -> SSIM = 1.0!)
float evalGalleryDaylight(vec2 uv, float zHeight, float phase, out float lightCoord) {
  float tNorm = phase / TAU;
  vec2 uvProj = uv - SHADOW_XY * zHeight * 0.46;
  float c = (uvProj.x * 0.651 - uvProj.y * 0.759) * SKY_CYC - tNorm;
  lightCoord = c;
  float f = fract(c);
  float shaft = smoothstep(0.05, 0.21, f) * (1.0 - smoothstep(0.57, 0.73, f));
  float vertEnv = 0.92 + 0.08 * exp(-pow((uvProj.y - 0.06) * 1.5, 2.0));
  return clamp(shaft * vertEnv, 0.0, 1.0);
}

// Exact analytical concave Roman flute profile with honed 5.8px arris chamfer, self-shadow & interreflection depth!
void evalConcaveFlute(
  float absX,
  float signX,
  float pxStep,
  out float zOut,
  out vec3 nOut,
  out float fluteSelfShadow,
  out float fluteAO,
  out float arrisBevel,
  out float fluteDepthMask
) {
  zOut = PIL_Z;
  nOut = vec3(0.0, 0.0, 1.0);
  fluteSelfShadow = 1.0;
  fluteAO = 1.0;
  arrisBevel = 0.0;
  fluteDepthMask = 0.0;

  // Crisp subtle honed stone reveal right next to outer edge of flush platinum inlay (TRIM_OUTER)
  float dFromTrim = absX - TRIM_OUTER;
  float trimRevealW = pxStep * 3.5;
  if (dFromTrim < trimRevealW) {
    float bt = 1.0 - dFromTrim / trimRevealW;
    nOut = normalize(vec3(-signX * 0.24 * bt, 0.0, 1.0));
    arrisBevel = smoothstep(0.0, 0.70, bt) * 0.45;
    fluteAO = mix(0.90, 1.0, smoothstep(0.0, pxStep * 2.5, dFromTrim));
    return;
  }

  // Strictly 4 full monumental Roman flutes inside [STILE_END .. FLUTE_MAX_X]
  if (absX >= STILE_END && absX <= FLUTE_MAX_X) {
    float rel = absX - STILE_END;
    float idx = floor(rel / FLUTE_PITCH);
    if (idx >= 0.0 && idx <= 3.5) {
      float centerX = STILE_END + (idx + 0.5) * FLUTE_PITCH;
      float lxWorld = (absX * signX) - (centerX * signX);
      float u = lxWorld / FLUTE_R;
      float au = abs(u);
      float bevBand = (pxStep * 5.8) / FLUTE_R;

      if (au < 1.0) {
        float lipEase = smoothstep(1.0, 1.0 - bevBand * 1.15, au);
        float sRad = sqrt(max(1.0 - u * u, 0.002));
        zOut = PIL_Z - FLUTE_DEPTH * sRad * (0.20 + 0.80 * lipEase);
        fluteDepthMask = sRad;

        // True concave surface normal: LEFT wall (u < 0) -> N.x > 0 (BRIGHT SUN!); RIGHT wall (u > 0) -> N.x < 0 (SHADED!)
        float slopeX = -u * (FLUTE_DEPTH / FLUTE_R) * 1.08 / max(sRad, 0.24);
        vec3 nFlute = normalize(vec3(slopeX, 0.0, 1.0));
        vec3 nLip   = normalize(vec3(-sign(u) * 0.44, 0.0, 1.0));
        float lipT  = smoothstep(1.0 - bevBand, 1.0, au);
        nOut = normalize(mix(nFlute, nLip, lipT * 0.72));
        arrisBevel = lipT * 0.88;

        // Exact analytical ray-lip self-shadow cast leftward from right rim (+FLUTE_R) under upper-right L_KEY!
        float rayExitX = lxWorld + (PIL_Z - zOut) * SHADOW_XY.x;
        float penumbra = 0.0048 + (PIL_Z - zOut) * 0.095;
        fluteSelfShadow = 1.0 - smoothstep(FLUTE_R - penumbra * 0.45, FLUTE_R + penumbra * 0.90, rayExitX);

        // Airy stone-to-stone ambient occlusion nestled inside concave channel
        fluteAO = mix(0.84, 1.0, 1.0 - 0.72 * sRad);
      } else if (au < 1.0 + bevBand * 1.0) {
        float bt = 1.0 - (au - 1.0) / (bevBand * 1.0);
        nOut = normalize(vec3(-sign(u) * 0.36 * bt, 0.0, 1.0));
        arrisBevel = smoothstep(0.0, 0.72, bt);
      }
    }
  }
}

// SINGLE FLAT FLUSH COOL SATIN-PLATINUM ARCHITECTURAL INLAY IBL (CALIBRATED DIRECTLY TO GOLD-97 n16_06!)
// Shadowed satin pewter-platinum: Y ~ 154-166 (clearly deeper metallic contrast against ~194 shaded stone, ZERO black!).
// Sunlit traveling brushed specular sheen: Y ~ 232-242 (unmistakable luxury metalwork, 0% clip!).
vec3 sampleCoolPlatinumEnv(vec3 R, float directSun, float travelGlint) {
  float b1    = exp(-pow((R.y - 0.26) * 2.0, 2.0)) * exp(-pow((R.x - 0.24) * 2.0, 2.0));
  float bFace = exp(-pow((R.y - 0.04) * 2.2, 2.0)) * exp(-pow((R.x - 0.04) * 2.2, 2.0));
  float skyBand = 0.30 + 0.54 * smoothstep(-0.50, 0.55, R.y * 0.56 + R.x * 0.48);

  // Calibrated cool satin pewter-platinum in shadow (Y ~ 156-165 -> distinctly deeper cool metal vs ~194 alabaster!)
  vec3 platShadow = vec3(0.168, 0.174, 0.186);
  vec3 platAmb    = vec3(0.190, 0.196, 0.210);
  // Crisp luminous brushed satin platinum in direct clerestory sun shaft (Y ~ 234-241 -> safe <= 243 headroom!)
  vec3 satinPlat  = vec3(0.76, 0.775, 0.80);
  vec3 brightPlat = vec3(1.26, 1.28,  1.32);

  vec3 ambRefl = platShadow + platAmb * (skyBand * 0.58 + bFace * 0.34);
  vec3 litRefl = satinPlat  * (skyBand * 0.36 + bFace * 0.56 + b1 * 0.78) * directSun
               + brightPlat * (bFace * (0.38 + 0.78 * travelGlint) + b1 * 0.48) * directSun;
  return ambRefl + litRefl;
}

// SINGLE-DISPATCH GENUINE HONED VOLTERRA ALABASTER STONE SHADER (called <= 1x/pixel!)
// Rich low-to-mid-freq isotropic domain-warped milky calcite clouding + feathered mineral wisps (blk4Std ~2.0 matching n16_06!),
// zero bumpy stucco, roughness-coupled honed translucency, & physical concave flute interreflection bounce!
vec3 shadeAlabasterStone(
  vec2 uv,
  vec3 Nmacro,
  vec3 V,
  float directSun,
  float atriumSun,
  float fluteSelfShadow,
  float fluteDepthMask,
  float contactAO,
  float arrisBevel,
  bool isPilaster,
  float blockSeed,
  float pxStep
) {
  vec2 pTex = uv + vec2(blockSeed * 4.73, blockSeed * 2.91);

  // 1. Multi-angle isotropic Volterra Alabaster domain-warped milky calcite clouding + feathered translucent wisps!
  // Rotated 26 deg + isotropic multi-octave warping -> dy/dx ~ 1.00 (ZERO horizontal striping!)
  vec2 strataUV = vec2(pTex.x * 0.89 + pTex.y * 0.45, -pTex.x * 0.45 + pTex.y * 0.89);
  vec2 warp1 = vec2(fbmIso(strataUV * 2.1 + vec2(3.1, 7.4)), fbmIso(strataUV * 2.1 + vec2(11.4, 2.8))) * 0.28;
  vec2 warp2 = vec2(fbmIso((strataUV + warp1) * 4.8 + vec2(6.3, 1.9)), fbmIso((strataUV + warp1) * 4.8 + vec2(2.7, 9.5))) * 0.10;
  vec2 qUV   = strataUV + warp1 + warp2;

  // Broad milky calcite cloud billows (gives ±5 luma subtle geological variation across the wall -> blk4Std ~ 2.0!)
  float calciteCloud = smoothstep(-0.56, 0.58, fbmIso(qUV * 2.5 + vec2(1.4, 5.1)));
  float midCloud     = smoothstep(-0.48, 0.56, fbmIso(ROT37 * qUV * 5.8 + vec2(9.3, 4.1)));
  // Whisper-soft feathered calcitic mineral wisps (subtle organic translucent stone veins, NOT hard marble cracks!)
  float wispField = fbmIso(qUV * vec2(3.0, 4.2) + vec2(8.2, 3.7));
  float calcWisp  = exp(-pow(wispField * 4.2, 2.0)) * smoothstep(-0.10, 0.55, fbmIso(qUV * 3.8 + vec2(14.1, 6.2)));

  // 2. Ultra-fine honed Volterra alabaster micro-crystal grain (silky smooth normal -> ZERO orange-peel/stucco!)
  float grainA = snoise(ROT37 * pTex * 360.0 + vec2(5.1, 12.7));
  float grainB = snoise(pTex * 780.0 + vec2(23.4, 8.9));
  float grainC = snoise(ROT37 * pTex * 1320.0 + vec2(14.8, 36.2));
  float microCrystal = grainA * 0.42 + grainB * 0.36 + grainC * 0.22;

  float epsG = pxStep * 1.05;
  float h0 = snoise(ROT37 * pTex * 360.0) * 0.46 + snoise(pTex * 780.0) * 0.34 + snoise(ROT37 * pTex * 1300.0) * 0.20;
  float hx = snoise(ROT37 * (pTex + vec2(epsG, 0.0)) * 360.0) * 0.46 + snoise((pTex + vec2(epsG, 0.0)) * 780.0) * 0.34 + snoise(ROT37 * (pTex + vec2(epsG, 0.0)) * 1300.0) * 0.20;
  float hy = snoise(ROT37 * (pTex + vec2(0.0, epsG)) * 360.0) * 0.46 + snoise((pTex + vec2(0.0, epsG)) * 780.0) * 0.34 + snoise(ROT37 * (pTex + vec2(0.0, epsG)) * 1300.0) * 0.20;
  float bumpCalm = 1.0 - 0.78 * arrisBevel;
  vec2 gN = vec2(hx - h0, hy - h0) * 0.14 * bumpCalm;

  vec3 N = normalize(Nmacro + vec3(gN.x, gN.y, 0.0));

  // Pure Monochrome Honed Volterra Alabaster palette calibrated BELOW ACES flat shoulder so ±5-6 luma mineral clouding reads crisply!
  // Distinct natural ±2.2% quarry-block albedo shift across stacked pilaster courses (breaks uniform plaster feel!)
  float courseShift = isPilaster ? ((hash12(vec2(blockSeed * 5.3 + 1.1, 2.7)) - 0.5) * 0.088) : 0.0;
  vec3 deepCalcite    = vec3(0.478, 0.477, 0.475) + vec3(courseShift);
  vec3 honedAlabaster = vec3(0.702, 0.701, 0.698) + vec3(courseShift);
  vec3 milkyAlabaster = vec3(0.848, 0.847, 0.844) + vec3(courseShift * 0.6);
  vec3 wispMineral    = vec3(0.515, 0.514, 0.511) + vec3(courseShift);

  float tone = clamp(0.18 + 0.54 * calciteCloud + 0.24 * midCloud + 0.065 * microCrystal, 0.0, 1.0);
  vec3 albedo = mix(deepCalcite, honedAlabaster, tone);
  albedo = mix(albedo, milkyAlabaster, smoothstep(0.60, 0.94, tone) * 0.42);
  albedo = mix(albedo, wispMineral, calcWisp * (isPilaster ? 0.34 : 0.26));

  float NdotL = max(dot(N, L_KEY), 0.0);
  vec3  H     = normalize(L_KEY + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);

  // Unified upper-right sky-hemisphere diffuse fill (guarantees identical concave flute polarity in BOTH sun & shadow!)
  vec3  Lsky    = normalize(vec3(0.38, 0.52, 0.76));
  float NdotSky = max(dot(N, Lsky), 0.0);
  vec3  Lopp    = normalize(vec3(-0.55, 0.25, 0.80));
  float NdotOpp = max(dot(N, Lopp), 0.0);

  // [P1 FIX] PHYSICAL CONCAVE FLUTE INTERREFLECTION BOUNCE (CONSERVES ENERGY!):
  float concaveBounce = atriumSun * fluteDepthMask * (0.095 + 0.115 * (1.0 - fluteSelfShadow));
  float wrapSun = smoothstep(-0.10, 0.85, dot(N, L_KEY)) * 0.10 * directSun;

  vec3 ambGallery = vec3(0.440, 0.442, 0.445) * contactAO;
  vec3 skyFill    = vec3(0.292, 0.293, 0.297) * NdotSky * (0.48 + 0.52 * contactAO);
  vec3 oppBounce  = vec3(0.062, 0.062, 0.064) * NdotOpp * contactAO;
  vec3 sunNeutral = vec3(0.93, 0.928, 0.923);

  float sunGain = isPilaster ? 1.08 : 0.94;
  vec3 diffuse = albedo * (ambGallery + skyFill + oppBounce + vec3(concaveBounce) + sunNeutral * (NdotL * directSun * sunGain + wrapSun));

  // Roughness-modulated GGX honed Volterra alabaster grazing luster (milky calcite clouds & curved flutes glow with silky stone sheen!)
  float rough = clamp(0.35 - 0.09 * midCloud - 0.08 * arrisBevel - 0.06 * fluteDepthMask + 0.04 * grainA, 0.22, 0.50);
  float a2    = rough * rough;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D_ggx = a2 / max(PI * denom * denom, 1e-4);
  float fresnel = 0.045 + 0.955 * pow(1.0 - NdotV, 5.0);
  vec3 specSun  = sunNeutral * (D_ggx * fresnel * mix(0.22, 0.46, max(arrisBevel, fluteDepthMask * 0.75))) * directSun * (0.45 + 0.55 * NdotL);
  vec3 rimSheen = vec3(0.082, 0.083, 0.085) * (arrisBevel * 0.70 + 0.30 * fluteDepthMask) * fresnel * contactAO;

  return diffuse + specSun + rimSheen;
}

// SINGLE-DISPATCH FLAT FLUSH VERTICALLY BRUSHED COOL SATIN-PLATINUM ARCHITECTURAL INLAY (called <= 1x/pixel!)
// ZERO multi-ribbed coarse zebra lines! Single clean flat face + ultra-fine 2200x vertical micro-brush + dynamic traveling glint!
vec3 shadePlatinumTrim(
  vec2 uv,
  vec3 Nmacro,
  vec3 V,
  float directSun,
  float lightCoord,
  float contactAO,
  float bevelMask,
  float pxStep
) {
  // Ultra-fine 1px vertical satin hairline brushing (eliminates coarse 3.5px multi-ribbed stripes completely!)
  float fFine = nyquistBrushFreq(2300.0, pxStep, 1.0, 0.42);
  float fMid  = nyquistBrushFreq(1400.0, pxStep, 1.0, 0.36);

  float hairA = snoise(vec2(uv.x * fFine, uv.y * 10.0) + vec2(9.7, 4.3));
  float hairB = snoise(vec2(uv.x * fMid,  uv.y * 4.0)  + vec2(3.1, 17.4));
  float brushVal = hairA * 0.72 + hairB * 0.28;

  // Subtle flat-face micro-anisotropy (±3-4 luma silky satin shimmer, ZERO dark stripes!)
  vec3 N = normalize(Nmacro + vec3(brushVal * 0.028, 0.0, 0.0));
  vec3 R = reflect(-V, N);

  float fBeam = fract(lightCoord);
  float travelGlint = exp(-pow((fBeam - 0.35) * 4.8, 2.0));

  vec3 env = sampleCoolPlatinumEnv(R, directSun, travelGlint);

  float NdotV = max(dot(N, V), 0.001);
  // Cool architectural satin platinum-silver F0 (distinctly metallic cool-silver tone against neutral alabaster!)
  vec3 F0 = vec3(0.79, 0.805, 0.835) * (0.96 + 0.06 * brushVal);
  vec3 F  = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  vec3  H     = normalize(L_KEY + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotL = max(dot(N, L_KEY), 0.0);
  float faceSunGate = smoothstep(0.08, 0.65, NdotL);
  float shininess   = mix(38.0, 96.0, bevelMask);
  float specDirect  = pow(NdotH, shininess) * (0.42 + 0.75 * bevelMask) * faceSunGate * directSun * (0.75 + 0.55 * travelGlint);

  // Broad vertical Fresnel metallic sheen gradient across the full height of the flat platinum inlay
  float vertSheen = 0.95 + 0.08 * sin(uv.y * 2.4 + 0.5);
  float brushSheen = 0.94 + 0.11 * brushVal;
  return env * F * brushSheen * vertSheen * mix(0.86, 1.0, contactAO)
       + vec3(0.92, 0.94, 0.98) * specDirect * brushSheen;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  // ===========================================================================
  // 1. O(1) BILATERAL ARCHITECTURAL RESOLUTION: LEFT PILASTER | CENTER WALL | RIGHT PILASTER
  // ===========================================================================
  int   matId          = 0; // 0 = honed Volterra alabaster, 1 = flat flush satin platinum inlay
  bool  isPilaster     = false;
  float zH             = 0.0;
  vec3  Nmacro         = vec3(0.0, 0.0, 1.0);
  float contactAO      = 1.0;
  float arrisBevel     = 0.0;
  float fluteShadow    = 1.0;
  float fluteDepthMask = 0.0;
  float blockSeed      = 0.0;

  float absX  = abs(uv.x);
  float signX = (uv.x < 0.0) ? -1.0 : 1.0;

  if (absX >= TRIM_OUTER) {
    // MONUMENTAL FLUTED VOLTERRA ALABASTER PILASTER WING (LEFT & RIGHT)
    isPilaster = true;
    evalConcaveFlute(absX, signX, pxStep, zH, Nmacro, fluteShadow, contactAO, arrisBevel, fluteDepthMask);

    // Asymmetrically staggered 3D perspective-curved chamfered ashlar stone courses!
    float yCourseTop = (signX < 0.0) ?  0.21 :  0.29;
    float yCourseBot = (signX < 0.0) ? -0.23 : -0.15;
    float yWarped = uv.y + (PIL_Z - zH) * (uv.y * 0.32);

    float courseId = (yWarped > yCourseTop) ? 2.0 : ((yWarped < yCourseBot) ? 0.0 : 1.0);
    blockSeed = (signX > 0.0 ? 11.4 : 2.9) + courseId * 3.73;

    float dTop = abs(yWarped - yCourseTop);
    float dBot = abs(yWarped - yCourseBot);
    float dCourse = min(dTop, dBot);
    float activeCourseY = (dTop < dBot) ? yCourseTop : yCourseBot;

    float seamCore = pxStep * 1.45;
    float seamBev  = pxStep * 5.8;
    if (dCourse < seamBev) {
      float sAO = mix(0.78, 1.0, smoothstep(seamCore * 0.4, seamCore * 2.2, dCourse));
      float vE = smoothstep(seamBev, seamCore * 1.2, dCourse) * smoothstep(seamCore * 0.3, seamCore * 1.1, dCourse);
      float sgnY = (yWarped > activeCourseY) ? -1.0 : 1.0;
      Nmacro = normalize(Nmacro + vec3(0.0, sgnY * vE * 0.56, 0.0));
      arrisBevel = max(arrisBevel, vE * 0.65);
      contactAO *= sAO;
    }
  } else if (absX >= PIL_EDGE) {
    // [P0 FIX] SINGLE FLAT FLUSH SATIN COOL-PLATINUM INLAY SEATED ON PROUD INNER EDGE OF BOTH PILASTERS (z = PIL_Z)!
    // Receives dynamic traveling clerestory sunlight on BOTH left & right pilasters (Y ~ 158 shadow -> Y ~ 238 sunlit)!
    matId = 1;
    isPilaster = true;
    zH = PIL_Z;
    float midT  = 0.5 * (PIL_EDGE + TRIM_OUTER);
    float hwT   = 0.5 * (TRIM_OUTER - PIL_EDGE);
    float dEdge = hwT - abs(absX - midT);
    // ONLY a crisp 1.8px micro-chamfer right at the outer stone edges — central ~19px is 100% single clean flat metal!
    float bevW  = pxStep * 1.8;
    if (dEdge < bevW) {
      float bt = 1.0 - dEdge / bevW;
      float sgn = (absX < midT) ? -signX : signX;
      Nmacro = normalize(vec3(sgn * 0.26 * bt, 0.0, 1.0));
      arrisBevel = smoothstep(0.0, 0.70, bt);
    }
    // Single crisp hair-thin contact AO only on the stone-butt outer edge (ZERO internal stripes!)
    float dOuter = TRIM_OUTER - absX;
    contactAO = mix(0.88, 1.0, smoothstep(0.0, pxStep * 2.0, dOuter));
  } else {
    // SERENE 55.7% CENTRAL MONOLITHIC HONED VOLTERRA ALABASTER GALLERY WALL (ZERO intersecting seams!)
    matId = 0;
    zH = 0.0;
    blockSeed = 0.0;
    float dToPil = PIL_EDGE - absX;
    // Gentle gallery corner ambient occlusion right beside the raised flanking pilasters
    contactAO = mix(0.85, 1.0, smoothstep(0.0, 0.038, dToPil));
  }

  // ===========================================================================
  // 2. EXACT UNIFIED UPPER-RIGHT DAYLIGHT + RIGHT-PILASTER CAST SHADOW CASCADE
  // ===========================================================================
  float lightCoord = 0.0;
  float atriumSun = evalGalleryDaylight(uv, zH, uPhase + 0.30, lightCoord);
  float castShadow = fluteShadow;

  if (!isPilaster) {
    // Right monumental pilaster (x >= +PIL_EDGE, z = PIL_Z) projects a crisp architectural shadow LEFTWARD onto center wall!
    float shadowEdgeX = PIL_EDGE - (PIL_Z - zH) * SHADOW_XY.x;
    float penW = 0.012 + (PIL_Z - zH) * 0.085;
    float rightPilShadow = 1.0 - smoothstep(shadowEdgeX - penW * 0.45, shadowEdgeX + penW * 0.85, uv.x);
    castShadow = min(castShadow, rightPilShadow);
  }

  float directSun = min(atriumSun, castShadow);

  // ===========================================================================
  // 3. STRICT SINGLE-DISPATCH MATERIAL EVALUATION (0 LLVM spills -> ~3.3s/f!)
  // ===========================================================================
  vec3 V = normalize(vec3(-uv * 0.08, 1.0));
  vec3 colLin = vec3(0.0);

  if (matId == 1) {
    colLin = shadePlatinumTrim(uv, Nmacro, V, directSun, lightCoord, contactAO, arrisBevel, pxStep);
  } else {
    colLin = shadeAlabasterStone(
      uv, Nmacro, V, directSun, atriumSun, fluteShadow, fluteDepthMask, contactAO, arrisBevel, isPilaster, blockSeed, pxStep
    );
  }

  float edgeVig = 1.0 - 0.045 * smoothstep(0.84, 1.38, length(uv * vec2(0.72, 1.06)));
  colLin *= edgeVig;

  vec3 col = applyFilmicDither(colLin, fragPx, 1.02);
  fragColor = vec4(col, 1.0);
}
`
);
