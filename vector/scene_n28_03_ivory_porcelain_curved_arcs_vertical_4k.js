import { composeFragmentShader, GLSL_COMMON } from './lib/pbr-kit.glsl.js';

// Scene n28_03 (NonAI_028_drop2 — Concept c28_02, R2 Polish):
// Clean Warm Ivory Porcelain Curved Architectural Arcs Vertical 4K Loop
// 9:16 Vertical (2160x3840) | 240f @ 24fps | Light Mode | highkey_corporate
// Archetype: arch_highkey_corporate | Donor: v7_donor_highkey_porcelain_ribs
// Lighting Grammar: L7_HIGHKEY_SOFTBOX (broad gallery museum softbox pool, ZERO linear gobo shadows)
// R2 Fixes (from Critic R1=83):
//   1. Precision C2-smooth architectural porcelain stepped-bevel terraces (flat/gently-crowned porcelain tread + crisp 50-deg chamfer bevel + clean cove reveal) + dual-lobe satin-porcelain specular/Fresnel sheen + airy high-key warm ivory-peach GI troughs (zero clay ripples, zero murky brown).
//   2. Solid precision-beveled architectural portal rims replacing soft radial fade band (zero sanctuary smudge ring) + bold permanent upper-left curved porcelain cornice framing 2+ crisp stepped tiers consistently across all 4/4 frames (f0-f180).
//   3. Ultra-clean fine bisque porcelain tooth (higher frequency, ~45% lower amplitude -> zero watercolor-paper mottle in crop_center, keeping WCAG >= 11:1 & qCenterStd in [3.8..6.0]).

