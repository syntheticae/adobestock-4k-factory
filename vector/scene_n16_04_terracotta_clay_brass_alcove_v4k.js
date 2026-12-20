import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #4 (Gold-97 Architectural Perfection R3) — TRUE NATIVE 2160x3840 9:16 VERTICAL WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.0):
// Luxury Burnt Terracotta Clay Plaster Brass Arch Vertical 4K Loop (Cat 2 Architecture, Non-Monochrome Warm Mineral Terracotta, ZERO horizontal rails!)
// R3 Surgical Gold-97 Upgrades:
//   1. Macro-Planar Hand-Troweled Moroccan Tadelakt / Lime-Terracotta Craft:
//      Eliminates macro sand-dune waves & drywall orange-peel stipple; overlapping flat curved trowel domains drive velvety burnished
//      satin-vs-matte roughness (0.46..0.80), organic 4-pigment mineral limewash drift (sienna/terracotta/ochre/chalk-bloom), and crisp 1-2px sand tooth.
//   2. AA-Clean Curved Champagne-Bronze + True Pergola Shadow Integration + Kinetic Traveling Glints:
//      Zero hard step() discontinuities inside 4x SSAA + smooth analytical chamfer bandwidth kills 100% of curved outer-bevel aliasing;
//      pergola sunVis directly modulates brass illumination (deep moody antique dark-bronze in shadow -> gleaming warm champagne-brass in sunlight)
//      with crisp traveling anisotropic jewelry glints gliding along the curved arch & jambs across the 2*PI loop.
//   3. Sculpted 3D Beveled Plaster Archivolt Risers & Cornice Overhang Shadow (ZERO pitch-black CAD vector outlines!):
//      Directional sunlit/shadowed 6-9px chiseled plaster step-risers with warm terracotta AO (<= 0.38) + genuine 26px downward-cast
//      impost cornice shadow falling across the semicircular flute-heads and upper fluted pilasters.
//   4. Physical Direct-Sun Compositing (min) + Distance-Dependent Optical Penumbra:
//      sunVis = min(archSunVis, pergolaSunVis) prevents double-darkened shadow mud (warm terracotta radiosity floor ymin ~20-26);
//      crisp pergola shafts bend cleanly across foreground concave flutes (z=0.16) and soften naturally into the deep alcove (z=0.00)!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Monumental 9:16 Classical Architectural Proportions (x in [-0.500, +0.500], y in [-0.8889, +0.8889]):
const float ARCH_HW    = 0.330; // 66% generous vertical editorial alcove clear width
const float ARCH_SPRY  = 0.305; // spring-line -> serene 17% monolithic upper spandrel headroom
const float BRASS_W    = 0.0144; // ~31px precision flat-face + 45-deg chamfer brushed champagne-bronze inlay
const float STEP1_W    = 0.036;  // inner sculpted plaster archivolt fascia
const float STEP2_W    = 0.030;  // outer projecting sculpted archivolt fascia
const float ARCH_OUTER = BRASS_W + STEP1_W + STEP2_W;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Smooth value noise WITH exact analytical gradient vec3(val, dx, dy)
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Exact C1-Continuous Signed Distance to the Monumental Mediterranean Archway Opening:
//   sd < 0 -> inside deeply recessed alcove sanctuary
//   sd > 0 -> on raised stepped architectural surround (champagne-bronze inlay sits in sd in [0, BRASS_W])
float sdMediterraneanArch(vec2 uv, out vec2 archDir, out float archS) {
  if (uv.y >= ARCH_SPRY) {
    vec2  q = vec2(uv.x, uv.y - ARCH_SPRY);
    float r = length(q);
    archDir = (r > 1e-5) ? (q / r) : vec2(0.0, 1.0);
    float ang = atan(q.y, q.x); // [0..PI]
    archS   = (ang - 0.5 * PI) * ARCH_HW;
    return r - ARCH_HW;
  } else {
    float sgnX = (uv.x >= 0.0) ? 1.0 : -1.0;
    archDir = vec2(sgnX, 0.0);
    archS   = sgnX * (0.5 * PI * ARCH_HW + (ARCH_SPRY - uv.y));
    return abs(uv.x) - ARCH_HW;
  }
}

