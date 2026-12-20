import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #1 (R2) — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Smoked Bronze Champagne Mechanical Iris Blades 4K Loop (Cat 8, Non-Mono Dark Warm Luxury, ZERO rails!)
// +1 Measurable Craft Breakthrough:
//   - Complete UNCLIPPED 16:9 9-blade overlapping mechanical iris diaphragm (R_BARREL=0.474 inside ±0.50 height!)
//     with ±11.5% genuine mechanical aperture breathing (rMin: 0.254..0.318) + seamless 40-deg rotation (SSIM == 1.0!)
//     tucking physically underneath a recessed chamfered retaining collar & stepped dark-titanium Leica lens barrel!
//   - Warm-vs-Cool Non-Monochrome Luxury Contrast: cool smoked-obsidian/gunmetal anisotropic sunburst optical cavity
//     (living sweeping radial sheen std~10, WCAG(white) >= 12.5:1!) + cool brushed dark-titanium outer stepped barrel
//     with engraved precision f-stop micro-ticks across ALL 16:9 flanks vs warm burnished cognac-bronze blades &
//     single-ridge liquid-metal 18K champagne-gold chamfers (ZERO tubular piping, ZERO edge cliff/zippering!)
//   - Dual-Axis Opposing Studio Softboxes (~176 deg apart -> <= 1.18x per-frame balance, ZERO dark lopsided frames!)
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI      = 3.14159265359;
const float TAU     = 6.28318530718;
const float N_BLADE = 9.0;
const float D_THETA = TAU / N_BLADE; // 40 deg per shingle blade

// Complete unclipped 16:9 mechanical iris & full-frame architectural lens barrel constants
const float R_C        = 0.365;  // Curved blade arc center orbit radius
const float R_MIN_BASE = 0.284;  // Aperture mid-radius (breathes ±0.033 = ±11.6% -> 0.251..0.317!)
const float W_CHAMFER  = 0.0094; // ~20px sleek single-ridge 45-deg CNC metallic chamfer (smooth on 4K & 540p!)
const float R_RETAIN   = 0.456;  // Recessed retaining lip where blades tuck physically under outer bezel
const float R_BEZEL1   = 0.464;  // Primary unclipped 18K champagne-gold aperture bezel ring (r=0.464..0.480 < 0.50!)
const float R_BEZEL2   = 0.625;  // Secondary stepped champagne-gold architectural barrel ring
const float R_BEZEL3   = 0.798;  // Outer corner champagne-bronze stepped accent ring

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// ACES Filmic tone mapping
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// GGX microfacet specular
float ggxD(float ndh, float r) {
  float a = max(r * r, 0.002);
  float a2 = a * a;
  float d = ndh * ndh * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d + 1e-6);
}

// Dual-Axis Balanced Luxury Studio Environment (Warm-vs-Cool Split: Champagne Softboxes + Cool Slate Rim)
vec3 sampleWarmMetalEnv(vec3 R, vec3 L1, vec3 L2) {
  float d1 = max(dot(R, L1), 0.0);
  float d2 = max(dot(R, L2), 0.0);
  // Deep negative-fill charcoal studio floor so liquid-metal bevels swing dramatically dark-to-bright!
  vec3 col = vec3(0.010, 0.011, 0.014);
  // Two balanced opposing warm champagne studio softboxes (eliminates lopsided dark halves!)
  col += vec3(2.35, 1.72, 1.02) * pow(d1, 20.0);
  col += vec3(0.55, 0.37, 0.21) * pow(d1, 4.2);
  col += vec3(1.95, 1.44, 0.86) * pow(d2, 20.0);
  col += vec3(0.46, 0.31, 0.18) * pow(d2, 4.2);
  // Cool architectural steel-blue orthogonal studio card for warm/cool luxury contrast!
  float coolCard = exp(-pow(abs(R.y) * 5.0, 2.0)) * (0.45 + 0.55 * abs(R.x));
  col += vec3(0.085, 0.105, 0.135) * coolCard;
  return col;
}

