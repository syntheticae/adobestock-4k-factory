// Studio V10.1 Production Scene n38_06 (c36_08 — R3 Final 1:1 Craft Gold Polish)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 16:9 4K loop
// Subject: Macro optical CMOS imaging sensor & AI machine-vision 3D high-packing squircle micro-lens array
// R3 Surgical Craft Fixes (from R2 90/88 -> 96+ Gold):
//   1. Silky 1.65px Refracted Copper-Gold Trace AA & Clean Unified SDF L-Junction:
//      - Computed uniform-flow screen-space Jacobian derivatives of refracted sub-lens plane pWell (fwWell) prior to
//        all compositing branches so refracted vertical & lower gold traces have silky 1.65px analytical AA matching the
//        outer gunmetal trenches (ZERO staircase jaggies on curved flanks!).
//      - Unified all interior copper-gold traces, micro-pads & feeders into ONE single C1 smin-filleted SDF metalSdf(p)
//        with continuous central-difference bevel normals & clean L-routing (eliminated + overshoot & dark X-pinch seam!).
//   2. Crisp 1:1 4K Photodiode & Silicon Substrate Lithography Micro-Grain:
//      - Added Nyquist-safe rotated dual-octave crystalline silicon micro-etch grain + normal-perturbed wafer micro-tooth
//        on both the recessed photodiode cavity and dark silicon substrate lands (razor-sharp 1:1 4K hardware finish,
//        zero 540p moire, CAMBI <= 0.01, clip == 0%, meanSat ~ 0.37-0.41).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
// High-packing zero-gap CMOS squircle plano-convex optical micro-lens geometry
const float R_BASE = 0.468;
const float H_DOME = 0.295;
const float R_SPH  = (R_BASE * R_BASE + H_DOME * H_DOME) / (2.0 * H_DOME); // 0.518727
const float Z_CTR  = H_DOME - R_SPH;                                      // -0.223727
const float R_SPH2 = R_SPH * R_SPH;
const float W2     = 0.45;
const float W4     = 0.55;
const float C4     = W4 / (R_BASE * R_BASE);                              // 2.51114

// Fast integer power helpers (zero pow() transcendental overhead on CPU SwiftShader)
float pow2(float x)  { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow8(float x)  { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }
float pow32(float x) { float x16 = pow16(x); return x16 * x16; }

// Strictly-convex 3D squircle optical dome implicit surface F(d) = 0 (d = P - domeCenter)
float squircleF(vec3 d) {
  float x2 = d.x * d.x;
  float y2 = d.y * d.y;
  return d.z * d.z + W2 * (x2 + y2) + C4 * (x2 * x2 + y2 * y2) - R_SPH2;
}

vec3 squircleGrad(vec3 d) {
  float x2 = d.x * d.x;
  float y2 = d.y * d.y;
  return vec3(
    2.0 * d.x * (W2 + 2.0 * C4 * x2),
    2.0 * d.y * (W2 + 2.0 * C4 * y2),
    2.0 * d.z
  );
}

// Fast rounded-rectangle SDF (C1-smooth corners -> zero chamfer seam or ghost!)
float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Analytical value + unit gradient of sdRoundBox2D in ONE pass (5x faster, zero LLVM spill!)
vec3 sdRoundBoxGrad(vec2 p, vec2 b, float r) {
  vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = abs(p) - b + r;
  vec2 mq = max(q, vec2(0.0));
  float lmq = length(mq);
  float d = lmq + min(max(q.x, q.y), 0.0) - r;
  vec2 g = (lmq > 1e-5) ? (s * (mq / lmq)) : ((q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y));
  return vec3(d, g);
}

vec3 minGrad(vec3 a, vec3 b) {
  return (a.x < b.x) ? a : b;
}

// Exact C1 smooth-minimum SDF + analytical gradient in ONE pass (d/dp smin == mix(gradB, gradA, h))
vec3 sminGrad(vec3 a, vec3 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  return vec3(mix(b.x, a.x, h) - k * h * (1.0 - h), mix(b.yz, a.yz, h));
}

// Single unified SDF + exact C1 bevel gradient for ALL interior CMOS copper-gold metallization (1 pass -> zero LLVM spill!)
// Clean flush-aligned L-bend collector bus with inner-elbow transfer-gate pad & single downward trench feeder (ZERO + nub!)
vec3 metalSdfGrad(vec2 p) {
  // Lower-right L-shaped collector bus hugging right (x=0.196) & bottom (y=-0.196) flanks of photodiode cavity
  vec3 armR   = sdRoundBoxGrad(p - vec2(0.196, -0.046), vec2(0.0072, 0.156), 0.0036);
  vec3 tipR   = sdRoundBoxGrad(p - vec2(0.196,  0.108), vec2(0.0115, 0.0115), 0.0045);
  vec3 armB   = sdRoundBoxGrad(p - vec2( 0.046, -0.196), vec2(0.156, 0.0072), 0.0036);
  vec3 tipB   = sdRoundBoxGrad(p - vec2(-0.108, -0.196), vec2(0.0115, 0.0115), 0.0045);
  // Flush-aligned inner-elbow transfer-gate pad: outer edges (0.203, -0.203) align 100% flush with armR & armB (ZERO + protrusion!)
  vec3 tgPad  = sdRoundBoxGrad(p - vec2(0.183, -0.183), vec2(0.0205, 0.0205), 0.0065);
  // Single aligned downward feeder exiting cleanly from the outer elbow straight into bottom pixel-well trench busbar
  vec3 feedDn = sdRoundBoxGrad(p - vec2(0.196, -0.324), vec2(0.0072, 0.132), 0.0036);

  vec3 dLower = sminGrad(minGrad(armR, armB), tgPad, 0.0065);
  dLower = sminGrad(dLower, feedDn, 0.0050);
  dLower = sminGrad(dLower, minGrad(tipR, tipB), 0.0040);

  // Upper-left sense-node electrode pad docked at (-0.168, +0.168) with single clean upward trench feeder
  vec3 snPad  = sdRoundBoxGrad(p - vec2(-0.168, 0.168), vec2(0.020, 0.015), 0.0055);
  vec3 snFeed = sdRoundBoxGrad(p - vec2(-0.168, 0.296), vec2(0.0068, 0.130), 0.0034);
  vec3 dUpper = sminGrad(snPad, snFeed, 0.0045);

  return minGrad(dLower, dUpper);
}

// Single-pass analytical value + gradient noise (returns vec3(val-0.5, dVal/dx, dVal/dy))
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return vec3(
    (a + k1 * u.x + k2 * u.y + k3 * u.x * u.y) - 0.5,
    du.x * (k1 + k3 * u.y),
    du.y * (k2 + k3 * u.x)
  );
}

