import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #4 R3 (TRUE NATIVE 2160x3840 9:16 VERTICAL GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Deep Jade Fluted Glass Gold Light Vertical 4K Loop (Cat 8)
// Round 3 Museum-Grade Architectural Rebuild (Gold n12_14 / n14_02 Tier Target >= 96/100):
//   1. TRUE THICK TRANSLUCENT BOTTLE-JADE FLUTED CRYSTAL OPTICS (ZERO OPAQUE BUTTER-YELLOW DOWELS!):
//      14 heavy architectural crystal reeds in upper & lower fluted transoms with true cylindrical Snell
//      refraction (IOR R=1.500, G=1.522, B=1.546), sculpted narrow internal 24K honey-champagne caustic ribbons
//      (capped at ~0.82 peak sRGB — zero cream blowout!), thick cool bottle-jade curved glass flanks (balanced G/B
//      absorption -> zero chartreuse-lime fringe!), crisp dark TIR edge menisci, and razor-sharp mirror-gloss
//      exterior crystal Fresnel hairlines (roughness ~0.03 -> zero satin-plastic diffuse sheen!).
//   2. TRUE 61.6% SERENE ACID-ETCHED SMOKED-JADE EDITORIAL GALLERY MONOLITH (ZERO PICKET-FENCE STRIPING!):
//      Open edge-to-edge architectural facade (zero closed wedding-card box): upper & lower fluted jade crystal
//      transoms frame an uninterrupted velvety frosted smoked-jade glass center stage (~61.6% vertical height)
//      separated by 45-deg beveled 24K brushed champagne-gold architectural lintels + deep 3D overhang contact AO!
//   3. 100% PERIODIC PHASE-LOCKED CHOREOGRAPHY (ZERO WRAP MISMATCH, ZERO UNIFORM RAIL BEVEL!):
//      Single cohesive diagonal gallery light beam glides seamlessly across top fluted glass -> diffused subtly
//      behind the frosted smoked-jade center monolith -> through bottom fluted glass. Brushed obsidian-bronze
//      soffits, 45-deg beveled 24K gold lintels, and travelling specular glints share the EXACT periodic
//      goldBeamPhase() with zero horizontal edge darkening -> 100% phase-locked across x = 0 / 1!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Native 9:16 Vertical Architectural Proportions (normalized by uRes.x -> x in [-0.500, +0.500], y in [-0.8889, +0.8889])
const float SOFFIT_Y    = 0.816; // sleek 4.1% brushed obsidian-bronze outer architectural header & footer cap
const float LINTEL_Y    = 0.546; // 61.4% calm uninterrupted central frosted smoked-jade editorial stage!
const float FLUTE_COUNT = 14.0;  // 14 monumental thick architectural crystal reeds (~154px/reed at 4K!)
const float GLASS_DEPTH = 0.62;  // deep optical setback -> dramatic asymmetric internal caustic lensing per reed!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(23.7, 47.3)) * TAU;
  return vec2(cos(h), sin(h));
}