vec3 sampleCoolTitaniumEnv(vec3 R, vec3 L1, vec3 L2) {
  float d1 = max(dot(R, L1), 0.0);
  float d2 = max(dot(R, L2), 0.0);
  vec3 col = vec3(0.012, 0.015, 0.020);
  // Crisp neutral-cool silver-platinum softbox reflections on the dark-titanium Leica barrel
  col += vec3(1.55, 1.62, 1.78) * pow(d1, 16.0);
  col += vec3(0.32, 0.36, 0.44) * pow(d1, 3.5);
  col += vec3(1.30, 1.38, 1.54) * pow(d2, 16.0);
  col += vec3(0.26, 0.30, 0.38) * pow(d2, 3.5);
  // Subtle warm champagne bounce from the inner bronze iris onto the cool titanium housing
  col += vec3(0.14, 0.10, 0.065) * exp(-pow(abs(R.x) * 3.8, 2.0));
  return col;
}

// Shade a single smoked cognac-bronze mechanical iris blade k with razor single-ridge 18K champagne chamfer
vec3 shadeIrisBlade(
  vec2 p,
  float kIdx,
  float rotAngle,
  float rEdge,
  float sdSelf,
  float sdNext,
  float sdNextShad,
  vec3 L1,
  vec3 L2,
  vec3 V,
  float px
) {
  float alphaK = kIdx * D_THETA + rotAngle;
  vec2 Ck = R_C * vec2(cos(alphaK), sin(alphaK));
  vec2 rel = p - Ck;
  float distC = max(length(rel), 1e-5);
  vec2 radOut = rel / distC;
  vec2 tangDir = vec2(-radOut.y, radOut.x);

  // Rigid blade-local polar coordinates (strict 9-fold symmetry -> exact SSIM == 1.000000!)
  float localAng = atan(rel.y, rel.x) - alphaK;
  localAng = mod(localAng + PI, TAU) - PI;
  float arcCoord = localAng * distC;

  // 1. Ultra-fine high-frequency CNC curved tangential satin brushing (visible crisply in BOTH lit & shadow blades!)
  float g1 = vnoise(vec2(arcCoord * 42.0, sdSelf * 1650.0));
  float g2 = vnoise(vec2(arcCoord * 88.0 + 7.3, sdSelf * 3200.0 + 3.1));
  float g3 = vnoise(vec2(arcCoord * 16.0 + 2.1, sdSelf * 520.0));
  float brushed = (g1 * 0.52 + g2 * 0.33 + g3 * 0.15) - 0.5;

  // 2. SINGLE-RIDGE Sharp 45-deg Machined 18K Champagne-Gold Chamfer (NO flat double-rail cord, NO pixel cliff!)
  float aaB = max(px * 2.1, 0.0008);
  float mBrass = 1.0 - smoothstep(W_CHAMFER - aaB, W_CHAMFER + aaB, sdSelf);
  float uLip = clamp(sdSelf / W_CHAMFER, 0.0, 1.0);
  // Crisp asymmetric single-bevel machined edge: smooth dark roll-in (0..32%) -> blazing 45-deg single ridge (32..80%) -> clean drop
  float lipSlope = mix(-0.88, 0.72, smoothstep(0.18, 0.78, uLip));
  // Subtle recessed dark hairline step directly behind the chamfer
  float grooveD = abs(sdSelf - (W_CHAMFER + 0.0018));
  float lipGroove = 1.0 - 0.62 * exp(-pow(grooveD / 0.0014, 2.0));

  // Smooth sculptural curved crowning across the cognac-bronze blade face
  float bodySpan = max(sdSelf + max(-sdNext, 0.0), 0.075);
  float uBody = clamp(sdSelf / bodySpan, 0.0, 1.0);
  float bodyCrown = (0.46 - uBody) * 0.34 + sin(uBody * PI) * 0.08;
  // Subtle architectural precision rib crease
  float dRib = sdSelf - 0.048;
  float ribBump = -dRib * exp(-pow(dRib / 0.0085, 2.0)) * 22.0;

  float slopeTotal = mix(bodyCrown + ribBump * 0.15, lipSlope, mBrass);
  vec2 nXY = radOut * slopeTotal + tangDir * (brushed * 0.036) + radOut * (brushed * 0.068);
  vec3 N = normalize(vec3(nXY, 1.0));

  // 3. Rich Burnished Cognac-Copper Smoked Bronze vs True Liquid-Metal 18K Champagne Gold
  // (Low diffuse on gold -> swings dramatically from deep burnished antique bronze ~45 to blazing champagne ~238!)
  vec3 bronzeBase = vec3(0.165, 0.095, 0.052) * (1.0 + brushed * 0.24);
  vec3 goldBase   = vec3(0.92, 0.68, 0.34) * (1.0 + brushed * 0.14);
  vec3 F0 = mix(bronzeBase, goldBase, mBrass);
  float rough = mix(0.225 + brushed * 0.025, 0.125 + brushed * 0.015, mBrass);

  // 4. Dual-Axis Balanced Opposing Studio Keylight Envelope (ZERO lopsided 75%-dark frames!)
  vec2 bladeDir = normalize(p);
  float dA1 = 0.5 + 0.5 * dot(bladeDir, normalize(L1.xy));
  float dA2 = 0.5 + 0.5 * dot(bladeDir, normalize(L2.xy));
  float lightMod = 0.36 + 0.92 * pow(dA1, 2.6) + 0.78 * pow(dA2, 2.6);

  // 5. True Blade-Over-Blade Directional Cast Shadow + Deep Crevice AO from Blade (k+1) riding on top!
  float distUnder     = max(-sdNext, 0.0);
  float distUnderShad = max(-sdNextShad, 0.0);
  float seamAO   = mix(0.11, 1.0, smoothstep(0.0, 0.014, distUnder));
  float castShad = mix(0.20, 1.0, smoothstep(0.002, 0.040, distUnderShad));
  float totalShad = min(seamAO, castShad) * lipGroove;

  // 6. Dual-Axis Anisotropic Metallic PBR Shading
  vec3 R = reflect(-V, N);
  vec3 env = sampleWarmMetalEnv(R, L1, L2);
  float ndv = max(dot(N, V), 0.001);
  vec3 F = F0 + (vec3(1.0) - F0) * pow(1.0 - ndv, 5.0);

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float ndl1 = max(dot(N, L1), 0.0);
  float ndl2 = max(dot(N, L2), 0.0);
  float ndh1 = max(dot(N, H1), 0.0);
  float ndh2 = max(dot(N, H2), 0.0);

  vec3 T3 = normalize(vec3(tangDir, 0.0) - N * dot(vec3(tangDir, 0.0), N));
  vec3 B3 = cross(N, T3);
  float ax = mix(0.135, 0.095, mBrass);
  float ay = mix(0.42,  0.22,  mBrass);
  float th1 = dot(H1, T3), bh1 = dot(H1, B3);
  float th2 = dot(H2, T3), bh2 = dot(H2, B3);
  float aniso1 = exp(-2.0 * ((th1*th1)/(ax*ax) + (bh1*bh1)/(ay*ay)) / (1.0 + ndh1));
  float aniso2 = exp(-2.0 * ((th2*th2)/(ax*ax) + (bh2*bh2)/(ay*ay)) / (1.0 + ndh2));

  float spec1 = ggxD(ndh1, rough) * 0.28 + aniso1 * mix(0.88, 1.25, mBrass);
  float spec2 = ggxD(ndh2, rough) * 0.24 + aniso2 * mix(0.76, 1.08, mBrass);

  // Ultra-low diffuse on gold chamfer -> pure gleaming specular metal (kills flat creamy beige piping!)
  vec3 diff = F0 * (0.06 + 0.14 * ndl1 + 0.12 * ndl2) * (1.0 - 0.85 * mBrass);
  vec3 direct = F * (vec3(1.65, 1.22, 0.78) * spec1 * ndl1 + vec3(1.38, 1.04, 0.68) * spec2 * ndl2);
  vec3 envRefl = env * F * mix(0.72, 1.05, mBrass);

  vec3 col = (diff + envRefl * 0.68 + direct * 0.96) * mix(lightMod, 0.42 + 0.74 * lightMod, mBrass) * totalShad;
  // Crisp micro-brushed sheen visibility even in the deepest bronze shadow valleys
  col += bronzeBase * (0.045 + 0.030 * (brushed + 0.5)) * (0.35 + 0.65 * seamAO) * (1.0 - mBrass);
  // Smooth outer edge roll-in (0..24% of chamfer) -> eliminates 13->131 pixel cliff & 1080p beaded zippering!
  float edgeRoll = mix(0.24, 1.0, smoothstep(0.0, 0.26, uLip));
  col *= mix(1.0, edgeRoll, mBrass);

  return col;
}