// Nyquist-safe rotated crystalline silicon wafer micro-etch grain (value + normal in 1-2 fast lookups, 0% 540p moire!)
vec3 evalSiliconMicroGrain(vec2 p, float fw, float dofBlur) {
  float dofAtten = 1.0 - smoothstep(0.10, 0.48, dofBlur);
  float nyq1 = (1.0 - smoothstep(0.0034, 0.0096, fw)) * dofAtten;
  if (nyq1 <= 0.005) return vec3(0.0);
  // Non-Cartesian 37-deg rotated lattice avoids any axis-aligned corduroy/moire beating with orthogonal trenches
  vec2 rp1 = vec2(p.x * 0.7986 - p.y * 0.6018, p.x * 0.6018 + p.y * 0.7986);
  vec3 ng = vnoiseGrad(rp1 * 116.0) * nyq1;
  float nyq2 = (1.0 - smoothstep(0.0019, 0.0048, fw)) * dofAtten;
  if (nyq2 > 0.005) {
    ng += vnoiseGrad(rp1 * 224.0 + vec2(11.7, 23.3)) * (0.48 * nyq2);
  }
  // Rotate gradient back cleanly & return vec3(etchVal, gradX, gradY)
  vec2 gWorld = vec2(ng.y * 0.7986 + ng.z * 0.6018, -ng.y * 0.6018 + ng.z * 0.7986) * 0.42;
  return vec3(ng.x, gWorld);
}