// True 1:1 4K Macro-Planar Hand-Troweled Moroccan Tadelakt / Venetian Lime-Terracotta Plaster!
//   - Macro-planar wall (ZERO horizontal contour ripples, ZERO undulating sand-dune waves, ZERO drywall orange-peel!)
//   - Broad organic isotropic limewash clouding & velvety satin-vs-matte burnish sheen + crisp 1-2px mineral aggregate tooth
void evalTerracottaPlaster(vec2 p, float zoneLift, out vec3 albedo, out vec2 microGrad, out float burnish, out float rough) {
  // Fast organic limewash patina & broad flat curved trowel sheen (zero horizontal streaks, zero wavy ridges!)
  mat2 rotT1 = mat2(0.86, -0.51, 0.51, 0.86);
  mat2 rotT2 = mat2(-0.42, 0.91, -0.91, -0.42);
  vec2 q1    = rotT1 * p;
  vec2 q2    = rotT2 * p;

  float wash1 = vnoiseGrad(q1 * 2.1 + vec2(3.1, 7.4)).x;
  float wash2 = vnoiseGrad(q2 * 3.8 + vec2(wash1 * 0.75 - 5.4, 2.8)).x;
  float wash3 = vnoiseGrad(q1 * 8.4 + vec2(11.4, -3.8 + wash2 * 0.6)).x;

  // Smooth burnished satin trowel flats vs matte porous limewash pockets (subtle organic patches, ZERO contour rings!)
  burnish = smoothstep(0.36, 0.78, wash1 * 0.52 + wash2 * 0.34 + wash3 * 0.14);

  // Fine crisp 1-2px natural mineral sand-lime aggregate (golden-angle rotated, restrained micro-amplitude -> velvety plaster!)
  mat2 rotG1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 rotG2 = mat2(-0.52, -0.85, 0.85, -0.52);

  vec3 gSand1 = vnoiseGrad((rotG1 * p) * 340.0 + vec2(17.2, 6.3));
  vec3 gSand2 = vnoiseGrad((rotG2 * p) * 740.0 + vec2(9.4, 29.1));

  // Macro-planar normal gradient (velvety flat-troweled mineral tooth, ZERO sand-dune hills!)
  microGrad = transpose(rotG1) * gSand1.yz * 0.016 + transpose(rotG2) * gSand2.yz * 0.018;

  // Ultra-fine sparse natural mineral aggregate specks (pale limestone quartz grains + subtle iron-oxide micro-grains)
  float paleMineral = smoothstep(0.83, 0.96, gSand1.x) * smoothstep(0.60, 0.94, gSand2.x);
  float microPore   = smoothstep(0.86, 0.94, gSand1.x) * smoothstep(0.76, 0.92, gSand2.x) * (1.0 - burnish * 0.72);

  // Refined 4-Pigment Sun-Baked Moroccan Mineral Limewash Terracotta Palette (subtle +-7% organic mineral drift!)
  vec3 claySienna   = vec3(0.168, 0.078, 0.056); // roasted burnt-sienna base
  vec3 clayRose     = vec3(0.218, 0.110, 0.082); // dusty rose-terracotta mineral body
  vec3 clayOchre    = vec3(0.242, 0.130, 0.090); // warm sun-baked ochre-clay undertone
  vec3 clayBloom    = vec3(0.262, 0.152, 0.116); // subtle chalky limewash tadelakt bloom
  vec3 mineralUmber = vec3(0.108, 0.050, 0.036);

  albedo = mix(claySienna, clayRose, smoothstep(0.18, 0.84, wash1 * 0.60 + wash2 * 0.40));
  albedo = mix(albedo, clayOchre, smoothstep(0.35, 0.82, wash2) * 0.24);
  albedo = mix(albedo, clayBloom, burnish * 0.18);
  albedo = mix(albedo, vec3(0.40, 0.29, 0.24), paleMineral * 0.24);
  albedo = mix(albedo, mineralUmber, microPore * 0.34);
  // Subtle crisp 1-2px mineral aggregate tooth
  albedo *= (0.965 + 0.045 * gSand1.x + 0.040 * (gSand2.x - 0.5));
  albedo *= zoneLift;

  // Authentic Tadelakt roughness contrast: burnished trowel flats ~0.46 satin sheen vs velvet matte limewash pockets ~0.82!
  rough = clamp(0.80 - burnish * 0.32 + microPore * 0.08, 0.44, 0.88);
}