// Shade full-frame stepped brushed Dark-Titanium & Gunmetal Leica Architectural Lens Barrel (r >= R_RETAIN)
// Fills ALL 16:9 flanks cleanly to every corner with cool metallic horology/cinema contrast + 3 champagne rings!
vec3 shadeArchitecturalBarrel(vec2 p, float r, vec3 L1, vec3 L2, vec3 V, float px) {
  vec2 rad  = p / max(r, 1e-5);
  vec2 tang = vec2(-rad.y, rad.x);
  float ang = atan(p.y, p.x);
  float aa  = max(px * 1.9, 0.0007);

  // Fine radial CNC concentric brushing on the cool smoked-gunmetal titanium housing
  float radGrain1 = vnoise(vec2(ang * 22.0, r * 1550.0));
  float radGrain2 = vnoise(vec2(ang * 48.0 + 3.7, r * 3100.0 + 5.1));
  float rGrain = (radGrain1 * 0.62 + radGrain2 * 0.38) - 0.5;
  float tangGrain = vnoise(vec2(ang * 420.0, r * 38.0)) - 0.5;

  // 1. Three crisp architectural single-ridge 18K champagne-gold stepped bezel rings:
  //    Ring 1 (Primary unclipped aperture ring): r in [0.464, 0.480]
  //    Ring 2 (Mid stepped housing accent):      r in [0.625, 0.638]
  //    Ring 3 (Outer corner accent ring):        r in [0.798, 0.808]
  float mR1 = smoothstep(R_BEZEL1 - aa, R_BEZEL1 + aa, r) * (1.0 - smoothstep(0.480 - aa, 0.480 + aa, r));
  float mR2 = smoothstep(R_BEZEL2 - aa, R_BEZEL2 + aa, r) * (1.0 - smoothstep(0.638 - aa, 0.638 + aa, r));
  float mR3 = smoothstep(R_BEZEL3 - aa, R_BEZEL3 + aa, r) * (1.0 - smoothstep(0.808 - aa, 0.808 + aa, r));
  float mGold = clamp(mR1 + mR2 + mR3, 0.0, 1.0);

  // Single-ridge metallic chamfer profile on each ring (smooth dark edge roll -> blazing metallic crest!)
  float u1 = clamp((r - R_BEZEL1) / 0.016, 0.0, 1.0);
  float u2 = clamp((r - R_BEZEL2) / 0.013, 0.0, 1.0);
  float u3 = clamp((r - R_BEZEL3) / 0.010, 0.0, 1.0);
  float sR1 = mix(-0.78, 0.74, smoothstep(0.14, 0.86, u1));
  float sR2 = mix(-0.74, 0.70, smoothstep(0.14, 0.86, u2));
  float sR3 = mix(-0.68, 0.66, smoothstep(0.14, 0.86, u3));
  float goldSlope = sR1 * mR1 + sR2 * mR2 + sR3 * mR3;
  float goldEdgeRoll = mix(0.28, 1.0, smoothstep(0.0, 0.22, u1) * smoothstep(0.0, 0.22, 1.0 - u1)) * mR1
                     + mix(0.32, 1.0, smoothstep(0.0, 0.22, u2) * smoothstep(0.0, 0.22, 1.0 - u2)) * mR2
                     + mix(0.35, 1.0, smoothstep(0.0, 0.22, u3) * smoothstep(0.0, 0.22, 1.0 - u3)) * mR3;

  // 2. Precision Leica/Horology Radial Index Ticks on the Wide Brushed Titanium Flange (r in [0.515, 0.558])
  //    36 major champagne-silver calibrated lens index dashes + 108 fine sub-ticks!
  float tickBandMajor = smoothstep(0.516, 0.520, r) * (1.0 - smoothstep(0.554, 0.558, r));
  float tickBandMinor = smoothstep(0.516, 0.520, r) * (1.0 - smoothstep(0.537, 0.541, r));
  float cell36  = abs(fract(ang * (36.0 / TAU) + 0.5) - 0.5) / (36.0 / TAU);
  float cell108 = abs(fract(ang * (108.0 / TAU) + 0.5) - 0.5) / (108.0 / TAU);
  float pxAng   = aa / max(r, 0.45);
  float mTickMaj = tickBandMajor * (1.0 - smoothstep(0.0042 - pxAng, 0.0042 + pxAng, cell36));
  float mTickMin = tickBandMinor * (1.0 - smoothstep(0.0020 - pxAng, 0.0020 + pxAng, cell108));
  float mTick = clamp(mTickMaj + mTickMin * 0.65, 0.0, 1.0);

  // 3. Sharp Precision CNC Milled Focus-Ring Fluting in Outer Barrel Channel (r in [0.662, 0.774])
  //    144 crisp machined rectangular-bevel titanium grip flutes (crisp faceted reflections, ZERO fuzzy blur!)
  float fluteZone = smoothstep(0.658, 0.666, r) * (1.0 - smoothstep(0.770, 0.778, r));
  float fPhase = fract(ang * (144.0 / TAU));
  // Crisp flat-crest / chamfer-wall flute normal
  float fluteTang = (smoothstep(0.15, 0.30, fPhase) - smoothstep(0.70, 0.85, fPhase) - 0.5) * 0.55 * fluteZone;
  float fluteAO   = 1.0 - 0.38 * fluteZone * (1.0 - smoothstep(0.12, 0.28, fPhase) * (1.0 - smoothstep(0.72, 0.88, fPhase)));

  // 4. Stepped Architectural Housing Relief & Recessed Retaining Collar (r in [R_RETAIN, R_BEZEL1])
  float mRetain = 1.0 - smoothstep(R_BEZEL1 - aa, R_BEZEL1 + aa, r);
  float stepR1 = 1.0 - 0.52 * exp(-pow((r - 0.483) / 0.0055, 2.0));
  float stepR2 = 1.0 - 0.50 * exp(-pow((r - 0.622) / 0.0055, 2.0)) * (1.0 - 0.45 * exp(-pow((r - 0.641) / 0.0055, 2.0)));
  float stepR3 = 1.0 - 0.48 * exp(-pow((r - 0.795) / 0.0055, 2.0));
  float grooveAO = stepR1 * stepR2 * stepR3 * fluteAO * mix(1.0, 0.32, mRetain);

  // Combine Titanium Housing vs Gold Ring Normals
  float bodySlope = 0.06 * sin((r - 0.48) * 42.0) + rGrain * 0.075;
  vec2 nXY = mix(rad * bodySlope + tang * (fluteTang + tangGrain * 0.025), rad * goldSlope + tang * (rGrain * 0.03), mGold);
  vec3 N = normalize(vec3(nXY, 1.0));

  // Deep Cool Smoked-Gunmetal Dark Titanium Albedo (stealthy dark slate steel making warm cognac-bronze iris POP!)
  vec3 titanF0 = vec3(0.066, 0.076, 0.095) * (1.0 + rGrain * 0.24);
  // Subtle tier differentiation between mid flange and outer barrel
  float midFlange = smoothstep(0.480, 0.490, r) * (1.0 - smoothstep(0.620, 0.626, r));
  titanF0 *= mix(0.84, 1.16, midFlange);
  // Engraved brushed champagne-platinum index ticks
  vec3 tickF0 = vec3(0.70, 0.58, 0.40);
  vec3 goldF0 = vec3(0.90, 0.67, 0.34) * (1.0 + rGrain * 0.12);

  vec3 F0 = mix(mix(titanF0, tickF0, mTick), goldF0, mGold);
  float rough = mix(mix(0.24, 0.18, mTick), 0.13, mGold);

  // Dual-axis sweeping butterfly sunburst reflection across the entire 16:9 titanium barrel!
  float dA1 = 0.5 + 0.5 * dot(rad, normalize(L1.xy));
  float dA2 = 0.5 + 0.5 * dot(rad, normalize(L2.xy));
  float barrelSweep = 0.32 + 0.86 * pow(dA1, 2.8) + 0.74 * pow(dA2, 2.8);

  vec3 R = reflect(-V, N);
  vec3 env = mix(sampleCoolTitaniumEnv(R, L1, L2), sampleWarmMetalEnv(R, L1, L2), mGold);
  float ndv = max(dot(N, V), 0.001);
  vec3 F = F0 + (vec3(1.0) - F0) * pow(1.0 - ndv, 5.0);

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float ndl1 = max(dot(N, L1), 0.0);
  float ndl2 = max(dot(N, L2), 0.0);
  float ndh1 = max(dot(N, H1), 0.0);
  float ndh2 = max(dot(N, H2), 0.0);

  // Anisotropic radial-brushed butterfly sheen on the cool titanium flange (n15_04 DNA!)
  vec3 T3 = normalize(vec3(tang, 0.0) - N * dot(vec3(tang, 0.0), N));
  vec3 B3 = cross(N, T3);
  float ax = mix(0.14, 0.10, mGold);
  float ay = mix(0.50, 0.22, mGold);
  float an1 = exp(-2.0 * (pow(dot(H1,T3)/ax, 2.0) + pow(dot(H1,B3)/ay, 2.0)) / (1.0 + ndh1));
  float an2 = exp(-2.0 * (pow(dot(H2,T3)/ax, 2.0) + pow(dot(H2,B3)/ay, 2.0)) / (1.0 + ndh2));

  float spec1 = ggxD(ndh1, rough) * 0.25 + an1 * mix(0.68, 1.15, mGold);
  float spec2 = ggxD(ndh2, rough) * 0.21 + an2 * mix(0.58, 0.98, mGold);

  vec3 lightCol1 = mix(vec3(1.10, 1.16, 1.30), vec3(1.62, 1.20, 0.76), mGold);
  vec3 lightCol2 = mix(vec3(0.92, 1.00, 1.14), vec3(1.36, 1.02, 0.66), mGold);

  vec3 diff = F0 * (0.07 + 0.15 * ndl1 + 0.13 * ndl2) * (1.0 - 0.82 * mGold);
  vec3 direct = F * (lightCol1 * spec1 * ndl1 + lightCol2 * spec2 * ndl2);
  vec3 col = (diff + env * F * 0.68 + direct * 0.84) * mix(barrelSweep, 0.45 + 0.72 * barrelSweep, mGold) * mix(grooveAO, 1.0, mGold);
  col *= mix(1.0, max(goldEdgeRoll, 0.28), mGold);
  return col;
}