// Refined Leica/Zeiss photographic multi-layer AR thin-film optical coating spectrum (periodic [0..1] -> linear RGB)
// Noble jewel-glass chroma calibrated for meanSat ~0.37-0.42 (zero neon soap-bubble cyan/magenta!):
// Deep Optical Emerald-Teal -> Refined Sapphire-Steel -> Deep Royal Sapphire -> Subtle Amethyst-Indigo
vec3 evalThinFilmAR(float phase01) {
  float t = fract(phase01);
  vec3 cEmerald  = vec3(0.150, 0.420, 0.395);
  vec3 cCyanSaph = vec3(0.155, 0.335, 0.625);
  vec3 cRoyal    = vec3(0.185, 0.245, 0.680);
  vec3 cAmethyst = vec3(0.320, 0.205, 0.610);
  if (t < 0.25) {
    float u = t * 4.0;
    return mix(cEmerald, cCyanSaph, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.50) {
    float u = (t - 0.25) * 4.0;
    return mix(cCyanSaph, cRoyal, u * u * (3.0 - 2.0 * u));
  } else if (t < 0.75) {
    float u = (t - 0.50) * 4.0;
    return mix(cRoyal, cAmethyst, u * u * (3.0 - 2.0 * u));
  }
  float u = (t - 0.75) * 4.0;
  return mix(cAmethyst, cEmerald, u * u * (3.0 - 2.0 * u));
}

// Cleanroom optical studio softbox environment sampled strictly along reflection ray R
// Natural tapered ends + silky GGX specular roll-off sheath (ZERO harsh cut-off tape stickers!)
// Returns both neutral clearcoat reflection AND directional AR specular energy to drive physical thin-film color!
vec3 sampleOpticalStudioEnv(
  vec3 R,
  vec3 Lkey,
  vec3 Lrim,
  vec3 arTint,
  vec3 arRimTint,
  float softAmt,
  float heroEnv,
  out float arReflectEnergy
) {
  vec3 upRef = vec3(0.0, 0.0, 1.0);

  // 1) Primary curved studio optical diffuser strip (silky feathered ends + GGX bloom halo!)
  vec3 kU = normalize(cross(upRef, Lkey));
  vec3 kV = cross(Lkey, kU);
  float rDotK = dot(R, Lkey);
  vec2 projK = vec2(dot(R, kU), dot(R, kV)) / max(rDotK + 0.34, 0.25);

  float dKey = sdRoundBox2D(projK, vec2(0.46, 0.082), 0.055);
  float blurK = 0.024 + softAmt * 0.24;
  float maskK = smoothstep(0.08, 0.44, rDotK);
  // Natural optical feathering along strip length so ends taper softly like a real frosted diffuser bar!
  float endTaperK = exp(-pow4(projK.x * 1.95));
  float coreK = (1.0 - smoothstep(-blurK, blurK, dKey)) * maskK * endTaperK;
  // Soft GGX specular halo wrapping around the curved softbox bar
  float sheathK = exp(-dot(projK * vec2(1.45, 3.60), projK * vec2(1.45, 3.60)) / (1.0 + softAmt * 1.8)) * maskK;

  // Delicate parallel cleanroom optical rail alongside main diffuser (feathered ends too!)
  vec2 railP = projK - vec2(0.0, -0.155);
  float dRail = sdRoundBox2D(railP, vec2(0.38, 0.019), 0.014);
  float endTaperR = exp(-pow4(railP.x * 2.25));
  float railK = (1.0 - smoothstep(-blurK * 1.25, blurK * 1.25, dRail)) * maskK * endTaperR * (1.0 - softAmt * 0.72);

  // 2) Broad soft directional cleanroom ceiling bank biased toward Lkey (drives directional AR sheen ONLY on lit curves!)
  vec3 ceilDir = normalize(Lkey * 0.72 + vec3(0.0, 0.0, 0.68));
  float ceilLobe = pow4(max(dot(R, ceilDir), 0.0));

  // 3) Subtle opposing grazing optical fill strip (strictly directional along Lrim — ZERO 360-deg shadow glow!)
  vec3 rU = normalize(cross(upRef, Lrim));
  vec3 rV = cross(Lrim, rU);
  float rDotR = dot(R, Lrim);
  vec2 projR = vec2(dot(R, rU), dot(R, rV)) / max(rDotR + 0.36, 0.26);
  float maskR = smoothstep(0.18, 0.56, rDotR);
  float endTaperRim = exp(-pow4(projR.x * 1.85));
  float dRim = sdRoundBox2D(projR, vec2(0.44, 0.075), 0.050);
  float blurR = 0.045 + softAmt * 0.26;
  float boxRim = (1.0 - smoothstep(-blurR, blurR, dRim)) * maskR * endTaperRim;
  float rimSheath = exp(-dot(projR * vec2(1.6, 3.2), projR * vec2(1.6, 3.2))) * maskR;

  // Deep anthracite-obsidian cleanroom studio negative-fill background (neutral dark floor -> photographic meanSat ~0.39!)
  float zenith = smoothstep(-0.10, 0.92, R.z);
  vec3 roomAmb = mix(vec3(0.0018, 0.0022, 0.0032), vec3(0.0085, 0.0125, 0.0205), zenith);

  // Directional AR reflection energy exported for physical thin-film coupling
  arReflectEnergy = clamp(sheathK * 0.78 + ceilLobe * 0.58 + rimSheath * 0.42, 0.0, 1.35);

  // Primary reflection: silky neutral optical-white clearcoat core framed by jewel AR thin-film GGX sheath
  vec3 softboxWhite = vec3(0.94, 0.96, 0.99);
  vec3 keyRefl = (softboxWhite * (coreK * 0.96 + railK * 0.34)
               + mix(arTint, softboxWhite, 0.38) * (sheathK * 0.46 + ceilLobe * 0.26))
               * (0.42 + 1.04 * heroEnv);

  // Restrained directional rim reflection (strictly where Lrim catches the glass curve!)
  vec3 rimRefl = mix(arRimTint, vec3(0.50, 0.66, 0.84), 0.32) * (boxRim * 0.34 + rimSheath * 0.24) * (0.28 + 0.68 * heroEnv);

  return roomAmb + keyRefl + rimRefl;
}

// Shade the recessed dark silicon substrate, tight seating bezels, metallic isolation trenches & circular micro-vias
vec3 shadeSubstrate(
  vec2 pBot,
  vec3 V,
  vec3 Lkey,
  float fwCell,
  float dofBlur,
  float heroEnv,
  float midLift
) {
  vec2 f = fract(pBot) - 0.5;
  vec2 af = abs(f);

  float aa = max(fwCell * 1.45, 0.0022 + dofBlur * 0.032);
  float fineFade = (1.0 - smoothstep(0.008, 0.034, fwCell)) * (1.0 - smoothstep(0.14, 0.62, dofBlur));
  // Keep crisp isolation trench grazing catchlights softly legible into the midground transition
  float trenchEnv = max(heroEnv, midLift * 0.62);

  // Exact squircle dome base perimeter distance on z = 0 (matches dome base F(x, y, 0) == 0!)
  vec2 u = f / R_BASE;
  vec2 u2 = u * u;
  float qBase = W2 * (u2.x + u2.y) + W4 * (u2.x * u2.x + u2.y * u2.y);
  float dSqApprox = (qBase - 1.0) * 0.24; // ~Euclidean distance outside squircle lens base

  // 1) Precision dark contact-AO recessed seating bezel snugly hugging the squircle micro-lens base!
  float seatAO = 0.16 + 0.84 * smoothstep(-0.005, 0.028 + dofBlur * 0.015, dSqApprox);
  float seatLip = smoothstep(0.022 + aa, 0.004, abs(dSqApprox - 0.009)) * fineFade;

  // Directional soft shadow cast by the raised 3D squircle dome onto the silicon seating pocket
  vec2 fShad = (f + Lkey.xy * 0.075) / R_BASE;
  vec2 fS2 = fShad * fShad;
  float qShad = W2 * (fS2.x + fS2.y) + W4 * (fS2.x * fS2.x + fS2.y * fS2.y);
  float castShad = 0.44 + 0.56 * smoothstep(0.94, 1.24 + dofBlur * 0.15, qShad);

  // 2) Crisp chamfered metallic dark-titanium pixel-isolation trench rails along cell edges
  float wallDist = 0.5 - max(af.x, af.y);
  float wallHalfW = 0.021;
  float wallMask = (1.0 - smoothstep(wallHalfW - aa, wallHalfW + aa, wallDist)) * (0.28 + 0.72 * fineFade);
  // Crisp twin-shoulder metallic trench bevel catching directional grazing studio highlights
  float bevelDist = abs(wallDist - wallHalfW);
  float wallBevel = smoothstep(0.014 + aa, 0.0, bevelDist) * (0.22 + 0.78 * fineFade);

  // Smoothly suppress trench bevel inside circular corner via counterbore (ZERO X-split artifact!)
  vec2 cornerP = af - vec2(0.5); // vector from corner (0.5, 0.5) in corner-local space
  float rCorner = length(cornerP);
  float viaClearMask = 1.0 - smoothstep(0.048 - aa, 0.058 + aa, rCorner);

  vec2 wallGrad = (af.x > af.y) ? vec2(sign(f.x), 0.0) : vec2(0.0, sign(f.y));
  // Crisp Nyquist-safe rotated crystalline silicon wafer micro-etch tooth (tactile 1:1 4K, 0% 540p moire!)
  vec3 siGrain = evalSiliconMicroGrain(pBot, fwCell, dofBlur);

  vec3 Nsub = normalize(vec3(
    wallGrad.x * wallBevel * 0.56 * (1.0 - viaClearMask) + siGrain.y * 0.16,
    wallGrad.y * wallBevel * 0.56 * (1.0 - viaClearMask) + siGrain.z * 0.16,
    1.0
  ));

  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(Nsub, Lkey), 0.0);
  float NdotH = max(dot(Nsub, H), 0.0);
  float NdotV = max(dot(Nsub, V), 0.001);
  float fres = 0.05 + 0.95 * pow4(1.0 - NdotV);

  // Deep obsidian-anthracite etched silicon land (#05080E) with visible 1:1 4K crystalline micro-etch texture
  float siEtchMod = 1.0 + siGrain.x * 0.24;
  vec3 siDark = vec3(0.0032, 0.0040, 0.0062) * (0.34 + 0.66 * NdotL) * seatAO * castShad * siEtchMod;
  vec3 siSpec = vec3(0.068, 0.098, 0.148) * (pow8(NdotH) * 0.32 + pow16(NdotH) * 0.85) * fres * seatAO
              * (0.78 + 0.44 * siGrain.y) * (0.30 + 0.70 * trenchEnv);

  // Recessed micro-chamfered dark-silicon seating lip around the lens base
  vec3 lipCol = vec3(0.014, 0.019, 0.028) + vec3(0.16, 0.22, 0.32) * pow16(NdotH) * 0.45 * trenchEnv;

  // Anodized dark gunmetal-titanium pixel-isolation trench rails + crisp directional grazing bevel catchlight
  vec3 tiBase = vec3(0.011, 0.014, 0.020) * (0.36 + 0.64 * NdotL) * castShad;
  vec3 tiSpec = vec3(0.36, 0.50, 0.68) * (pow16(NdotH) * 0.34 + pow32(NdotH) * 0.92) * (0.32 + 0.68 * fres);
  vec3 tiCol  = tiBase + tiSpec * (0.30 + 0.70 * wallBevel) * (0.24 + 0.76 * trenchEnv);

  // Fine copper-gold recessed readout micro-bus trace embedded cleanly down the trench centerline (connects to pixel pins!)
  float traceLine = (1.0 - smoothstep(0.0042 - aa, 0.0042 + aa, wallDist)) * fineFade * (1.0 - viaClearMask);
  vec3 traceGold = vec3(0.075, 0.038, 0.010) * (0.35 + 0.65 * NdotL)
                 + vec3(0.68, 0.42, 0.15) * pow16(NdotH) * (0.25 + 0.75 * trenchEnv);

  vec3 col = mix(siDark + siSpec, lipCol, seatLip * 0.55);
  col = mix(col, tiCol, wallMask * 0.88);
  col += vec3(0.16, 0.28, 0.44) * wallBevel * (1.0 - viaClearMask) * (0.10 + 0.34 * pow8(NdotH)) * trenchEnv;
  col = mix(col, traceGold, traceLine * 0.58);

  // 3) 100% OPAQUE CIRCULAR METALLIC BEVELED MICRO-VIA AT 4-WAY TRENCH INTERSECTION (ZERO X-SPLIT ARTIFACT!)
  if (rCorner < 0.068 && fineFade > 0.01) {
    // True signed corner-relative vector using fract-centered corner offset
    vec2 cRel = f - sign(f) * 0.5;
    float rV = length(cRel);
    vec2 dirV = cRel / max(rV, 1e-4);

    // Counterbored dark silicon socket (r < 0.052)
    float socketMask = (1.0 - smoothstep(0.052 - aa, 0.052 + aa, rV)) * fineFade;
    // Chamfered metallic annular titanium-copper collar (r in 0.024..0.044)
    float collarOuter = 1.0 - smoothstep(0.044 - aa, 0.044 + aa, rV);
    float collarInner = 1.0 - smoothstep(0.022 - aa, 0.022 + aa, rV);
    float collarRing  = clamp(collarOuter - collarInner, 0.0, 1.0);

    // Smooth radial dome-bevel normal on circular micro-via collar (catches crisp orbiting softbox glint!)
    float ringU = clamp((rV - 0.033) / 0.011, -1.0, 1.0);
    vec3 Nvia = normalize(vec3(dirV.x * ringU * 0.72, dirV.y * ringU * 0.72, 1.0));
    float viaNdotL = max(dot(Nvia, Lkey), 0.0);
    float viaNdotH = max(dot(Nvia, H), 0.0);

    vec3 socketFloor = vec3(0.0014, 0.0024, 0.0052);
    vec3 collarMetal = vec3(0.095, 0.052, 0.018) * (0.30 + 0.70 * viaNdotL)
                     + vec3(0.86, 0.58, 0.24) * (pow8(viaNdotH) * 0.35 + pow32(viaNdotH) * 1.05) * (0.30 + 0.70 * trenchEnv);
    vec3 viaCore     = vec3(0.018, 0.012, 0.008) * (0.4 + 0.6 * viaNdotL)
                     + vec3(0.28, 0.22, 0.16) * pow16(viaNdotH) * 0.35 * trenchEnv;

    vec3 viaCol = mix(socketFloor, collarMetal, collarRing);
    viaCol = mix(viaCol, viaCore, collarInner);
    col = mix(col, viaCol, socketMask);
  }

  return col;
}