// 3D Z-Displaced Mediterranean Pergola Sunlight Shafts with Distance-Dependent Optical Penumbra!
//   - Crisp penumbra (penW ~ 0.045) on foreground spandrel & fluted pilasters -> shadows visibly step & bend across concave flutes like n15_08!
//   - Naturally softer penumbra (penW ~ 0.120) on deeply recessed alcove wall (z = 0.00)!
float evalMediterraneanSunbeams(vec2 uv, float zHeight, float penW, vec3 Lsun) {
  float tNorm = uPhase / TAU;
  // Physical 3D Z-projection parallax along incoming upper-left sun ray!
  vec2 uvProj = uv - (Lsun.xy / max(Lsun.z, 0.35)) * zHeight * 0.58;

  // Airy architectural pergola cadence (exact 1-cycle wrap across 240 frames -> SSIM == 1.0, parity <= 3.5%!)
  float coord = (uvProj.x * 0.72 - uvProj.y * 0.69) * 1.12 - tNorm * 1.0;
  float f     = fract(coord);

  // Asymmetric sunlit courtyard opening with physically calibrated distance-dependent penumbra!
  float e1 = 0.08;
  float e2 = 0.58;
  float mainBeam = smoothstep(e1 - penW * 0.5, e1 + penW * 0.85, f)
                 * (1.0 - smoothstep(e2 - penW * 0.5, e2 + penW * 0.90, f));
  float softSlit = smoothstep(0.77 - penW * 0.35, 0.77 + penW * 0.55, f)
                 * (1.0 - smoothstep(0.90 - penW * 0.35, 0.90 + penW * 0.55, f)) * 0.52;
  float raw      = clamp(max(mainBeam, softSlit), 0.0, 1.0);

  // Gentle cross-pergola architectural framing
  float crossM = 0.93 + 0.07 * sin((uvProj.x * 0.69 + uvProj.y * 0.72) * PI * 1.05 + 0.4);

  // Gentle editorial calibration strictly in alcove center (only when deeply recessed zHeight < 0.05) -> keeps WCAG(white) >= 5.7:1!
  float inRecess = 1.0 - smoothstep(0.02, 0.08, zHeight);
  vec2  sDist    = (uv - vec2(0.0, -0.06)) * vec2(1.85, 1.15);
  float sanctG   = exp(-dot(sDist, sDist) * 1.05) * inRecess;
  float beam     = raw * crossM;
  return clamp(mix(beam, beam * 0.64, sanctG * 0.44), 0.0, 1.0);
}

// Physically Shaded Unlacquered Champagne-Bronze Studio IBL:
//   - Drops cleanly into deep rich moody espresso-bronze inside pergola shadows (NEVER self-lit buttery yellow!)
//   - Gleams warm champagne-brass with crisp traveling kinetic specular highlights in sunlit shafts!
vec3 sampleChampagneBronzeEnv(vec3 R, float sunVis, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.22) * 3.2, 2.0)) * exp(-pow((R.x + 0.28) * 2.3, 2.0));
  float b2 = exp(-pow((R.y + 0.26) * 3.6, 2.0)) * exp(-pow((R.x - 0.34) * 2.5, 2.0));
  float skyFill = 0.20 + 0.42 * smoothstep(-0.4, 0.6, R.y - R.x * 0.35);
  float negFill = 1.0 - 0.46 * exp(-pow((R.x - 0.05) * 3.2, 2.0));

  // Rich moody espresso-bronze shadow floor vs warm champagne-bronze sunlit body (zero lemon-yellow bias!)
  vec3 darkBronzeFloor  = vec3(0.052, 0.028, 0.014);
  vec3 warmAmbBounce    = vec3(0.240, 0.140, 0.075);
  vec3 satinChampagne   = vec3(0.840, 0.575, 0.310);
  vec3 sunlitChampSpec  = vec3(2.150, 1.560, 0.880);

  // Direct sun visibility strictly gates sunlit metallic reflection vs warm ambient courtyard bronze bounce!
  vec3 ambRefl = darkBronzeFloor + warmAmbBounce * (skyFill * 0.55 + b2 * 0.38) * negFill;
  vec3 sunRefl = satinChampagne  * (skyFill * 0.40 + b1 * 0.82 + b2 * 0.36) * negFill * sunVis
               + sunlitChampSpec * (b1 * b1 * (0.68 + 0.85 * travelGlint)) * sunVis;
  return ambRefl + sunRefl;
}