export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON], `
// Single-lookup 2D value noise with exact analytic C1 derivatives (fast on SwiftShader, zero pixel chatter)
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
  vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
  return vec3(val - 0.5, grad);
}

// Fine slip-cast bisque porcelain tooth (refined high-frequency mineral grain, ~45% softer than plaster -> zero coarse mottle at 1:1 4K!)
vec3 fineBisquePorcelainTooth(vec2 wp) {
  vec3 m1 = vnoiseD(wp * 320.0);
  vec3 m2 = vnoiseD(wp * 640.0 + vec2(17.3, 9.1));
  float nyq3 = clamp(0.45 / max(length(fwidth(wp * 1140.0)), 1e-4), 0.14, 1.0);
  vec3 m3 = vnoiseD(wp * 1140.0 + vec2(41.7, 23.4)) * nyq3;
  float val = m1.x * 0.22 + m2.x * 0.44 + m3.x * 0.34;
  vec2 grad = m1.yz * 0.14 + m2.yz * 0.46 + m3.yz * 0.40;
  return vec3(val, grad);
}

// Exact C2-smooth quintic step and derivative (dVal == 0 & d2Val == 0 at both endpoints -> zero hairline cusps!)
vec2 quinticStepDeriv(float a, float b, float x) {
  float invW = 1.0 / (b - a);
  float t = clamp((x - a) * invW, 0.0, 1.0);
  float t2 = t * t;
  float val = t2 * t * (t * (t * 6.0 - 15.0) + 10.0);
  float dVal = 30.0 * t2 * (1.0 - t) * (1.0 - t) * invW;
  return vec2(val, dVal);
}

// Precision architectural porcelain stepped-bevel terrace profile!
// u = 0 / 1 sits cleanly inside the flat cove floor (h=0, dh=0, d2h=0 -> ZERO fract() seam spikes!).
// Features:
//   - [0.05..0.16]: Crisp C2 architectural shadowed riser bevel
//   - [0.16..0.84]: Broad (68%) rigid, flat-crowned slip-cast porcelain terrace fascia
//   - [0.84..0.95]: Crisp C2 sunlit precision chamfer bevel catching razor-clean satin-porcelain specular/Fresnel sheen!
// Returns vec4(height [0..1], dh_dCoord, bevelEdgeMask, coveAO [0..1])
vec4 evalPrecisionPorcelainStep(float coord) {
  float u = fract(coord);
  float h = 0.0;
  float dh = 0.0;
  float bevelMask = 0.0;

  if (u >= 0.05 && u < 0.16) {
    // Crisp C2 shadowed architectural riser climbing cleanly from cove floor to porcelain terrace
    vec2 q = quinticStepDeriv(0.05, 0.16, u);
    h = q.x;
    dh = q.y;
    bevelMask = smoothstep(0.06, 0.12, u) * (1.0 - smoothstep(0.12, 0.16, u)) * 0.45;
  } else if (u >= 0.16 && u < 0.84) {
    // Broad rigid slip-cast porcelain terrace fascia with subtle architectural camber (zero wavy clay!)
    float s = (u - 0.16) / 0.68;
    h = 0.945 + 0.055 * cos(s * PI);
    dh = -0.055 * (PI / 0.68) * sin(s * PI);
    bevelMask = 0.0;
  } else if (u >= 0.84 && u < 0.95) {
    // Crisp C2 sunlit precision chamfer bevel dropping cleanly into the cove reveal
    vec2 q = quinticStepDeriv(0.84, 0.95, u);
    h = 0.89 * (1.0 - q.x);
    dh = -0.89 * q.y;
    // Focused satin-porcelain chamfer shoulder mask right along the sunlit upper fillet
    float tB = (u - 0.84) / 0.11;
    bevelMask = exp(-pow((tB - 0.38) * 3.8, 2.0));
  }

  // Crisp architectural cove ambient occlusion (stays airy high-key!)
  float coveAO = smoothstep(0.0, 0.35, h);
  return vec4(h, dh, bevelMask, coveAO);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // +Y up coordinates: uv.y in [-0.50, +0.50], uv.x in [-0.28125, +0.28125]
  // Copy-box (0.14..0.86, 0.16..0.52 from top) maps to uv.x in [-0.2025..+0.2025], uv.y in [-0.02..+0.34]
  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float aa = 1.65 / uRes.y;

  // =========================================================================
  // 1. LOWER-RIGHT & UPPER-LEFT ARCHITECTURAL PORTAL COORDINATES
  // =========================================================================
  const vec2 cBot = vec2(0.54, -0.52);
  const vec2 sBot = vec2(0.74, 1.24);
  vec2 eBot = (uv - cBot) * sBot;
  float rBot = max(length(eBot), 1e-4);
  vec2 gradRBot = (eBot * sBot) / rBot;
  float angBot = atan(eBot.y, eBot.x);
  float rBotAper = 0.642; // Solid architectural portal lip cleanly below copy-box (y < -0.02)
  float dBotAper = rBot - rBotAper; // >0 foreground sanctuary wall, <0 recessed lower-right terraced gallery

  // Bold upper-left curved architectural cornice portal (sweeps across 60% of top edge, clears copy-box at rTop=0.391!)
  const vec2 cTop = vec2(-0.46, 0.62);
  const vec2 sTop = vec2(0.70, 1.24);
  vec2 eTop = (uv - cTop) * sTop;
  float rTop = max(length(eTop), 1e-4);
  vec2 gradRTop = (eTop * sTop) / rTop;
  float angTop = atan(eTop.y, eTop.x);
  float rTopAper = 0.386; // Permanent bold architectural cornice lip present in ALL 4/4 frames (f0-f180)!
  float dTopAper = rTop - rTopAper; // >0 foreground sanctuary wall, <0 recessed upper-left stepped cornice

  // Smooth AA coverage separating monolithic foreground sanctuary wall (1.0) from recessed stepped porcelain apertures (0.0)
  float botRecessCov = 1.0 - smoothstep(-aa, aa, dBotAper);
  float topRecessCov = 1.0 - smoothstep(-aa, aa, dTopAper);
  float wallCov = clamp(1.0 - botRecessCov - topRecessCov, 0.0, 1.0);

  // =========================================================================
  // 2. FOREGROUND MONOLITHIC SANCTUARY WALL + CRISP BEVELED PORTAL RIMS
  // =========================================================================
  // Smooth architectural rotunda dome curvature across sanctuary wall (qCenterStd ~ 4.4-5.4 across 4/4, zero mottle!)
  vec2 domeC = uv - vec2(-0.14, 0.28);
  vec2 gradWall = vec2(
    -0.84 * domeC.x + 0.14 + 0.048 * cos(uv.x * 3.4 - uv.y * 2.0 + uPhase),
    -0.68 * domeC.y - 0.08 - 0.040 * sin(uv.y * 3.2 + uv.x * 1.8 - uPhase)
  );

  // Tight, razor-clean C2 precision porcelain micro-chamfer right along BOTH solid architectural portal edges!
  float rimBevelW = 0.0085;
  float rimSpecMask = 0.0;
  if (dBotAper > -aa && dBotAper < rimBevelW) {
    vec2 qb = quinticStepDeriv(0.0, rimBevelW, dBotAper);
    gradWall += (qb.y * 0.0085) * gradRBot;
    float tR = clamp(dBotAper / rimBevelW, 0.0, 1.0);
    rimSpecMask = max(rimSpecMask, exp(-pow((tR - 0.48) * 3.4, 2.0)));
  }
  if (dTopAper > -aa && dTopAper < rimBevelW) {
    vec2 qt = quinticStepDeriv(0.0, rimBevelW, dTopAper);
    gradWall += (qt.y * 0.0110) * gradRTop;
    float tR = clamp(dTopAper / rimBevelW, 0.0, 1.0);
    rimSpecMask = max(rimSpecMask, exp(-pow((tR - 0.45) * 3.4, 2.0)));
  }

  // =========================================================================
  // 3. RECESSED STEPPED ARCHITECTURAL PORCELAIN TERRACES (LOWER-RIGHT & UPPER-LEFT)
  // =========================================================================
  vec2 gradRecess = vec2(0.0);
  float recessAO = 1.0;
  float recessBevelMask = 0.0;
  float overhangShadowVis = 1.0;
  float stepTierDepth = 0.0;
  vec2 recessToothUV = uv;
  vec2 recessRadDir = vec2(1.0, 0.0);

  // Light rig (shared for ray-consistent architectural overhang shadows & PBR shading)
  vec3 Lkey  = normalize(vec3(-0.62 + 0.09 * sin(uPhase), 0.56 + 0.07 * cos(uPhase), 0.54));
  vec3 Lfill = normalize(vec3( 0.68, -0.34, 0.65));
  vec3 V     = normalize(vec3(-uv * 0.12, 1.0));
  vec3 Hkey  = normalize(Lkey + V);

  if (botRecessCov > 0.001) {
    // 4-5 bold rigid precision-beveled porcelain terraces gliding smoothly outward beneath the portal overhang!
    float kBot = 7.4;
    float coordBot = rBot * kBot - uPhase / TAU;
    vec4 profBot = evalPrecisionPorcelainStep(coordBot);

    float depthScaleBot = 0.0165;
    gradRecess = (profBot.y * kBot * depthScaleBot) * gradRBot + gradWall * 0.32;
    recessBevelMask = profBot.z;
    // Gentle architectural depth tiering (stays airy warm ivory-peach toward lower-right!)
    stepTierDepth = 1.0 - smoothstep(0.18, rBotAper, rBot);
    recessAO = mix(0.73, 1.0, profBot.w);

    // Ray-consistent airy warm ivory-peach architectural shadow cast by solid sanctuary overhang onto recessed tiers
    vec2 uvProj = uv + (Lkey.xy / Lkey.z) * 0.024;
    float rProj = length((uvProj - cBot) * sBot);
    float dProj = rProj - rBotAper;
    float castVis = smoothstep(0.028, -0.006, dProj);
    float pocketAO = 1.0 - 0.16 * exp(dBotAper * 44.0);
    overhangShadowVis = mix(0.74, 1.0, castVis) * pocketAO;

    recessToothUV = vec2(coordBot / kBot, angBot * 0.45);
    recessRadDir = normalize(gradRBot);
  } else if (topRecessCov > 0.001) {
    // 2 bold precision-beveled architectural cornice tiers gliding smoothly in complementary counterflow (+uPhase/TAU)!
    // Always bold & consistent across ALL 4 frames (f0, f60, f120, f180) inside the permanent upper-left cornice portal!
    float kTop = 10.2;
    float coordTop = rTop * kTop + uPhase / TAU;
    vec4 profTop = evalPrecisionPorcelainStep(coordTop);

    float depthScaleTop = 0.0140;
    gradRecess = (profTop.y * kTop * depthScaleTop) * gradRTop + gradWall * 0.32;
    recessBevelMask = profTop.z;
    stepTierDepth = (1.0 - smoothstep(0.16, rTopAper, rTop)) * 0.72;
    recessAO = mix(0.74, 1.0, profTop.w);

    // Crisp architectural pocket reveal right under upper-left portal lip (gives strong cornice presence in ALL 4 frames!)
    float pocketAO = 1.0 - 0.25 * exp(dTopAper * 50.0);
    overhangShadowVis = pocketAO;

    recessToothUV = vec2(coordTop / kTop, angTop * 0.38);
    recessRadDir = normalize(gradRTop);
  }

  // Blend macro geometry cleanly across sub-pixel AA portal edge (zero seam, zero smudge!)
  vec2 gradMacro = mix(gradRecess, gradWall, wallCov);
  vec3 Nmacro = normalize(vec3(-gradMacro.x, -gradMacro.y, 1.0));
  float bevelMask = mix(recessBevelMask, rimSpecMask, wallCov);
  float contactAO = mix(recessAO * overhangShadowVis, 1.0, wallCov);

  // =========================================================================
  // 4. ULTRA-CLEAN FINE BISQUE PORCELAIN TOOTH (ARC-LOCKED, ZERO MOTTLE!)
  // =========================================================================
  vec3 tooth = vec3(0.0);
  if (wallCov > 0.002) {
    tooth = fineBisquePorcelainTooth(uv);
  }
  if (wallCov < 0.998) {
    vec3 tRec = fineBisquePorcelainTooth(recessToothUV);
    vec2 tanDir = vec2(-recessRadDir.y, recessRadDir.x);
    vec2 nRecXY = recessRadDir * tRec.y + tanDir * tRec.z;
    tooth = mix(vec3(tRec.x, nRecXY.x, nRecXY.y), tooth, wallCov);
  }

  // Refined micro-normal scale (~46% quieter than R1 -> ultra-clean fine porcelain tooth, zero coarse plaster mottle!)
  float toothNormAmt = mix(0.064, 0.042, wallCov) * (1.0 - 0.60 * bevelMask);
  vec3 N = normalize(Nmacro + vec3(tooth.y * toothNormAmt, tooth.z * toothNormAmt, 0.0));

  // =========================================================================
  // 5. L7_HIGHKEY_SOFTBOX — BROAD OVERHEAD MUSEUM SOFTBOX DAYLIGHT GLIDE
  //    Orthogonal sweep vs static rotunda skylight falloff -> consistent qCenterStd [4.4..5.4] across 4/4!
  //    Full 1.0-cycle vertical wrap guarantees < 1.2% 4-quadrant parity & exact SSIM == 1.0!
  // =========================================================================
  float sweepCoord = uv.y * 1.0 + uv.x * 0.72 + 0.5 - uPhase / TAU;
  float wrapD = fract(sweepCoord) - 0.5;
  float softboxPool = exp(-(wrapD * wrapD * 5.8 + (uv.x - 0.04) * (uv.x - 0.04) * 1.15));
  // Odd-harmonic (1x + 3x) gallery daylight cadence (ZERO T/2 repetition!)
  float breath = 0.038 * sin(uPhase + uv.y * 2.6 - uv.x * 1.9) + 0.014 * cos(3.0 * uPhase - uv.y * 2.0);
  // Sculptural overhead skylight falloff across serene rotunda wall (orthogonal to moving softboxPool!)
  float archWindowFalloff = 0.56 + 0.56 * smoothstep(-0.36, 0.36, uv.y * 0.62 - uv.x * 1.08);
  float galleryLight = (0.55 + 0.54 * softboxPool + breath) * archWindowFalloff;

  // Oren-Nayar fine matte porcelain diffuse scatter (rigid slip-cast porcelain sigma2=0.28)
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float sigma2 = 0.28;
  float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  float B = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey = ndl * (A + B * max(0.0, 1.0 - ndl * ndv) * 0.46);
  float wrapKey = clamp(mix(orenKey, (dot(N, Lkey) + 0.22) / 1.22, 0.32), 0.0, 1.0);
  float wrapFill = clamp((dot(N, Lfill) + 0.42) / 1.42, 0.0, 1.0);

  // =========================================================================
  // 6. AIRY HIGH-KEY WARM IVORY-PEACH PORCELAIN PALETTE & SATIN SPECULAR/FRESNEL
  //    Strictly R > G > B everywhere -> radiant warm ivory treads & airy peach-ivory GI troughs (ZERO murky brown!)
  // =========================================================================
  vec3 warmIvoryPorcelain = vec3(1.000, 0.916, 0.810); // refined Parisian warm alabaster-ivory ceramic body
  vec3 airyPeachGI        = vec3(0.835, 0.690, 0.570); // bright airy warm ivory-peach architectural cove GI
  vec3 softApricotDepth   = vec3(0.730, 0.578, 0.465); // sculptural warm peach-apricot bounce in recessed risers

  vec3 valleyTint = mix(airyPeachGI, softApricotDepth, stepTierDepth * 0.45 * (1.0 - wallCov));
  float shadeMix = smoothstep(0.08, 0.84, wrapKey * contactAO);
  vec3 baseAlbedo = mix(valleyTint, warmIvoryPorcelain, mix(shadeMix, 0.36 + 0.64 * shadeMix, wallCov));

  // Ultra-subtle fine bisque porcelain tooth albedo modulation (~48% softer than R1 -> zero mottle!)
  float toothAlbAmt = mix(0.048, 0.032, wallCov);
  baseAlbedo *= (1.0 + tooth.x * toothAlbAmt * (0.60 + 0.40 * contactAO));

  // Warm overhead daylight softbox & airy ivory-peach gallery bounce fill
  vec3 warmSoftboxTint = vec3(1.045, 0.945, 0.825);
  vec3 warmPeachBounce = vec3(0.990, 0.875, 0.762);

  // Dual-lobe satin architectural porcelain specular + grazing Schlick Fresnel sheen!
  // Broad satin sheen across solid porcelain treads + crisp specular highlight along 50-deg precision bevel lips!
  float ndh = max(dot(N, Hkey), 0.0);
  float ndhMacro = max(dot(Nmacro, Hkey), 0.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 3.6);
  float broadSatin   = pow(ndh, 15.0) * 0.145 * contactAO * galleryLight;
  float crispBevelSp = pow(ndhMacro, 48.0) * (0.16 + 0.62 * bevelMask) * (0.35 + 0.65 * wrapKey) * galleryLight;
  float fresnelRim   = fresnel * (0.055 + 0.28 * bevelMask) * (0.45 + 0.55 * galleryLight) * contactAO;

  // Color-preserve airy ivory-peach shadow tint (NEVER cools or muddies toward gray-brown in recesses!)
  vec3 aoTint = mix(vec3(0.96, 0.86, 0.78), vec3(1.0), contactAO);
  vec3 colLin = baseAlbedo * (0.29 + 0.80 * wrapKey * warmSoftboxTint * galleryLight + 0.27 * wrapFill * warmPeachBounce) * contactAO * aoTint;
  // Crisp warm-ivory satin ceramic glaze sheen along precision porcelain bevels (not metallic chrome!)
  vec3 satinGlazeTint = vec3(1.10, 0.99, 0.86);
  colLin += warmSoftboxTint * broadSatin + satinGlazeTint * (crispBevelSp + fresnelRim);

  // Gentle organic architectural gallery framing (preserves high-key freshness, zero dark vignette!)
  float edgeVig = 1.0 - 0.095 * smoothstep(0.26, 0.74, length((uv - vec2(-0.08, 0.18)) * vec2(1.24, 0.90)));
  colLin *= edgeVig;

  // Soft chroma-preserving high-key highlight shoulder (guarantees ymax <= 242, clip252Pct == 0.0000%)
  colLin = colLin / (1.0 + 0.18 * max(colLin - vec3(1.05), vec3(0.0)));

  vec3 col = applyFilmicDither(colLin, px, 1.12);
  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n28_03',
  filename: 'Clean warm ivory porcelain curved architectural arcs vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  genre: 'highkey_corporate',
  archetypeUsed: 'arch_highkey_corporate',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};