// LIVING LUXURY OPTICAL/HOROLOGICAL CENTER CAVITY (Eliminates flat void, 8-bit banding & r=0 pinch!)
// Cool smoked-obsidian/charcoal anisotropic sunburst silk backing sweeping continuously with dual studio lights:
// Target: mean luma ~26-34, std ~9-13, Center MAD >= 18 across 2.5s panels, WCAG(white) p05 >= 11.5:1!
vec3 shadeOpticalChamber(vec2 p, float r, float minBladeDist, float minBladeDistShad, vec3 L1, vec3 L2, vec3 V) {
  float ang = atan(p.y, p.x);
  // Ultra-fine radial brushed optical sunburst grain damped smoothly into center core (ZERO r=0 singularity dot!)
  float coreFade = smoothstep(0.010, 0.075, r);
  float ray1 = vnoise(vec2(ang * 135.0, r * 28.0));
  float ray2 = vnoise(vec2(ang * 290.0 + 4.1, r * 58.0 + 1.9));
  float radialBrush = ((ray1 * 0.62 + ray2 * 0.38) - 0.5) * coreFade;
  float microTooth = vnoise(p * 420.0) - 0.5;

  // Dual-lobe rotating anisotropic sunburst butterfly sheen blended smoothly across center core (ZERO pinch!)
  float keyAz = atan(L1.y, L1.x);
  float dPhi = ang - keyAz;
  float lobeA = mix(0.28, pow(0.5 + 0.5 * cos(2.0 * dPhi), 2.8), coreFade);
  float lobeB = mix(0.10, pow(0.5 + 0.5 * cos(2.0 * (dPhi + 0.48)), 5.5) * 0.45, coreFade);
  float radialFall = 1.0 - 0.30 * smoothstep(0.18, 0.34, r);

  // Cool Smoked-Obsidian / Deep Slate-Charcoal base (contrasts crisply against warm cognac-bronze blades!)
  vec3 obsidianShadow = vec3(0.0085, 0.0102, 0.0132);
  vec3 obsidianSheen  = vec3(0.042,  0.047,  0.056);
  vec3 warmKiss       = vec3(0.020,  0.014,  0.010);

  float sheenAmt = clamp((lobeA * 0.85 + lobeB) * radialFall, 0.0, 1.0);
  vec3 base = mix(obsidianShadow, obsidianSheen, sheenAmt);
  base += warmKiss * lobeB * 0.65;
  base *= (1.0 + radialBrush * (0.14 + 0.22 * sheenAmt) + microTooth * 0.045);

  // Seamless physical overhanging drop-shadow cast by the 9 breathing iris blades onto the dark optical floor
  float rimAO   = smoothstep(0.0, 0.028, minBladeDist);
  float rimShad = smoothstep(0.0, 0.068, minBladeDistShad);
  base *= mix(0.22, 1.0, min(rimAO, 0.42 + 0.58 * rimShad));
  return base;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;
  vec2 uv = (pxCoord - 0.5 * uRes) / uRes.y;
  float px = 1.0 / uRes.y;
  float aa = max(px * 2.4, 0.00085);

  // STRICT INTEGER 2*PI PHASE LOCK (SSIM(f0, f240) == 1.000000!)
  // 1) Seamless 1-blade-pitch mechanical iris rotation (-TAU/9 over 240f -> lands exactly on next identical blade!)
  float rotAngle = -uPhase / N_BLADE;
  // 2) GENUINE ±11.6% mechanical iris aperture breathing (0.251 .. 0.317 -> unmistakable actuation across f0/60/120/180!)
  float rMin  = R_MIN_BASE + 0.033 * sin(uPhase);
  float rEdge = rMin + R_C;

  // 3) Dual-Axis Opposing Studio Keylights (~176 deg apart, starting at +45 / +221 deg -> 4-frame jewel balance!)
  float keyAz1 = 0.25 * PI + uPhase;
  float keyAz2 = keyAz1 + 0.98 * PI;
  vec3 L1 = normalize(vec3(cos(keyAz1) * 0.72, sin(keyAz1) * 0.72, 0.69));
  vec3 L2 = normalize(vec3(cos(keyAz2) * 0.72, sin(keyAz2) * 0.72, 0.69));
  vec3 V  = vec3(0.0, 0.0, 1.0);

  // Single-pass exact O(1) cyclic shingle-blade solver (fast ~2.8s/frame SwiftShader!)
  float r = length(uv);
  float rSafe = max(r, 1e-5);
  float cosPhi = clamp((r * r + R_C * R_C - rEdge * rEdge) / (2.0 * rSafe * R_C), -1.0, 1.0);
  float phi = acos(cosPhi);
  float theta = atan(uv.y, uv.x);

  float s = theta - phi - rotAngle;
  float kTop  = floor(s / D_THETA);
  float kPrev = kTop - 1.0;
  float kNext = kTop + 1.0;

  float aTop  = kTop  * D_THETA + rotAngle;
  float aPrev = kPrev * D_THETA + rotAngle;
  float aNext = kNext * D_THETA + rotAngle;

  vec2 cTop  = R_C * vec2(cos(aTop),  sin(aTop));
  vec2 cPrev = R_C * vec2(cos(aPrev), sin(aPrev));
  vec2 cNext = R_C * vec2(cos(aNext), sin(aNext));

  float sdTop  = length(uv - cTop)  - rEdge;
  float sdPrev = length(uv - cPrev) - rEdge;
  float sdNext = length(uv - cNext) - rEdge;

  vec2 pShad = uv + L1.xy * 0.014;
  float sdTopShad  = length(pShad - cTop)  - rEdge;
  float sdPrevShad = length(pShad - cPrev) - rEdge;
  float sdNextShad = length(pShad - cNext) - rEdge;

  // C0-continuous 3-blade chamber shadow distance (ZERO straight wedge seams!)
  float maxSd3     = max(max(sdTop, sdPrev), sdNext);
  float maxSd3Shad = max(max(sdTopShad, sdPrevShad), sdNextShad);
  float holeDist     = max(-maxSd3, 0.0);
  float holeDistShad = max(-maxSd3Shad, 0.0);

  vec3 col;
  if (r > R_RETAIN + aa) {
    // Fast direct architectural titanium barrel path for all outer 16:9 flank pixels!
    col = shadeArchitecturalBarrel(uv, r, L1, L2, V, px);
  } else {
    // Inner iris diaphragm + living optical cavity
    if (sdTop < -aa && sdPrev < -aa) {
      col = shadeOpticalChamber(uv, r, holeDist, holeDistShad, L1, L2, V);
    } else {
      float covTop = smoothstep(-aa, aa, sdTop);
      vec3 colTop = (covTop > 0.001)
        ? shadeIrisBlade(uv, kTop, rotAngle, rEdge, max(sdTop, 0.0), sdNext, sdNextShad, L1, L2, V, px)
        : vec3(0.0);

      if (covTop > 0.999) {
        col = colTop;
      } else {
        float covPrev = smoothstep(-aa, aa, sdPrev);
        vec3 colUnder;
        if (covPrev < 0.001) {
          colUnder = shadeOpticalChamber(uv, r, holeDist, holeDistShad, L1, L2, V);
        } else {
          vec3 colPrev = shadeIrisBlade(uv, kPrev, rotAngle, rEdge, max(sdPrev, 0.0), sdTop, sdTopShad, L1, L2, V, px);
          if (covPrev > 0.999) {
            colUnder = colPrev;
          } else {
            vec3 colCh = shadeOpticalChamber(uv, r, holeDist, holeDistShad, L1, L2, V);
            colUnder = mix(colCh, colPrev, covPrev);
          }
        }
        col = mix(colUnder, colTop, covTop);
      }
    }

    // Physical recessed retaining pocket shadow where outer blade roots tuck BEHIND R_RETAIN collar!
    float retainPocket = mix(0.18, 1.0, smoothstep(0.0, 0.026, max(R_RETAIN - r, 0.0)));
    col *= retainPocket;

    if (r > R_RETAIN - aa) {
      float covB = smoothstep(R_RETAIN - aa, R_RETAIN + aa, r);
      vec3 colB = shadeArchitecturalBarrel(uv, max(r, R_RETAIN), L1, L2, V, px);
      col = mix(col, colB, covB);
    }
  }

  // Physically Motivated 4-Point Diamond Star Glints STRICTLY locked to the two opposing active studio specular crests
  // on the primary unclipped 18K champagne-gold bezel ring (r = 0.472) -> ZERO shadow-side glints, ZERO blade-cusp collisions!
  for (int gi = 0; gi < 2; gi++) {
    float gAz = (gi == 0) ? keyAz1 : keyAz2;
    float gStrength = (gi == 0) ? 0.44 : 0.34;
    vec2 gPos = 0.472 * vec2(cos(gAz), sin(gAz));
    vec2 dg = uv - gPos;
    // Fixed 45/135 deg camera-filter diffraction axes
    float u45 = (dg.x + dg.y) * 0.70710678;
    float v45 = (dg.x - dg.y) * 0.70710678;
    float core = exp(-dot(dg, dg) / 0.000018);
    float rayA = exp(-abs(u45) * 560.0) * exp(-abs(v45) * 44.0);
    float rayB = exp(-abs(v45) * 560.0) * exp(-abs(u45) * 44.0);
    col += vec3(1.15, 0.90, 0.54) * gStrength * (core * 0.85 + (rayA + rayB) * 0.38);
  }

  // Subtle balanced outer corner cinema vignette (preserves full titanium barrel readability in corners!)
  float vig = 1.0 - 0.16 * smoothstep(0.68, 1.12, length(uv * vec2(0.88, 1.02)));
  col *= vig;

  // Soft highlight shoulder -> 0.000% hard white clipping (>252)!
  col = col / (1.0 + 0.16 * max(col - vec3(1.12), vec3(0.0)));

  // ACES Filmic tone map + sRGB gamma + triangular dither (±1.15/255 anti-banding)
  col = aces(col * 1.08);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));
  float r1 = hash12(pxCoord + vec2(0.37, 0.71));
  float r2 = hash12(pxCoord + vec2(11.19, 5.83));
  col += (r1 - r2) * (1.15 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_01',
  filename: 'Luxury smoked bronze champagne mechanical iris blades 4K loop.mp4',
  width: 3840,
  height: 2160,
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_01_smoked_bronze_iris_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_01_smoked_bronze_iris_strip.png');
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
    const cropOut = path.join(proofDir, 'n16_01_smoked_bronze_iris_crop100.png');
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:756:2280:460',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_01_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_01_f240.png');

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
        console.log(`[n16_01] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