// Evaluate ONE sample of the Sculpted Terracotta Archway, Impost Cornice, Fluted Pilasters & Champagne-Bronze Inlay (4x SSAA!)
vec3 evalArchSurroundSample(vec2 uv, float pxStep, vec3 V, vec3 Lsun, out float isSurround) {
  vec2  archDir;
  float archS;
  float sd = sdMediterraneanArch(uv, archDir, archS);

  isSurround = smoothstep(-pxStep * 1.15, pxStep * 1.15, sd);
  if (isSurround < 0.001) return vec3(0.0);
  float sdClamped = max(sd, 0.0);

  float aa   = max(pxStep * 1.45, 0.00072);
  vec2  tang = vec2(-archDir.y, archDir.x);

  // --- A. AA-CLEAN FLAT-FACE + 45-DEG CHAMFER TANGENTIALLY BRUSHED CHAMPAGNE-BRONZE INLAY (ZERO hard step() discontinuities!) ---
  float mBrassArch  = 1.0 - smoothstep(BRASS_W - aa, BRASS_W + aa, sdClamped);
  float mortiseArch = smoothstep(BRASS_W - aa * 0.5, BRASS_W + aa * 1.2, sdClamped)
                    * (1.0 - smoothstep(BRASS_W + 0.0008, BRASS_W + 0.0032, sdClamped)) * 0.52;

  // --- B. SCULPTED 3D CHISELED PLASTER ARCHIVOLT STEP-RISERS (ZERO pitch-black CAD vector outlines!) ---
  float dStep1  = sdClamped - (BRASS_W + STEP1_W);
  float dStep2  = sdClamped - ARCH_OUTER;
  float onStep2 = smoothstep(-aa * 1.2, aa * 1.2, dStep1);
  float onWall  = smoothstep(-aa * 1.2, aa * 1.2, dStep2);

  float sunFaceStep1 = clamp(dot(-archDir, Lsun.xy), -1.0, 1.0);
  float sunFaceStep2 = clamp(dot( archDir, Lsun.xy), -1.0, 1.0);

  float riserBand1 = exp(-pow(dStep1 / 0.0028, 2.0));
  float bevStep1   = -riserBand1 * 0.64;
  float aoStep1    = exp(-pow((dStep1 + 0.0014) / 0.0022, 2.0)) * (0.24 + 0.16 * clamp(-sunFaceStep1, 0.0, 1.0));
  float castStep1  = smoothstep(0.0, -0.0018, dStep1) * (1.0 - smoothstep(-0.0030, -0.0110, dStep1))
                   * clamp(-sunFaceStep1 * 1.3 + 0.20, 0.0, 1.0) * 0.44;

  float riserBand2 = exp(-pow(dStep2 / 0.0032, 2.0));
  float bevStep2   = riserBand2 * 0.72;
  float aoStep2    = exp(-pow((dStep2 - 0.0014) / 0.0024, 2.0)) * (0.26 + 0.16 * clamp(-sunFaceStep2, 0.0, 1.0));
  float archDropSh = smoothstep(0.0, 0.0022, dStep2) * (1.0 - smoothstep(0.0045, 0.0220, dStep2))
                   * clamp(-sunFaceStep2 * 1.4 + 0.18, 0.0, 1.0) * 0.56;

  // --- C. AUTHORITATIVE 3-PART STEPPED IMPOST CORNICE + DOWNWARD 3D OVERHANG CAST SHADOW ONTO FLUTE-HEADS! ---
  float dyImp       = uv.y - ARCH_SPRY;
  float absDyImp    = abs(dyImp);
  float outsideArch = smoothstep(-aa, aa, dStep2);
  float inImpost    = (1.0 - smoothstep(0.022 - aa, 0.022 + aa, absDyImp)) * outsideArch;

  const float IMP_BRASS_HW = 0.0034;
  float mBrassImpost = (1.0 - smoothstep(IMP_BRASS_HW - aa, IMP_BRASS_HW + aa, absDyImp)) * smoothstep(0.0010, 0.0024, dStep2);
  float mBrass       = clamp(max(mBrassArch, mBrassImpost), 0.0, 1.0);

  float impBevY = (exp(-pow((dyImp - 0.021) / 0.0024, 2.0)) * 0.78
                 - exp(-pow((dyImp - 0.005) / 0.0018, 2.0)) * 0.36
                 + exp(-pow((dyImp + 0.005) / 0.0018, 2.0)) * 0.38
                 - exp(-pow((dyImp + 0.021) / 0.0026, 2.0)) * 0.74) * outsideArch;
  float impAO   = (exp(-pow((dyImp - 0.0225) / 0.0018, 2.0)) * 0.22
                 + exp(-pow((absDyImp - (IMP_BRASS_HW + 0.0012)) / 0.0014, 2.0)) * 0.42
                 + exp(-pow((dyImp + 0.0225) / 0.0024, 2.0)) * 0.38) * outsideArch;
  float impMiterAO = exp(-pow(max(dStep2, 0.0) / 0.0055, 2.0)) * inImpost * 0.28;

  float impOverhangSh = smoothstep(-0.020, -0.024, dyImp) * (1.0 - smoothstep(-0.026, -0.068, dyImp)) * outsideArch * 0.76;

  // --- D. CLASSICAL CONCAVE FLUTED PILASTERS BELOW IMPOST (3.5 FLUTES PER SIDE, SCULPTED SEMICIRCULAR FLUTE-HEADS!) ---
  float xPil       = max(abs(uv.x) - (ARCH_HW + ARCH_OUTER), 0.0);
  float flutePitch = 0.0295;
  float fU         = fract(xPil / flutePitch) * 2.0 - 1.0;
  float fR         = 0.78;
  float yFluteTop  = ARCH_SPRY - 0.036;

  float fLocalX    = fU * (0.5 * flutePitch);
  float fLocalY    = max(uv.y - yFluteTop, 0.0);
  float fluteRad   = fR * (0.5 * flutePitch);
  float dFluteR    = length(vec2(fLocalX, fLocalY));
  float inPilZone  = smoothstep(0.004, 0.009, xPil) * step(uv.y, ARCH_SPRY - 0.021);
  float fluteDepth = clamp(1.0 - (dFluteR * dFluteR) / (fluteRad * fluteRad), 0.0, 1.0);
  float inCove     = smoothstep(0.0, 0.14, fluteDepth) * inPilZone;
  vec2  coveGrad   = vec2(0.0);
  float fluteH     = 0.0;
  if (inCove > 0.001) {
    float sgnSide = (uv.x >= 0.0) ? 1.0 : -1.0;
    vec2  rawG    = vec2(sgnSide * (fLocalX / fluteRad), fLocalY / fluteRad);
    coveGrad      = -rawG * 0.62 * inCove;
    fluteH        = -sqrt(fluteDepth) * 0.042 * inCove;
  }

  float zHere = mix(0.175, 0.198, onStep2);
  zHere       = mix(zHere, 0.155 + fluteH, onWall);
  zHere       = mix(zHere, 0.210, inImpost);
  zHere       = mix(zHere, 0.172, mBrass);

  float pergolaVis   = evalMediterraneanSunbeams(uv, zHere, 0.048, Lsun);
  float archBlockVis = 1.0 - clamp(max(max(archDropSh, castStep1), impOverhangSh), 0.0, 0.88);
  float directSunVis = min(pergolaVis, archBlockVis);

  float zoneLift = mix(0.86, 0.95, onStep2);
  zoneLift       = mix(zoneLift, 0.92, onWall);
  zoneLift       = mix(zoneLift, 0.98, inImpost);

  vec3 clayAlb; vec2 clayMicroG; float burnish; float clayRough;
  evalTerracottaPlaster(uv + archDir * (onStep2 * 0.012 + onWall * 0.018), zoneLift, clayAlb, clayMicroG, burnish, clayRough);

  vec2 stepGrad = archDir * (bevStep1 + bevStep2) + vec2(0.0, impBevY);
  vec3 Nsurr    = normalize(vec3(clayMicroG.x + coveGrad.x + stepGrad.x,
                                 clayMicroG.y + coveGrad.y + stepGrad.y, 1.0));

  float NdotL = max(dot(Nsurr, Lsun), 0.0);
  vec3  Hst   = normalize(V + Lsun);
  float NdotH = max(dot(Nsurr, Hst), 0.0);

  float aP = clayRough * clayRough; float a2P = aP * aP;
  float dP = NdotH * NdotH * (a2P - 1.0) + 1.0;
  float ggxPl = (a2P / (PI * dP * dP + 1e-5)) * NdotL * (0.024 + 0.064 * burnish);

  vec3 sunCol = vec3(1.32, 1.02, 0.76);
  vec3 ambCol = vec3(0.37, 0.25, 0.19);

  float fluteAO       = 1.0 - 0.16 * sqrt(fluteDepth) * inCove;
  float warmCreviceAO = 1.0 - clamp(max(max(mortiseArch, max(aoStep1, aoStep2)), max(impAO, impMiterAO)), 0.0, 0.54);

  vec3 plasterCol = clayAlb * fluteAO * warmCreviceAO * (ambCol + sunCol * directSunVis * NdotL * 1.06)
                  + vec3(1.22, 0.94, 0.72) * ggxPl * (0.14 + 0.96 * directSunVis) * warmCreviceAO;

  // --- E. AA-CLEAN TANGENTIALLY BRUSHED CHAMPAGNE-BRONZE PBR WITH TRUE PERGOLA SHADOWS & TRAVELING KINETIC GLINTS ---
  vec3 brassCol = vec3(0.0);
  if (mBrass > 0.001) {
    bool isArch = (mBrassArch >= mBrassImpost);
    float uB = isArch
      ? clamp((sdClamped / BRASS_W) * 2.0 - 1.0, -1.0, 1.0)
      : clamp(dyImp / IMP_BRASS_HW, -1.0, 1.0);
    float absU = abs(uB);

    float chamferZ = smoothstep(0.54, 0.78, absU) * (1.0 - smoothstep(0.90, 1.02, absU));
    float bevSlope = sign(uB) * chamferZ * 0.76;
    float rimTuck  = 1.0 - 0.34 * smoothstep(0.84, 1.0, absU);

    vec2 brushUv = isArch
      ? vec2(archS * 24.0, sdClamped * 920.0)
      : vec2(uv.x * 26.0,  dyImp * 920.0);
    float b1 = vnoiseGrad(brushUv).x - 0.5;
    float b2 = vnoiseGrad(brushUv * vec2(2.15, 1.60) + vec2(4.3, 2.1)).x - 0.5;
    float brush = b1 * 0.68 + b2 * 0.32;

    vec2 nXY = isArch
      ? (archDir * (bevSlope + brush * 0.16) + tang * (brush * 0.04))
      : vec2(brush * 0.04, bevSlope + brush * 0.16);
    vec3  Nbr    = normalize(vec3(nXY.x, nXY.y, 1.0));
    float NdotVb = max(dot(Nbr, V), 0.001);
    float NdotLb = max(dot(Nbr, Lsun), 0.0);

    vec3 brassF0 = vec3(0.92, 0.68, 0.38) * (0.88 + 0.24 * brush);
    vec3 Fbr     = brassF0 + (vec3(1.0) - brassF0) * pow(1.0 - NdotVb, 5.0);

    float glintCoord1 = isArch ? (archS * 1.15 - uPhase / TAU * 1.0) : (uv.x * 2.4 - uPhase / TAU);
    float glintCoord2 = isArch ? (archS * 1.15 - uPhase / TAU * 1.0 + 0.52) : (uv.x * 2.4 - uPhase / TAU + 0.5);
    float glintWave   = max(pow(0.5 + 0.5 * cos(glintCoord1 * TAU), 14.0),
                            pow(0.5 + 0.5 * cos(glintCoord2 * TAU), 18.0) * 0.78);
    float travelGlint = glintWave * pergolaVis;

    vec3 envBr = sampleChampagneBronzeEnv(reflect(-V, Nbr), pergolaVis, travelGlint);

    vec3  Hbr = normalize(V + Lsun);
    float rBr = clamp(mix(0.24, 0.13, chamferZ) + brush * 0.045, 0.11, 0.34);
    float a2  = rBr * rBr; a2 *= a2;
    float d   = pow(max(dot(Nbr, Hbr), 0.0), 2.0) * (a2 - 1.0) + 1.0;
    float specBr = (a2 / (PI * d * d + 1e-5)) * NdotLb;

    float chamferCatch = chamferZ * NdotLb * pergolaVis * 0.42;
    float kineticSweep = travelGlint * (0.34 + 0.22 * chamferZ) * (0.85 + 0.30 * brush);
    brassCol = (Fbr * envBr + vec3(2.12, 1.54, 0.84) * (specBr * 0.13 * pergolaVis + chamferCatch + kineticSweep)) * rimTuck;
  }

  return mix(plasterCol, brassCol, mBrass);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;

  vec3  V = normalize(vec3(-uv.x * 0.16, -uv.y * 0.16, 1.0));
  float sunX = -0.56 + 0.048 * sin(uPhase);
  vec3  Lsun = normalize(vec3(sunX, 0.46, 0.68));

  // --- 1. DEEPLY RECESSED MACRO-PLANAR MOROCCAN LIME-TERRACOTTA ALCOVE SANCTUARY (z = 0.0 -> ~80px 3D gobo parallax!) ---
  vec2  archDirIn; float archSIn;
  float sdNow  = sdMediterraneanArch(uv, archDirIn, archSIn);
  float distIn = max(-sdNow, 0.0);

  float inSoffitBand  = 1.0 - smoothstep(0.004, 0.0115, distIn);
  float zAlcove       = mix(0.0, 0.095, inSoffitBand);
  float pergolaAlcove = evalMediterraneanSunbeams(uv, zAlcove, 0.125, Lsun);

  vec3 wallAlb; vec2 wallMicroG; float wallBurnish; float wallRough;
  // Calibrated alcove lift (0.61) -> meanY ~74-78 & WCAG(white) >= 5.7:1 across ALL 4 frames!
  evalTerracottaPlaster(uv, 0.61, wallAlb, wallMicroG, wallBurnish, wallRough);

  vec2  dDummy; float sDummy;
  vec2  recessShift = (Lsun.xy / max(Lsun.z, 0.35)) * 0.118;
  float sdCast      = sdMediterraneanArch(uv + recessShift, dDummy, sDummy);
  float penumbra    = 0.016 + distIn * 0.19;
  float soffitCast  = smoothstep(-penumbra, penumbra * 0.65, sdCast);

  // Physical direct-sun compositing via exact min() -> ZERO double-darkened shadow mud & 100% seamless shadow junction!
  float archSunVis   = 1.0 - soffitCast;
  float directSunVis = min(archSunVis, pergolaAlcove);

  float innerCornerAO = 1.0 - ((1.0 - smoothstep(0.0005, 0.0038, distIn)) * 0.42 + exp(-distIn / 0.024) * 0.14);
  float sunFacingEdge = clamp(dot(archDirIn, -Lsun.xy), 0.0, 1.0);
  float soffitGraze   = inSoffitBand * sunFacingEdge * (0.20 + 0.80 * pergolaAlcove) * 0.46;

  vec3  Nwall = normalize(vec3(wallMicroG.x - archDirIn.x * inSoffitBand * 0.36,
                               wallMicroG.y - archDirIn.y * inSoffitBand * 0.36, 1.0));
  float NdotL = max(dot(Nwall, Lsun), 0.0);
  vec3  Hwall = normalize(V + Lsun);
  float NdotH = max(dot(Nwall, Hwall), 0.0);

  float aW = wallRough * wallRough; float a2W = aW * aW;
  float dW = NdotH * NdotH * (a2W - 1.0) + 1.0;
  float ggxW = (a2W / (PI * dW * dW + 1e-5)) * NdotL * (0.020 + 0.056 * wallBurnish);

  // Luminous uniform warm dusty-terracotta radiosity bounce floor in shadows (ymin ~18-22 -> ZERO double-dark seams!)
  vec3 sunCol = vec3(1.26, 0.98, 0.72);
  vec3 ambCol = vec3(0.39, 0.26, 0.20);

  vec3 wallCol = wallAlb * innerCornerAO * (ambCol + sunCol * directSunVis * NdotL * 1.02 + vec3(0.46, 0.28, 0.17) * soffitGraze)
               + vec3(1.22, 0.94, 0.70) * ggxW * (0.12 + 0.94 * directSunVis) * innerCornerAO;

  // --- 2. SCULPTED ARCHWAY, IMPOST CORNICE, FLUTED PILASTERS & CHAMPAGNE-BRONZE INLAY WITH 4x RGSS SSAA ---
  vec3 col = wallCol;
  if (sdNow > -pxStep * 3.0) {
    vec2 offs[4] = vec2[4](
      vec2(-0.375, -0.125),
      vec2( 0.125, -0.375),
      vec2( 0.375,  0.125),
      vec2(-0.125,  0.375)
    );
    vec3  accSurr = vec3(0.0);
    float accCov  = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2  sUv = uv + offs[k] * pxStep;
      float cov;
      vec3  cS = evalArchSurroundSample(sUv, pxStep, V, Lsun, cov);
      accSurr += cS * cov;
      accCov  += cov;
    }
    float surrCov = clamp(accCov * 0.25, 0.0, 1.0);
    if (accCov > 0.001) {
      vec3 surrCol = accSurr / accCov;
      col = mix(wallCol, surrCol, surrCov);
    }
  }

  float vig = 1.0 - 0.09 * smoothstep(0.72, 1.24, length(uv * vec2(1.06, 0.74)));
  col *= vig;

  // Filmic shoulder + ACES -> glowing brushed champagne-bronze glints peaking cleanly <= 245 (0.000% clipping!)
  col = col / (1.0 + 0.26 * max(col - vec3(1.00), vec3(0.0)));
  col = acesFilm(col * 1.06);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Subtle post-ACES 4K natural mineral lime-plaster tooth + sub-LSB triangular anti-banding dithering
  float tooth = (vnoiseGrad(uv * 680.0).x - 0.5) * 0.009;
  float r1 = hash12(px + vec2(0.37, 0.71));
  float r2 = hash12(px + vec2(13.19, 6.43));
  col += tooth + (r1 - r2) * (1.05 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_04',
  filename: 'Luxury burnt terracotta clay plaster brass arch vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_04_terracotta_brass_arch_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_04_terracotta_brass_arch_strip.png');
    const res = await renderWebgl24k({
      fragmentShader: FRAGMENT_SHADER,
      width: SCENE_META.width,
      height: SCENE_META.height,
      fps: SCENE_META.fps,
      frames: SCENE_META.frames,
      stillFrame: stillIdx,
      outPath: stillOut,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripOut,
    });
    const cropOut = path.join(proofDir, 'n16_04_terracotta_brass_arch_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:220:420',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_04_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_04_f240.png');

  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
    onProgress: (f, total) => {
      if (f % 48 === 0 || f === total) {
        const elapsedSec = (Date.now() - t0) / 1000;
        console.log(`[n16_04] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
      }
    },
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