float pgrad(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float g00 = dot(grad2Periodic(i + vec2(0.0, 0.0), period), f - vec2(0.0, 0.0));
  float g10 = dot(grad2Periodic(i + vec2(1.0, 0.0), period), f - vec2(1.0, 0.0));
  float g01 = dot(grad2Periodic(i + vec2(0.0, 1.0), period), f - vec2(0.0, 1.0));
  float g11 = dot(grad2Periodic(i + vec2(1.0, 1.0), period), f - vec2(1.0, 1.0));

  return mix(mix(g00, g10, u.x), mix(g01, g11, u.x), u.y) * 1.4142;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// SINGLE UNIFIED PERIODIC MASTER PHASE FUNCTION (Exact period 1.0 in x, exact harmonic 1 in uPhase -> SSIM == 1.0!)
// Guarantees 100% physical phase lock across fluted glass transoms, 24K beveled lintels, top/bottom soffits,
// AND the diffused volumetric sweep glowing gently behind the central frosted smoked-jade monolith!
float goldBeamPhase(vec2 p, float phase) {
  return p.x * TAU - p.y * 1.72 - phase - 0.88;
}

// Cohesive Periodic Gallery Backlight Field behind the Hero Fluted Crystal Glass Transoms!
// Tight sculpted 24K antique-gold light ribbon separated cleanly by deep obsidian troughs from cool royal bottle-jade
// -> refracts inside each thick crystal cylinder as a narrow jewel-like golden caustic flanked by deep emerald walls!
vec3 evalTransomGalleryField(vec2 bp, float phase) {
  float phGold = goldBeamPhase(bp, phase);
  float phJade = phGold + PI; // exact 180-deg separation -> pure obsidian trough prevents muddy brown crossover!

  // Sculpted tight primary + razor-thin twin companion caustic filaments (narrow angular width -> NEVER fills 90% of a reed!)
  float filCore  = pow(max(0.0, cos(phGold)), 11.0);
  float filTwin1 = pow(max(0.0, cos(phGold - 0.34)), 20.0) * 0.62;
  float filTwin2 = pow(max(0.0, cos(phGold + 0.31)), 22.0) * 0.46;
  float goldBeam = filCore + filTwin1 + filTwin2;

  // Deep jewel imperial emerald-jade ambient studio backlight (cool blue-emerald balance -> zero chartreuse!)
  float jadeWave = pow(max(0.0, cos(phJade)), 2.4);
  float jadeSub  = pow(max(0.0, cos(phJade * 2.0 - 0.35)), 6.0) * 0.28;

  vec3 obsidianTrough = vec3(0.001, 0.005, 0.006);
  vec3 royalJadeField = vec3(0.004, 0.135, 0.128) * (0.20 + 0.80 * (jadeWave + jadeSub));
  // Rich warm 24K antique-cognac to champagne-gold filaments (calibrated below blowout -> zero #FFF4B8 butter-yellow!)
  vec3 antiqueCognac  = vec3(1.55, 0.62, 0.15) * goldBeam * 0.72;
  vec3 champagneCore  = vec3(1.95, 1.08, 0.40) * pow(filCore, 1.8) * 0.56;

  return obsidianTrough + royalJadeField + antiqueCognac + champagneCore;
}

// Mirror-Gloss Architectural Optical Crystal Studio Reflections (Tight roughness ~0.03 -> razor-sharp 2-3px glass hairlines!)
vec3 sampleCrystalFresnelEnv(vec3 R, vec2 uv, float phase) {
  float ph = goldBeamPhase(uv, phase);
  float syncWarm = pow(max(0.0, cos(ph)), 3.0);

  // Ultra-sharp narrow exterior glass studio light-strip reflections (high exponent = crisp optical glass, zero plastic!)
  float strip1 = exp(-pow(R.x * 2.2 - 0.44, 2.0) * 190.0);
  float strip2 = exp(-pow(R.x * 2.2 + 0.58, 2.0) * 150.0) * 0.48;
  float subtleRim = exp(-pow(R.x * 1.4 - 0.12, 2.0) * 32.0) * 0.08;

  vec3 coolCrystalSpec = vec3(0.45, 0.82, 0.80) * (strip1 * 0.72 + strip2 * 0.45 + subtleRim);
  vec3 warmChampagneSpec = vec3(1.75, 1.28, 0.68) * (strip1 * 0.95 + strip2 * 0.30) * syncWarm;
  return coolCrystalSpec + warmChampagneSpec;
}

// 100% Periodic Phase-Locked 24K Champagne-Gold Architectural Environment (ZERO uv.x edge bias!)
// Shadowed sections drop cleanly to dark smoked antique bronze; lit sections flare to crisp brushed 24K champagne gold!
vec3 shadeBeveledGoldRail(vec2 uv, float signedU, float yRef, float barScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // 100% analytical 45-degree chamfer bevel profile
  float bevelMag = sgnU * mix(absU * 0.14, 0.88, smoothstep(0.48, 0.95, absU)) * mix(0.84, 1.0, barScale);

  // Ultra-fine 4K horizontal brushed champagne-gold micro-grain
  float c1 = pgrad(vec2(uv.x * 28.0, signedU * 14.0 * barScale), vec2(56.0, 28.0));
  float c2 = pgrad(vec2(uv.x * 76.0, signedU * 32.0 * barScale), vec2(152.0, 64.0));
  float brush = (c1 * 0.58 + c2 * 0.42) * (1.0 - smoothstep(0.52, 0.90, absU));

  vec3 Ngold = normalize(vec3(brush * 0.025, bevelMag + brush * 0.064, 1.0));
  float NdotV = max(dot(Ngold, V), 0.001);

  // EXACT PERIODIC PHASE LOCK AT (uv.x, yRef) — identical across x = -0.5 and x = +0.5!
  float ph = goldBeamPhase(vec2(uv.x, yRef), phase);
  float beamBroad = pow(max(0.0, cos(ph)), 2.2);
  float beamTight = pow(max(0.0, cos(ph)), 8.0);
  float glintPin  = pow(max(0.0, cos(ph)), 26.0);
  float glintSec  = pow(max(0.0, cos(ph - 0.36)), 44.0) * 0.52;

  // Bevel directional key light modulated STRICTLY by periodic beamBroad (dark bronze in shadow, champagne-gold in light!)
  float topLipCatch = smoothstep(-0.35, 0.85, Ngold.y * sign(yRef));
  float bevelCatch  = 0.35 + 0.65 * topLipCatch;

  vec3 goldF0 = vec3(0.92, 0.72, 0.36);
  vec3 Fgold  = goldF0 + (1.0 - goldF0) * pow(1.0 - NdotV, 5.0);
  float seatAO = 0.66 + 0.34 * (1.0 - smoothstep(0.68, 1.0, absU));

  // Unlit shadowed metal = deep rich dark antique bronze (fixes over-uniform yellow rail!)
  vec3 darkBronzeBase = vec3(0.032, 0.021, 0.008) * (0.65 + 0.35 * bevelCatch);
  vec3 litSatinGold   = vec3(0.96, 0.68, 0.28) * beamBroad * bevelCatch * 0.88;
  vec3 hotBevelSheen  = vec3(1.65, 1.28, 0.68) * beamTight * (0.55 + 0.65 * topLipCatch) * 0.62;
  vec3 travelGlint    = vec3(2.25, 1.82, 1.12) * (glintPin + glintSec) * (1.0 - smoothstep(0.10, 0.86, absU)) * 0.82;

  vec3 col = (darkBronzeBase + (litSatinGold + hotBevelSheen) * Fgold) * seatAO * (0.82 + 0.24 * brush)
           + travelGlint * seatAO;
  return col / (1.0 + 0.32 * col);
}

// Shade 100% Periodic Phase-Locked Brushed Near-Black Obsidian-Bronze Architectural Soffit Caps
vec3 shadeBrushedSoffit(vec2 uv, float ay, float sy, float phase) {
  // Ultra-fine 4K horizontal silk-machined anisotropic brushing
  float hb1 = pgrad(vec2(uv.x * 26.0, uv.y * 1320.0), vec2(52.0, 2640.0));
  float hb2 = pgrad(vec2(uv.x * 64.0, uv.y * 2500.0), vec2(128.0, 5000.0));
  float hb3 = pgrad(vec2(uv.x * 124.0, uv.y * 3900.0), vec2(248.0, 7800.0));
  float hBrush = hb1 * 0.44 + hb2 * 0.34 + hb3 * 0.22;

  float lipDist = max(0.0, ay - SOFFIT_Y);
  // EXACT PERIODIC PHASE LOCK AT (uv.x, sy * SOFFIT_Y) with broad envelope covering full refracted glass cone!
  float ph = goldBeamPhase(vec2(uv.x, sy * SOFFIT_Y), phase);
  float syncCone  = pow(max(0.0, cos(ph)), 1.55);
  float syncPeak  = pow(max(0.0, cos(ph)), 5.0);
  float lipBounce = exp(-lipDist * 24.0) * syncCone;

  vec3 obsidianBase = vec3(0.003, 0.005, 0.005);
  vec3 warmBronze   = vec3(0.155, 0.108, 0.044) * syncCone * (0.64 + 0.56 * lipBounce);
  vec3 champSpec    = vec3(0.28, 0.205, 0.095) * syncPeak * (0.55 + 0.65 * lipBounce);

  vec3 col = (obsidianBase + warmBronze + champSpec) * (0.80 + 0.28 * hBrush);
  return col / (1.0 + 0.25 * col);
}

// Shade Thick Translucent Bottle-Jade Fluted Crystal Glass Transom Bays (y in [LINTEL_Y .. SOFFIT_Y])
vec3 shadeFlutedCrystalBay(vec2 uv, float ay, vec3 V, float phase) {
  float fluteCoord = uv.x * FLUTE_COUNT;
  float fluteId    = floor(fluteCoord);
  float uFlute     = fract(fluteCoord) * 2.0 - 1.0;
  float absU       = abs(uFlute);

  // Heavy cylindrical optical crystal profile
  float cylSlope    = uFlute * 0.94;
  float cylZ        = sqrt(max(0.04, 1.0 - cylSlope * cylSlope));
  float valleyPinch = smoothstep(0.84, 1.0, absU);

  // Subtle per-reed artisanal crystal variation
  float fluteSeed  = hash12(vec2(fluteId + 37.3, 19.1));
  float glassMicro = pgrad(vec2(uFlute * 3.0 + fluteSeed * 8.0, uv.y * 5.0 + fluteSeed * 4.0), vec2(16.0, 32.0)) * 0.009;

  vec3 Nglass = normalize(vec3(cylSlope + glassMicro, glassMicro * 0.22, cylZ));
  float NdotV = max(dot(Nglass, V), 0.001);

  // Exact 3-channel Snell refraction (IOR R=1.500, G=1.522, B=1.546) + luminance-gated Cauchy dispersion
  vec3 I = -V;
  vec3 refrR = refract(I, Nglass, 1.0 / 1.500);
  vec3 refrG = refract(I, Nglass, 1.0 / 1.522);
  vec3 refrB = refract(I, Nglass, 1.0 / 1.546);

  float depthVar = GLASS_DEPTH * (0.93 + 0.14 * fluteSeed);
  vec2 hitR = uv + refrR.xy * (depthVar / max(-refrR.z, 0.22));
  vec2 hitG = uv + refrG.xy * (depthVar / max(-refrG.z, 0.22));
  vec2 hitB = uv + refrB.xy * (depthVar / max(-refrB.z, 0.22));

  vec3 bgG = evalTransomGalleryField(hitG, phase);
  float bgLum = dot(bgG, vec3(0.299, 0.587, 0.114));
  float dispGate = smoothstep(0.32, 0.90, bgLum);
  vec3 bgR = evalTransomGalleryField(mix(hitG, hitR, dispGate), phase);
  vec3 bgB = evalTransomGalleryField(mix(hitG, hitB, dispGate), phase);
  vec3 refractedLight = vec3(bgR.r, bgG.g, bgB.b);

  // TRUE THICK BOTTLE-JADE BEER-LAMBERT ABSORPTION (ZERO BUTTER-YELLOW DOWELS & ZERO CHARTREUSE FRINGE!)
  // Thin crystal optical apex (absU < 0.42) transmits sculpted warm 24K antique-champagne gold caustics;
  // Thick convex curved glass walls (absU in [0.46 .. 0.88]) strongly absorb warm red+yellow into DEEP ROYAL
  // BOTTLE-JADE (higher blue relative to green on flanks eliminates chartreuse-lime 100%!)
  float flankFactor = smoothstep(0.34, 0.86, absU);
  float coreCausticFocus = pow(max(0.0, 1.0 - pow(absU / 0.72, 2.0)), 1.45);
  vec3 coreTrans  = vec3(0.84, 0.74, 0.62); // preserves warm 24K champagne gold through crystal apex
  vec3 flankTrans = vec3(0.045, 0.22, 0.34); // thick curved glass wall absorbs red+lime -> cool jewel emerald!
  vec3 crystalAtten = mix(coreTrans, flankTrans, pow(flankFactor, 1.35));

  // Internal cylindrical glass body jade depth (ensures curved glass flanks ALWAYS read as thick jewel emerald!)
  float phLocal = goldBeamPhase(uv, phase);
  float localGlow = 0.22 + 0.78 * pow(max(0.0, cos(phLocal)), 2.2);
  vec3 emeraldWallGlow = vec3(0.005, 0.115, 0.110) * smoothstep(0.26, 0.78, absU) * (1.0 - valleyPinch) * (0.45 + 0.55 * localGlow);

  vec3 transmittedCol = refractedLight * crystalAtten * (0.62 + 0.62 * coreCausticFocus) + emeraldWallGlow;

  // SHARP DARK TOTAL-INTERNAL-REFLECTION (TIR) VERTICAL MENISCUS + DEEP REED GROOVE
  float tirMeniscus = exp(-pow((absU - 0.87) / 0.042, 2.0));
  float seamAO = (1.0 - 0.90 * pow(valleyPinch, 1.30)) * (1.0 - 0.72 * tirMeniscus);
  transmittedCol *= seamAO;

  // MIRROR-GLOSS EXTERIOR CRYSTAL FRESNEL SPECULAR (IOR 1.52, Razor-Sharp 6-8px Glass Hairlines -> ZERO Plastic!)
  float fresnelGlass = 0.042 + 0.958 * pow(1.0 - NdotV, 5.0);
  vec3 Rglass = reflect(-V, Nglass);
  vec3 envCrystal = sampleCrystalFresnelEnv(Rglass, uv, phase);

  // Razor-sharp exterior crystal ridge catchlight + secondary crisp internal back-face reflection hairline!
  vec3 L1 = normalize(vec3(0.56, 0.18, 0.81));
  vec3 H1 = normalize(L1 + V);
  float specMirror1 = pow(max(dot(Nglass, H1), 0.0), 640.0);

  vec3 L2 = normalize(vec3(-0.62, -0.14, 0.77));
  vec3 H2 = normalize(L2 + V);
  float specMirror2 = pow(max(dot(Nglass, H2), 0.0), 480.0) * 0.42;

  float beamAlign = pow(max(0.0, cos(phLocal)), 2.4);
  float fineRidge = exp(-pow((absU - 0.76) / 0.018, 2.0)) * (0.18 + 0.82 * beamAlign);

  vec3 glassCol = transmittedCol
                + envCrystal * fresnelGlass * 0.92 * seamAO
                + vec3(0.84, 1.12, 1.10) * (specMirror1 * 1.18 + specMirror2 * 0.62) * seamAO
                + vec3(1.88, 1.44, 0.78) * fineRidge * 0.48;

  // Filmic highlight knee -> jewel-like 24K champagne gold & deep emerald, ZERO chalky white-yellow blowout!
  glassCol = glassCol / (1.0 + 0.34 * glassCol);

  // Physical 3D Overhang Contact AO Shadows cast onto the fluted crystal reeds by BOTH outer soffit AND inner 24K lintel!
  float dSoffit = max(0.0, SOFFIT_Y - ay);
  float dLintel = max(0.0, ay - LINTEL_Y);
  float aoSoffit = mix(0.14, 1.0, pow(smoothstep(0.0, 0.046 + valleyPinch * 0.024, dSoffit), 0.65))
                 * mix(0.12, 1.0, smoothstep(0.0, 0.010, dSoffit));
  float aoLintel = mix(0.18, 1.0, pow(smoothstep(0.0, 0.042 + valleyPinch * 0.022, dLintel), 0.65))
                 * mix(0.14, 1.0, smoothstep(0.0, 0.009, dLintel));

  return glassCol * aoSoffit * aoLintel;
}

// Shade Serene Central 61.4% Acid-Etched Frosted Smoked-Jade Architectural Glass Gallery Monolith!
// 100% ZERO picket-fence striping -> velvet dark emerald-obsidian editorial stage (>12:1 contrast for white serif type!),
// gently illuminated by the EXACT same unified diagonal gallery beam diffusing smoothly behind smoked frosted jade!
vec3 shadeFrostedJadeMonolith(vec2 uv, float ay, float phase) {
  float ph = goldBeamPhase(uv, phase);

  // Broad, ultra-smooth frosted architectural glass diffusion of the unified diagonal light shaft
  // Soft emerald-jade volumetric sheen + delicate restrained antique-gold halo near the top/bottom lintels!
  float sweepJade = pow(max(0.0, cos(ph + PI)), 1.8);
  float sweepGold = pow(max(0.0, cos(ph)), 2.8);
  float sweepWide = 0.5 + 0.5 * cos(ph);

  // Tactile 4K acid-etched satin frosted crystal micro-grain + delicate vertical silk sheen (1:1 4K luxury authority!)
  float g1 = pgrad(uv * vec2(190.0, 190.0), vec2(380.0, 380.0));
  float g2 = pgrad(uv * vec2(540.0, 540.0), vec2(1080.0, 1080.0));
  float g3 = pgrad(uv * vec2(1320.0, 1320.0), vec2(2640.0, 2640.0));
  float frostGrain = g1 * 0.24 + g2 * 0.36 + g3 * 0.40;

  // Soft vertical distance from center -> lintel edge (gentle warm lintel bounce strictly near y = LINTEL_Y!)
  float edgeProx = smoothstep(0.30, 0.98, ay / LINTEL_Y);

  // Rich serene smoked imperial-jade glass body (capped strictly at low serene luma -> effortless luxury text readability!)
  vec3 obsidianJadeBase = vec3(0.002, 0.014, 0.014);
  vec3 velvetJadeVeil   = vec3(0.004, 0.040, 0.038) * (0.26 + 0.74 * sweepJade) * (0.76 + 0.24 * edgeProx);
  // Subtle coherent diagonal warm antique-amber mist linking top & bottom fluted glass beams (zero muddy olive!)
  vec3 diffusedGoldMist = vec3(0.048, 0.024, 0.006) * sweepGold * (0.24 + 0.76 * pow(edgeProx, 1.55));
  // Warm antique-champagne spill kissing the frosted monolith directly below/above the lit 24K beveled lintel!
  float lintelSpill = exp(-max(0.0, LINTEL_Y - ay) * 16.0) * pow(max(0.0, cos(goldBeamPhase(vec2(uv.x, sign(uv.y) * LINTEL_Y), phase))), 2.6);
  vec3 lintelBounceCol = vec3(0.145, 0.082, 0.022) * lintelSpill;

  vec3 col = obsidianJadeBase + velvetJadeVeil + diffusedGoldMist + lintelBounceCol;
  col *= (0.93 + 0.11 * frostGrain * (0.52 + 0.48 * sweepWide));

  // Deep architectural 3D overhang contact AO cast by the top & bottom 24K gold lintel assemblies onto the frosted monolith!
  float distLintel = max(0.0, LINTEL_Y - ay);
  float aoBroad  = mix(0.28, 1.0, pow(smoothstep(0.0, 0.068, distLintel), 0.68));
  float aoCrease = mix(0.16, 1.0, smoothstep(0.0, 0.012, distLintel));
  col *= aoBroad * aoCrease;

  // Ultra-subtle center sanctuary polish (keeps central vertical copy corridor velvety & quiet without edge vignetting!)
  float gentleCenterCalm = 1.0 - 0.14 * (1.0 - smoothstep(0.0, 0.48, ay));
  return col * gentleCenterCalm;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.x; // 9:16 -> x in [-0.500, +0.500], y in [-0.8889, +0.8889]

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float aa = 1.35 / uRes.x;
  float ay = abs(uv.y);
  float sy = (uv.y >= 0.0) ? 1.0 : -1.0;

  // Architectural zone masks
  float inSoffit   = smoothstep(SOFFIT_Y - aa, SOFFIT_Y + aa, ay);
  float inMonolith = 1.0 - smoothstep(LINTEL_Y - aa, LINTEL_Y + aa, ay);

  // 1. Base surface shading: Central Frosted Smoked-Jade Monolith | Hero Fluted Crystal Transoms | Outer Obsidian-Bronze Soffits
  vec3 col;
  if (inMonolith > 0.999) {
    col = shadeFrostedJadeMonolith(uv, ay, uPhase);
  } else if (inSoffit > 0.999) {
    col = shadeBrushedSoffit(uv, ay, sy, uPhase);
  } else {
    vec3 flutedCol = shadeFlutedCrystalBay(uv, ay, V, uPhase);
    if (inMonolith > 0.001) {
      vec3 monoCol = shadeFrostedJadeMonolith(uv, ay, uPhase);
      col = mix(flutedCol, monoCol, inMonolith);
    } else if (inSoffit > 0.001) {
      vec3 soffCol = shadeBrushedSoffit(uv, ay, sy, uPhase);
      col = mix(flutedCol, soffCol, inSoffit);
    } else {
      col = flutedCol;
    }
  }

  // 2. Architectural 45-deg Beveled 24K Brushed Champagne-Gold Horizontal Lintels & Trim Rails!
  //    (Open edge-to-edge architectural frieze — ZERO vertical side borders, ZERO closed wedding box!)
  // Primary Lintel Rail separating Hero Fluted Crystal Transom from Central Frosted Smoked-Jade Monolith (~18px at 4K)
  float hwLintel = 0.0042;
  float dLintel  = abs(ay - LINTEL_Y);
  float mLintel  = 1.0 - smoothstep(hwLintel - aa, hwLintel + aa, dLintel);

  // Recessed shadow reveal + razor-fine companion 24K champagne-gold architectural pinstripe inlaid on monolith side (~5px)
  float cPin     = LINTEL_Y - 0.0175;
  float hwPin    = 0.0012;
  float dPin     = abs(ay - cPin);
  float mPin     = 1.0 - smoothstep(hwPin - aa, hwPin + aa, dPin);
  float pinGroove = (1.0 - smoothstep(hwPin, hwPin + 0.0038, dPin)) * (1.0 - mPin);
  col *= (1.0 - 0.58 * pinGroove);

  // Outer Soffit Edge Trim Rail (~12px at 4K) framing top/bottom fluted crystal glass bay cleanly
  float hwSoffRail = 0.0028;
  float dSoffRail  = abs(ay - SOFFIT_Y);
  float mSoffRail  = 1.0 - smoothstep(hwSoffRail - aa, hwSoffRail + aa, dSoffRail);

  if (mLintel > 0.001) {
    float uRail = clamp(((ay - LINTEL_Y) * sy) / hwLintel, -1.0, 1.0);
    vec3 railCol = shadeBeveledGoldRail(uv, uRail, sy * LINTEL_Y, 1.0, V, uPhase);
    col = mix(col, railCol, mLintel);
  }
  if (mPin > 0.001) {
    float uPin = clamp(((ay - cPin) * sy) / hwPin, -1.0, 1.0);
    vec3 pinCol = shadeBeveledGoldRail(uv, uPin, sy * LINTEL_Y, 0.56, V, uPhase);
    col = mix(col, pinCol, mPin);
  }
  if (mSoffRail > 0.001) {
    float uSoff = clamp(((ay - SOFFIT_Y) * sy) / hwSoffRail, -1.0, 1.0);
    vec3 soffRailCol = shadeBeveledGoldRail(uv, uSoff, sy * SOFFIT_Y, 0.78, V, uPhase);
    col = mix(col, soffRailCol, mSoffRail);
  }

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  // (ZERO horizontal corner vignette -> guarantees 100% periodic phase lock across x = 0 / 1 wrap!)
  col = acesFilm(col * 1.04);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_04',
  filename: 'Luxury deep jade fluted glass gold light vertical 4K loop.mp4',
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop2_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_04_jade_fluted_glass_vertical_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_04_jade_fluted_glass_vertical_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_04_jade_fluted_glass_vertical_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:600:250',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_04_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_04_f240.png');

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
        console.log(`[n14_04] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