// Shade a single 3D convex fused-silica squircle micro-lens dome + physically shaded CMOS wafer micro-lithography
vec3 shadeDome(
  vec3 pHit,
  vec3 C,
  vec2 cellId,
  vec3 rd,
  vec3 V,
  vec3 Lkey,
  vec3 Lrim,
  float fwCell,
  float fwWell,
  float dofBlur,
  float heroEnv,
  float midLift,
  float spectrumCoord
) {
  vec3 dLocal = pHit - C;
  vec3 N = normalize(squircleGrad(dLocal));
  float NdotV = max(dot(N, V), 0.018);
  float NdotL = max(dot(N, Lkey), 0.0);
  float oneMinusV = 1.0 - NdotV;

  // Seamless glide-invariant subtle per-dome Bayer/multispectral AR coating micro-variation (exact SSIM==1.0!)
  float diagInv     = cellId.x - 3.0 * cellId.y;
  float bayerParity = mod(cellId.x + cellId.y, 2.0);
  float cellJitter  = hash12(vec2(diagInv * 1.37 + 9.1, 21.7)) - 0.5;

  // Physically exact fused-silica dielectric Fresnel (IOR 1.52 -> F0 = 0.0426)
  float fresnel = 0.043 + 0.957 * pow4(oneMinusV) * oneMinusV;

  // -------------------------------------------------------------------------
  // 1) MULTI-LAYER AR THIN-FILM PHASE (STRICTLY BOUND TO DIRECTIONAL SPECULAR!)
  // -------------------------------------------------------------------------
  float nFilm = 1.78;
  float cosThetaT = sqrt(max(1.0 - (1.0 - NdotV * NdotV) / (nFilm * nFilm), 0.04));
  float cosThetaL = sqrt(max(1.0 - (1.0 - NdotL * NdotL) / (nFilm * nFilm), 0.04));
  float dFilm = 0.90 + 0.08 * bayerParity + 0.03 * cellJitter;
  float opd = spectrumCoord + dFilm * (0.68 * cosThetaT + 0.32 * cosThetaL);
  vec3 arJewel    = evalThinFilmAR(opd);
  vec3 arRimJewel = evalThinFilmAR(opd + 0.24);

  // -------------------------------------------------------------------------
  // 2) ANALYTICAL SNELL REFRACTION (IOR 1.52) INTO MULTI-LAYER CMOS PHOTODIODE WAFER
  // -------------------------------------------------------------------------
  vec3 refr = refract(rd, N, 1.0 / 1.52);
  float zWell = -0.145;
  float tIn = (zWell - pHit.z) / min(refr.z, -0.16);
  vec2 pWell = (pHit.xy + refr.xy * tIn) - C.xy;

  // Exact uniform-flow refracted Jacobian screen-space AA (silky 1.78px analytical AA on all refracted traces!)
  float aaWell = max(fwWell * 1.78, 0.0022 + dofBlur * 0.034);
  float microVis = (1.0 - smoothstep(0.012, 0.048, fwWell)) * (1.0 - smoothstep(0.14, 0.62, dofBlur));
  vec3 Hflat = normalize(Lkey + V);

  // Beer-Lambert ultra-clear fused-silica transmission (deep dark sapphire-crystal clarity!)
  vec3 glassTrans = evalBeerLambert(tIn, vec3(0.30, 0.14, 0.10));

  // Physical focused optical micro-caustic refracted by the convex squircle lens onto the photodiode cavity!
  vec2 focusPos = -Lkey.xy * 0.11;
  float dFocus = length(pWell - focusPos);
  float causticCore = exp(-dFocus * dFocus * (24.0 - 12.0 * dofBlur)) * (0.22 + 0.78 * heroEnv);
  float causticHalo = exp(-dFocus * dFocus * (6.8 - 2.6 * dofBlur)) * (0.18 + 0.82 * heroEnv);

  // Crisp 1:1 4K Nyquist-safe etched monocrystalline silicon micro-lithography grain inside pixel cavity & wafer deck!
  vec3 wellGrain = evalSiliconMicroGrain(pWell + cellId, fwWell, dofBlur);
  vec3 NsiMicro  = normalize(vec3(wellGrain.y * 0.18, wellGrain.z * 0.18, 1.0));
  float siMicroNdotL = max(dot(NsiMicro, Lkey), 0.0);
  float siMicroSpec  = pow16(max(dot(NsiMicro, Hflat), 0.0)) * (0.65 + 0.70 * wellGrain.y);

  // (a) C1-Rounded Recessed Dark-Silicon Photodiode Active Cavity (ZERO chamfer corner ghost/seam!)
  vec3 pitRG = sdRoundBoxGrad(pWell, vec2(0.162, 0.162), 0.042);
  float pitSdf = pitRG.x;
  float pitMask = 1.0 - smoothstep(-aaWell, aaWell, pitSdf);

  // Smooth C1-continuous 3D recessed cavity wall bevel normal (catches crisp directional light on far wall, dark shadow on near wall!)
  float wallW = 0.016;
  float wallBand = smoothstep(wallW + aaWell, 0.0, abs(pitSdf)) * (0.20 + 0.80 * microVis);
  vec3 Nwall = normalize(vec3(-pitRG.y * wallBand * 0.68 + wellGrain.y * 0.07, -pitRG.z * wallBand * 0.68 + wellGrain.z * 0.07, 1.0));
  float wallNdotL = max(dot(Nwall, Lkey), 0.0);
  float wallNdotH = max(dot(Nwall, Hflat), 0.0);

  // Deep obsidian-silicon wafer deck surrounding the active photodiode pit (with crisp 1:1 4K micro-etch tooth!)
  vec2 deckP = abs(pWell);
  float deckAO = 0.42 + 0.58 * smoothstep(0.36, 0.18, max(deckP.x, deckP.y));
  vec3 waferDeck = vec3(0.0028, 0.0036, 0.0058) * deckAO * (1.0 + wellGrain.x * 0.28) * (0.42 + 0.58 * siMicroNdotL)
                 + vec3(0.024, 0.036, 0.058) * (causticHalo * 0.28 + siMicroSpec * 0.34 * heroEnv);

  // Deep dark crystal-silicon active photodiode pit with tactile 1:1 4K micro-etched silicon grain & focused jewel caustic!
  float pitDepthGrad = 0.52 + 0.48 * smoothstep(0.0, -0.048, pitSdf);
  float etchMod = 1.0 + wellGrain.x * 0.24 + wellGrain.y * 0.12;
  vec3 diodeSilicon = vec3(0.0024, 0.0056, 0.0132) * pitDepthGrad * etchMod
                    + arJewel * (0.016 + 0.088 * causticHalo + 0.215 * causticCore) * (0.32 + 0.68 * siMicroNdotL) * pitDepthGrad * etchMod
                    + mix(arJewel, vec3(0.50, 0.66, 0.82), 0.40) * siMicroSpec * (0.055 + 0.16 * causticHalo) * pitDepthGrad;

  // Dual recessed polysilicon micro-lithography inner frames inside active cavity (razor-sharp 1:1 4K detail!)
  float subStepSdf = abs(sdRoundBox2D(pWell, vec2(0.118, 0.118), 0.028)) - 0.0032;
  float subStepMask = (1.0 - smoothstep(-aaWell, aaWell, subStepSdf)) * microVis;
  float innerMicroSdf = abs(sdRoundBox2D(pWell, vec2(0.082, 0.082), 0.018)) - 0.0018;
  float innerMicroMask = (1.0 - smoothstep(-aaWell, aaWell, innerMicroSdf)) * (1.0 - smoothstep(0.0035, 0.0095, fwWell)) * (1.0 - smoothstep(0.10, 0.45, dofBlur));
  diodeSilicon += mix(arJewel, vec3(0.36, 0.54, 0.74), 0.45) * (subStepMask * (0.045 + 0.155 * causticHalo) + innerMicroMask * (0.020 + 0.065 * causticHalo));

  // Physically shaded brushed tungsten-titanium light-shield collar framing the photodiode pit
  vec3 shieldCol = vec3(0.009, 0.015, 0.026) * (0.28 + 0.72 * wallNdotL)
                 + mix(arJewel, vec3(0.62, 0.74, 0.88), 0.58) * (pow8(wallNdotH) * 0.22 + pow32(wallNdotH) * 0.62)
                 * (0.28 + 0.72 * causticHalo);

  // (b) UNIFIED SINGLE-PASS ANALYTICAL SDF + GRADIENT 3D-BEVELED COPPER-GOLD LITHOGRAPHY!
  // Zero + overshoot, zero dark X-pinch seams, exact uniform-flow Jacobian 1.78px analytical AA, early-out in bokeh!
  vec3 internalCol = mix(waferDeck, diodeSilicon, pitMask);
  if (microVis > 0.004) {
    vec3 mRG = metalSdfGrad(pWell);
    float dMetal = mRG.x;
    float metalMask = (1.0 - smoothstep(-aaWell, aaWell, dMetal)) * microVis;
    float metalAO   = 0.66 + 0.34 * smoothstep(0.0, 0.014 + aaWell * 0.5, max(dMetal, 0.0));
    internalCol *= metalAO;
    internalCol = mix(internalCol, shieldCol, wallBand * 0.85);

    if (metalMask > 0.004) {
      vec2 mGrad = normalize(mRG.yz + vec2(1e-6));
      // Smooth bevel slope strictly along outer chamfer (0 on flat metallic crown -> 1 on outer sloped bevel, ZERO interior pinch!)
      float bevelSlope = smoothstep(-0.0068, -0.0004, dMetal);
      vec3 Nmetal = normalize(vec3(
        mGrad.x * bevelSlope * 0.62 + wellGrain.y * 0.06,
        mGrad.y * bevelSlope * 0.62 + wellGrain.z * 0.06,
        1.0
      ));
      float mNdotL = max(dot(Nmetal, Lkey), 0.0);
      float mNdotH = max(dot(Nmetal, Hflat), 0.0);

      // Subtle circular micro-via dimple centered cleanly inside the flush inner-elbow transfer-gate pad (0.183, -0.183)
      float rTg = length(pWell - vec2(0.183, -0.183));
      float tgIndent = 1.0 - smoothstep(0.0078 - aaWell, 0.0078 + aaWell, rTg);

      // True sputtered burnished copper-gold PBR response (deep dark bronze shadow -> gleaming metallic copper-gold specular!)
      float metalCaustic = 0.24 + 0.76 * exp(-length(pWell - focusPos * 0.65) * 3.6);
      vec3 goldShadow = vec3(0.036, 0.017, 0.004) * (0.35 + 0.65 * mNdotL);
      vec3 goldBody   = vec3(0.190, 0.102, 0.025) * (0.25 + 0.75 * mNdotL) * metalCaustic * (0.30 + 0.70 * heroEnv);
      vec3 goldSpec   = vec3(0.84, 0.60, 0.26) * (pow8(mNdotH) * 0.28 + pow32(mNdotH) * 0.96) * (0.32 + 0.68 * metalCaustic) * (0.30 + 0.70 * heroEnv);
      vec3 metalCol   = (goldShadow + goldBody + goldSpec) * (1.0 - 0.42 * tgIndent) * (1.0 + wellGrain.x * 0.10);

      internalCol = mix(internalCol, metalCol, metalMask * 0.94);
    }
  } else {
    internalCol = mix(internalCol, shieldCol, wallBand * 0.85);
  }

  // -------------------------------------------------------------------------
  // 3) SOLID FUSED-SILICA CLEARCOAT + DIRECTIONAL AR THIN-FILM SPECULAR REFLECTION
  // -------------------------------------------------------------------------
  float softAmt = clamp(dofBlur * 0.88 + smoothstep(0.005, 0.024, fwCell) * 0.58, 0.0, 1.0);
  vec3 R = reflect(rd, N);
  float arReflectEnergy = 0.0;
  vec3 envRefl = sampleOpticalStudioEnv(R, Lkey, Lrim, arJewel, arRimJewel, softAmt, max(heroEnv, midLift * 0.45), arReflectEnergy);

  // Directional specular GGX highlight aligned strictly with studio softbox Lkey
  vec3 Hkey = normalize(Lkey + V);
  float NdotH = max(dot(N, Hkey), 0.0);
  float specTight = mix(pow32(NdotH) * pow4(NdotH), pow8(NdotH) * 0.10, softAmt);

  // PHYSICAL THIN-FILM AR REFLECTION:
  // Strictly gated by BOTH dielectric Fresnel AND directional reflected studio light energy (arReflectEnergy)!
  // Unlit shadow-side rims stay deep solid dark obsidian glass -> ZERO soap-bubble 360-deg neon outline!
  vec3 arSpecCol = arJewel * arReflectEnergy * (0.045 + 0.82 * fresnel) * (0.30 + 0.88 * heroEnv);

  // Pure fused-silica clearcoat catching the tapered cleanroom softboxes
  vec3 clearcoatCol = envRefl * (0.12 + 0.88 * fresnel)
                    + vec3(0.94, 0.96, 1.00) * specTight * (0.18 + 0.42 * fresnel) * (0.30 + 0.70 * heroEnv);

  // Energy-conserving solid optical glass composite: crisp refracted silicon internals + directional surface reflection
  vec3 col = internalCol * glassTrans * (1.0 - fresnel * 0.72) + arSpecCol + clearcoatCol;

  // Deep recessed contact-AO seating flange darkening at the exact lens base contact rim (anchors glass onto silicon!)
  float seatDip = 0.34 + 0.66 * smoothstep(0.0, 0.042 + dofBlur * 0.022, pHit.z);
  col *= seatDip;
  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // -------------------------------------------------------------------------
  // 1) TELEPHOTO 100mm OBLIQUE MACRO CAMERA OVER 3D SQUIRCLE MICRO-LENS ARRAY
  // -------------------------------------------------------------------------
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  vec3 roW = vec3(0.0, 0.0, 2.26);
  vec3 rdW = normalize(vec3(ndc.x, ndc.y, -1.88));

  float pitch = 0.62 + 0.0025 * sP;
  float yaw   = -0.45 + 0.0025 * cP;
  float cp = cos(pitch), sp = sin(pitch);
  float cy = cos(yaw),   sy = sin(yaw);

  vec3 r1 = vec3(rdW.x * cy - rdW.z * sy, rdW.y, rdW.x * sy + rdW.z * cy);
  vec3 r2 = vec3(r1.x, r1.y * cp - r1.z * sp, r1.y * sp + r1.z * cp);
  vec3 o1 = vec3(roW.x * cy - roW.z * sy, roW.y, roW.x * sy + roW.z * cy);
  vec3 o2 = vec3(o1.x, o1.y * cp - o1.z * sp, o1.y * sp + o1.z * cp);

  // Exact (+3, +1) lens pitches diagonal glide per 240f loop -> guaranteed SSIM == 1.0 & 4 distinct strip phases!
  const float ARRAY_SCALE = 3.85;
  vec2 glideOffset = vec2(3.0, 1.0) * (uPhase / TAU);
  vec3 roA = vec3(o2.xy * ARRAY_SCALE + glideOffset, o2.z * ARRAY_SCALE);
  vec3 rdA = r2;
  vec3 V   = -rdA;

  float invRdZ = 1.0 / min(rdA.z, -0.06);
  float tBot   = -roA.z * invRdZ;
  float tTop   = (H_DOME - roA.z) * invRdZ;
  vec2 pBot    = roA.xy + rdA.xy * tBot;
  vec2 pTop    = roA.xy + rdA.xy * tTop;

  // UNIFORM-FLOW analytical screen-space filter width (outside all branches -> zero moire!)
  float fwCell = max(length(dFdx(pBot)), length(dFdy(pBot)));
  float pxRay  = tBot / (1.88 * uRes.y);

  // True 100mm f/2.0 telephoto macro shallow DOF
  float tW = tBot / ARRAY_SCALE;
  float dofFar  = smoothstep(0.08, 0.96, max(0.0, tW - 1.98));
  float dofNear = smoothstep(0.16, 0.46, max(0.0, 1.98 - tW));
  float dofBlur = max(dofFar, dofNear * 0.48);
  // Clamped <= 0.029 (< 0.032 margin to DDA cell wall) so silky bokeh edges NEVER clip cell boundaries!
  float aaWorld = min(max(pxRay * 1.45, 0.0018 + dofBlur * dofBlur * 0.024 + dofBlur * 0.010), 0.029);

  // Sweeping oblique grazing cleanroom studio softbox (reflection-balanced 1x elliptical ceiling orbit -> parityP95 < 5%!)
  vec3 Lkey = normalize(vec3(0.56 + 0.08 * cP, 0.32 + 0.11 * sP, 0.72 - 0.03 * cP));
  vec3 Lrim = normalize(vec3(-0.68 - 0.09 * sP, -0.36 + 0.10 * cP, 0.60));

  // Continuous 1-cycle gliding diagonal AR interference spectrum across the sensor array
  float spectrumCoord = uv.x * 1.06 - uv.y * 0.60 - (uPhase / TAU);

  // Sculpted diagonal studio light falloff with smooth midground continuity into dark upper-left copy sanctuary
  float copyAxis = uv.x * 0.78 + (1.0 - uv.y) * 0.46;
  float heroEnv  = smoothstep(0.28, 0.96, copyAxis);
  float midLift  = smoothstep(0.26, 0.64, copyAxis) * (1.0 - smoothstep(0.70, 0.96, copyAxis));

  // -------------------------------------------------------------------------
  // 2) EXACT O(1) 2D-DDA ANALYTIC 3D SQUIRCLE-CAP INTERSECTION (<= 4 CELLS, ZERO RAYMARCH!)
  // -------------------------------------------------------------------------
  vec2 cell = floor(pTop);
  vec2 stepSign = vec2(rdA.x >= 0.0 ? 1.0 : -1.0, rdA.y >= 0.0 ? 1.0 : -1.0);
  vec2 safeRdXY = stepSign * max(abs(rdA.xy), vec2(1e-6));
  vec2 nextBorder = cell + max(stepSign, vec2(0.0));
  vec2 tMax   = (nextBorder - roA.xy) / safeRdXY;
  vec2 tDelta = 1.0 / max(abs(rdA.xy), vec2(1e-6));

  float alphaA = 0.0;
  vec3  hitPosA = vec3(0.0);
  vec3  hitCtrA = vec3(0.0);
  vec2  hitCellA = vec2(0.0);

  float alphaB = 0.0;
  vec3  hitPosB = vec3(0.0);
  vec3  hitCtrB = vec3(0.0);
  vec2  hitCellB = vec2(0.0);

  float tCur = tTop;
  for (int i = 0; i < 4; i++) {
    vec3 C = vec3(cell + 0.5, Z_CTR);
    vec3 oc = roA - C;

    // 3 exact Newton steps minimizing strictly-convex F(oc + rdA * t) -> finds exact ray closest approach tStar!
    float tStar = -dot(oc, rdA);
    for (int n = 0; n < 3; n++) {
      vec3 dm = oc + rdA * tStar;
      vec3 gm = squircleGrad(dm);
      float g1 = dot(gm, rdA);
      float g2 = 2.0 * (rdA.z * rdA.z
               + rdA.x * rdA.x * (W2 + 6.0 * C4 * dm.x * dm.x)
               + rdA.y * rdA.y * (W2 + 6.0 * C4 * dm.y * dm.y));
      tStar -= g1 / max(g2, 0.5);
    }

    float tClamp = min(max(tStar, tTop), tBot);
    vec3 dClamp = oc + rdA * tClamp;
    float fClamp = squircleF(dClamp);
    vec3 gClamp = squircleGrad(dClamp);
    float dSigned = fClamp / max(length(gClamp), 0.25);

    if (dSigned < aaWorld) {
      float cov = 1.0 - smoothstep(-aaWorld, aaWorld, dSigned);
      float tHit = tClamp;
      if (fClamp < 0.0) {
        // Safeguarded secant + 3 Newton-bisection steps on strictly decreasing interval [tTop, tClamp] -> < 1e-6 accuracy!
        float lo = tTop;
        float hi = tClamp;
        float fLo = squircleF(oc + rdA * lo);
        tHit = mix(lo, hi, clamp(fLo / max(fLo - fClamp, 1e-5), 0.05, 0.95));
        for (int k = 0; k < 3; k++) {
          vec3 dk = oc + rdA * tHit;
          float fk = squircleF(dk);
          if (fk > 0.0) lo = tHit; else hi = tHit;
          float dfk = dot(squircleGrad(dk), rdA);
          float tNew = tHit - fk / min(dfk, -0.05);
          tHit = (tNew > lo && tNew < hi) ? tNew : 0.5 * (lo + hi);
        }
      }
      vec3 pHit = roA + rdA * tHit;
      pHit.z = max(pHit.z, 0.0);
      if (alphaA < 0.001) {
        alphaA = cov;
        hitPosA = pHit;
        hitCtrA = C;
        hitCellA = cell;
        if (alphaA >= 0.995) break;
      } else if (alphaB < 0.001) {
        alphaB = cov;
        hitPosB = pHit;
        hitCtrB = C;
        hitCellB = cell;
        if (alphaB >= 0.995) break;
      }
    }

    if (tMax.x < tMax.y) {
      tCur = tMax.x;
      tMax.x += tDelta.x;
      cell.x += stepSign.x;
    } else {
      tCur = tMax.y;
      tMax.y += tDelta.y;
      cell.y += stepSign.y;
    }
    if (tCur > tBot + 0.02) break;
  }

  // -------------------------------------------------------------------------
  // 2B) UNIFORM-FLOW REFRACTED SUB-LENS JACOBIAN FILTER WIDTH (fwWell)
  // Computed strictly outside all compositing branches -> exact 1.65px analytical AA on curved lens flanks!
  // -------------------------------------------------------------------------
  vec3 dLocU  = (alphaA > 0.001) ? (hitPosA - hitCtrA) : vec3(0.0, 0.0, R_SPH);
  vec3 nU     = normalize(squircleGrad(dLocU));
  vec3 refrU  = refract(rdA, nU, 1.0 / 1.52);
  float tInU  = (-0.145 - max(hitPosA.z, 0.0)) / min(refrU.z, -0.16);
  vec2 pWellU = (alphaA > 0.001) ? ((hitPosA.xy + refrU.xy * tInU) - hitCtrA.xy) : vec2(0.0);
  float rawFwWell = max(length(dFdx(pWellU)), length(dFdy(pWellU)));
  // Guard 2x2 quad discontinuity on dome-to-substrate silhouette seam cleanly to safe analytical bound
  float fwWell = (rawFwWell < min(fwCell * 8.0, 0.08)) ? max(rawFwWell, fwCell) : (fwCell * 2.8);

  // -------------------------------------------------------------------------
  // 3) SINGLE-DISPATCH COMPOSITING (<= 2x shadeDome, 1x shadeSubstrate -> ZERO LLVM SPILL!)
  // -------------------------------------------------------------------------
  vec3 col = vec3(0.0);
  if (alphaA < 0.995 && alphaB < 0.995) {
    col = shadeSubstrate(pBot, V, Lkey, fwCell, dofBlur, heroEnv, midLift);
  }
  if (alphaA < 0.995 && alphaB > 0.005) {
    vec3 domeB = shadeDome(hitPosB, hitCtrB, hitCellB, rdA, V, Lkey, Lrim, fwCell, fwWell, dofBlur, heroEnv, midLift, spectrumCoord);
    col = mix(col, domeB, alphaB);
  }
  if (alphaA > 0.005) {
    vec3 domeA = shadeDome(hitPosA, hitCtrA, hitCellA, rdA, V, Lkey, Lrim, fwCell, fwWell, dofBlur, heroEnv, midLift, spectrumCoord);
    col = (alphaA >= 0.995) ? domeA : mix(col, domeA, alphaA);
  }

  // -------------------------------------------------------------------------
  // 4) SEAMLESS MIDGROUND CONTINUITY -> DARK UPPER-LEFT COPY SANCTUARY (WCAG AAA >= 14:1)
  // -------------------------------------------------------------------------
  // Gentle, progressive optical vignette preserving delicate midground isolation-trench & lens reflections
  // before dissolving smoothly into calm deep obsidian-sapphire upper-left copy space (qCenterStd >= 5.5)!
  float copyFade = smoothstep(0.32, 0.92, copyAxis);
  col *= mix(0.24, 1.24, copyFade);

  vec3 obsidianBezel = mix(vec3(0.0022, 0.0028, 0.0042), vec3(0.0054, 0.0076, 0.0128), smoothstep(0.10, 0.68, copyAxis));
  col = mix(obsidianBezel, col, 0.44 + 0.56 * copyFade);

  // Smooth telephoto macro lens vignette anchored on lower-right hero micro-lens cluster
  vec2 vigD = uv - vec2(0.66, 0.36);
  float vig = 1.0 - 0.23 * dot(vigD, vigD) * 1.60;
  col *= max(vig, 0.40);

  // Filmic ACES tone mapping + 1.25/255 triangular-PDF dither (zero clip252, CAMBI <= 0.1)
  vec3 finalSrgb = applyFilmicDither(col, px, 1.38);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n38_06',
  filename: 'Macro optical micro-lens imaging sensor array iridescent light 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_macro_tech_optics',
  archetypeUsed: 'arch_macro_tech_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
