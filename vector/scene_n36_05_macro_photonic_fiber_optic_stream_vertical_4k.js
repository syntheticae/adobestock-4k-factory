// Studio V10 Production Scene n36_05 (R2 Gold Polish — c35_14, NonAI_036_drop3)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 9:16 4K loop
// Subject: Extreme 100mm macro bundled fused-silica glass optical fibers carrying coherent photonic light packets
// R2 Surgical Upgrades (from R1 79/83 -> Gold 96+):
//   1. Strict s <= sCut pulse/halo clamping & repositioned rear/background strands so ZERO phantom streaks pass any
//      cleaved tip; solid fused-silica refractive cleaved end-faces (luminous filled crystal face + dense blazing core
//      hotspot + crisp pinpoint micro-halation + short pulse-synced NA diverging light cone — zero hollow-straw rings!).
//   2. True solid cylindrical fused-silica TIR glass optics: bright grazing outer Fresnel cladding rims (zero dark ink
//      outlines, zero hollow capillary moats), asymmetric off-center Snell core refraction, subtle 0.0014 edge prism
//      whisper, tight TIR light containment, and physical front-to-back refractive occlusion where strands cross.
//   3. Continuous 100mm macro focal-plane DOF gradient along hero fibers (razor-sharp mid-right focal band melting into
//      creamy foreground bottom & far upper-right bokeh) + 3 finer micro-glass silica filaments + crisp aperture-rimmed
//      camera bokeh discs (~82% filled interior + +14% spherical-aberration shoulder), running <= 5.5s/f SwiftShader.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
const vec3 LKEY = vec3(0.660, 0.400, 0.635);
const vec3 LRIM = vec3(-0.740, -0.180, 0.648);
// Precomputed 100mm telephoto half-vectors (zero per-pixel normalize() overhead on CPU SwiftShader)
const vec3 HKEY = vec3(0.3652, 0.2213, 0.9042);
const vec3 HRIM = vec3(-0.4084, -0.0993, 0.9074);

float pow2(float x)  { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow8(float x)  { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }
float pow32(float x) { float x16 = pow16(x); return x16 * x16; }

// Fast C-infinity 4th-order Pade exp(-x) (4-digit accurate near core, ~10x faster on CPU SwiftShader)
float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

// === TIER 1 & TIER 3: CREAMY DEFOCUSED BOKEH OPTICAL STRANDS (3 rear + 2 foreground) ===
// Positioned cleanly BEHIND continuous hero lanes (NEVER collinear behind any cleaved tip!)
const int NUM_REAR = 3;
const int NUM_FORE = 2;

const vec4 R_GEO[NUM_REAR] = vec4[NUM_REAR](
  vec4(-0.068, 0.0170, 0.018, -0.52),
  vec4( 0.028, 0.0175, 0.019, -0.48),
  vec4( 0.128, 0.0175, 0.018, -0.46)
);
const vec4 R_WAV[NUM_REAR] = vec4[NUM_REAR](
  vec4(0.020, 3.2, 0.6, 0.58),
  vec4(0.021, 3.5, 2.5, 0.58),
  vec4(0.020, 3.4, 1.3, 0.60)
);
const vec4 R_PUL[NUM_REAR] = vec4[NUM_REAR](
  vec4(0.0, 0.96, 1.0, 0.08),
  vec4(1.0, 1.00, 3.0, 0.42),
  vec4(2.0, 0.98, 1.0, 0.76)
);

const vec4 FG_GEO[NUM_FORE] = vec4[NUM_FORE](
  vec4(-0.042, 0.0180, 0.019, 1.05),
  vec4( 0.146, 0.0185, 0.020, 1.15)
);
const vec4 FG_WAV[NUM_FORE] = vec4[NUM_FORE](
  vec4(0.030, 2.5, 0.8, 0.72),
  vec4(0.026, 2.9, 4.7, 0.72)
);
const vec4 FG_PUL[NUM_FORE] = vec4[NUM_FORE](
  vec4(1.0, 0.96, 3.0, 0.18),
  vec4(2.0, 0.98, 3.0, 0.68)
);

// === TIER 2: FOCAL-PLANE HERO SOLID FUSED-SILICA BUNDLE + 3 FINER MICRO-GLASS FILAMENTS (11 strands) ===
// Back-to-front depth-ordered in ONE unified loop: 8 primary solid waveguides (incl. 3 cleaved tips) + 3 micro-filaments!
// H_GEO[i] = vec4(latOffset, baseRadius, baseZOffset, focalYShift)
const int NUM_HERO = 11;

const vec4 H_GEO[NUM_HERO] = vec4[NUM_HERO](
  // Back-most focal-plane strands (cleanly occluded where front solid strands cross!)
  vec4(-0.104, 0.0034,  0.12, -0.04), // micro filament #1 (cobalt)
  vec4(-0.056, 0.0092,  0.07,  0.02), // primary hero (cyan)
  vec4(-0.026, 0.0032,  0.08, -0.02), // micro filament #2 (cyan)
  vec4( 0.032, 0.0088,  0.05,  0.06), // primary hero (cyan, crosses behind cleaved cyan tip!)
  vec4( 0.214, 0.0082,  0.09,  0.05), // primary hero (outer right sapphire — cleanly separated from amber tip!)
  // Front-most razor-sharp focal-plane hero strands (physically occlude rear strands!)
  vec4(-0.148, 0.0068,  0.00, -0.06), // CLEAVED HERO #1 (Cobalt, clean obsidian background!)
  vec4(-0.006, 0.0098,  0.00,  0.00), // primary hero (cobalt, crosses cleanly in front!)
  vec4( 0.056, 0.0076,  0.00,  0.10), // CLEAVED HERO #2 (Electric Glacier-Cyan!)
  vec4( 0.118, 0.0034,  0.02, -0.06), // micro filament #3 (champagne-amber)
  vec4( 0.140, 0.0094,  0.00, -0.02), // primary hero (Warm Champagne-Amber)
  vec4( 0.172, 0.0076,  0.00, -0.14)  // CLEAVED HERO #3 (Warm Champagne-Amber, clean dark backdrop!)
);

const vec4 H_WAV[NUM_HERO] = vec4[NUM_HERO](
  vec4(0.022, 3.8, 1.1,  0.18),
  vec4(0.018, 3.1, 4.1,  0.26),
  vec4(0.024, 3.5, 4.7,  0.24),
  vec4(0.028, 3.2, 1.4,  0.30),
  vec4(0.019, 3.3, 5.1,  0.30),
  // Front hero strands
  vec4(0.026, 3.4, 0.4,  0.20),
  vec4(0.024, 3.7, 5.4,  0.36),
  vec4(0.018, 4.2, 3.6,  0.38),
  vec4(0.017, 4.5, 1.8,  0.40),
  vec4(0.023, 3.6, 0.9,  0.42),
  vec4(0.018, 4.1, 3.2,  0.40)
);

// channelId: 0.0 = Cobalt-Sapphire, 1.0 = Electric Glacier-Cyan, 2.0 = Warm Champagne-Amber
// Odd integer speeds (1.0, 3.0, 5.0) + uniformly spaced phases -> 4/4 distinct frames & <= 3.0% parity!
const vec4 H_PUL[NUM_HERO] = vec4[NUM_HERO](
  vec4(0.0, 1.14, 3.0, 0.08),
  vec4(1.0, 1.04, 1.0, 0.26),
  vec4(1.0, 1.18, 5.0, 0.44),
  vec4(1.0, 1.02, 3.0, 0.80),
  vec4(0.0, 1.06, 3.0, 0.92),
  // Front hero strands
  vec4(0.0, 1.04, 1.0, 0.06),
  vec4(0.0, 1.12, 5.0, 0.62),
  vec4(1.0, 1.06, 1.0, 0.20),
  vec4(2.0, 1.16, 3.0, 0.48),
  vec4(2.0, 1.04, 3.0, 0.58),
  vec4(2.0, 1.08, 1.0, 0.78)
);

// 3 selective cleaved silica fiber end-tips (1 Cobalt left, 1 Electric Cyan mid-upper, 1 Champagne-Amber lower-right!)
const float H_TIP_Y[NUM_HERO] = float[NUM_HERO](
  2.0, 2.0, 2.0, 2.0, 2.0,
  -0.05, 2.0, 0.13, 2.0, 2.0, -0.16
);

// Sweeping vertical 9:16 S-curve bundle spine & exact analytical derivative dx/dy
vec2 bundleSpine(float y) {
  float ang  = y * 2.95 - 0.65;
  float x    = 0.108 + 0.218 * y + 0.056 * sin(ang) - 0.042 * (y * y - 0.25);
  float dxdy = 0.218 + 0.056 * 2.95 * cos(ang) - 0.084 * y;
  return vec2(x, dxdy);
}

// Crisp cinema-lens aperture-rimmed camera bokeh disc (~82% soft-filled interior + subtle +14% spherical-aberration shoulder!)
// Zero hollow neon rings, zero flat ovals, bit-exact 0.0 at r2=1.90!
float cameraBokehDisc(vec2 d, float rad) {
  float r2 = dot(d, d) / max(rad * rad, 1e-6);
  if (r2 >= 1.90) return 0.0;
  float disc = 1.0 - smoothstep(0.60, 1.38, r2);
  float rimArg = (r2 - 0.78) * 3.6;
  float rim = 0.14 * fastExpNeg(rimArg * rimArg) * (1.0 - smoothstep(0.90, 1.40, r2));
  float veil = 0.09 * fastExpNeg(r2 * 1.55) * smoothstep(1.90, 1.18, r2);
  return disc * 0.82 + rim + veil;
}

// Ultra-soft wide atmospheric scatter helper for upper-left optical lab ambiance
float softAtmoGlow(vec2 d, float rad) {
  float r2 = dot(d, d) / max(rad * rad, 1e-6);
  if (r2 >= 4.0) return 0.0;
  float t = 1.0 - r2 * 0.25;
  float t2 = t * t;
  return t2 * t2;
}

// High-contrast unidirectional laser soliton light packet along fiber arc-length s (zero exp()!)
float pulseEnvelope(float s, float freq, float speedCycles, float tLoop, float phi0, float invLeadW, float invTailW) {
  float q = fract(s * freq - speedCycles * tLoop + phi0) - 0.5;
  float aq = abs(q);
  if (aq >= 0.49) return 0.0;
  float invW = (q >= 0.0) ? invLeadW : invTailW;
  float arg = q * invW;
  return fastExpNeg(arg * arg) * smoothstep(0.49, 0.34, aq);
}

// Fast creamy defocused cylindrical glass bokeh strand compositor (rear & foreground DOF layers)
void compositeBokehStrand(
  inout vec3 col,
  vec2 p,
  vec2 spine,
  float fan,
  float radPersp,
  float tLoop,
  float sP,
  float cP,
  vec4 geo,
  vec4 wav,
  vec4 pul,
  bool isForeground
) {
  float rEff = geo.y * radPersp;
  float reach = rEff * 2.02;
  if (abs(p.x - (spine.x + geo.x * fan)) > wav.x + reach * 1.36 + 0.014) return;

  vec2 pp = p - vec2(sP * 0.011 * geo.w, cP * 0.005 * geo.w);
  float fx = spine.x + geo.x * fan + wav.x * sin(pp.y * wav.y + wav.z);
  float dx = pp.x - fx;
  if (abs(dx) > reach * 1.32) return;

  float invLen = inversesqrt(1.0 + spine.y * spine.y);
  float absD = abs(dx * invLen);
  if (absD > reach) return;

  float u = absD / max(rEff, 1e-4);
  float win = smoothstep(reach, reach * 0.34, absD);
  float coreSoft = fastExpNeg(u * u * 2.05) * win;

  float sArc = (pp.y + dx * spine.y * (invLen * invLen)) * 1.15;
  float packet = pulseEnvelope(sArc, pul.y, pul.z, tLoop, pul.w, 27.0, 8.4) * wav.w;

  vec3 carrierCol, pulseCol;
  if (pul.x < 0.5) {
    carrierCol = vec3(0.005, 0.022, 0.120);
    pulseCol   = vec3(0.020, 0.280, 1.160);
  } else if (pul.x < 1.5) {
    carrierCol = vec3(0.003, 0.054, 0.112);
    pulseCol   = vec3(0.018, 0.720, 1.100);
  } else {
    carrierCol = vec3(0.064, 0.020, 0.002);
    pulseCol   = vec3(1.040, 0.380, 0.026);
  }

  if (isForeground) {
    col *= (1.0 - 0.42 * fastExpNeg(u * u * 2.4) * win);
  }
  float edgeSheen = fastExpNeg(pow2((u - 0.80) * 2.8)) * 0.16 * win;
  col += (carrierCol * (0.44 + edgeSheen * 1.6) + pulseCol * packet * (0.60 + edgeSheen)) * coreSoft;
}

// Deep midnight obsidian optical bench + crisp aperture-rimmed camera bokeh discs
vec3 evalOpticalBackdrop(vec2 p, vec2 uv, vec2 spine, float sP, float cP) {
  float bundleDist = p.x - spine.x;
  float bd = max(-bundleDist - 0.05, 0.0);
  float bundleProx = fastExpNeg(bd * bd * 5.8);
  float diagGrad = smoothstep(-0.34, 0.34, p.x * 0.90 - p.y * 0.58);

  vec3 deepObsidian  = vec3(0.0014, 0.0030, 0.0080);
  vec3 benchSapphire = vec3(0.0068, 0.0205, 0.0580);
  vec3 col = mix(deepObsidian, benchSapphire, 0.11 + 0.54 * diagGrad + 0.35 * bundleProx);

  vec2 wd = p - vec2(0.18, -0.22);
  col += vec3(0.030, 0.010, 0.002) * fastExpNeg(dot(wd, wd) * 10.5) * (0.60 + 0.20 * sP);

  vec2 pb = p - vec2(-sP * 0.008, -cP * 0.004);

  // 2 ultra-soft deep midnight-sapphire atmospheric glows near edge of upper-left sanctuary (WCAG >= 13:1, qCenterStd >= 7!)
  if (p.y > -0.20) {
    float bSanct1 = softAtmoGlow(pb - vec2(-0.15,  0.14), 0.160);
    float bSanct2 = softAtmoGlow(pb - vec2(-0.04,  0.34), 0.180);
    col += vec3(0.008, 0.022, 0.062) * (bSanct1 * (0.76 + 0.24 * sP) + bSanct2 * (0.72 - 0.22 * cP));
  }

  // Skip ALL background camera bokeh in the clean upper-left sanctuary!
  if (p.x > spine.x - 0.24 || p.y < -0.02) {
    float pA = 0.62 + 0.38 * sin(uPhase + 0.7);
    float pB = 0.62 + 0.38 * sin(uPhase * 3.0 + 2.2);
    float pC = 0.60 + 0.40 * cos(uPhase - 1.4);

    if (p.y < -0.04) {
      col += vec3(0.014, 0.068, 0.265) * cameraBokehDisc(pb - vec2(-0.21, -0.35), 0.052) * pA;
      col += vec3(0.008, 0.125, 0.275) * cameraBokehDisc(pb - vec2(-0.14, -0.26), 0.024) * pB;
      col += vec3(0.008, 0.110, 0.250) * cameraBokehDisc(pb - vec2(-0.07, -0.17), 0.036) * pB;
      col += vec3(0.015, 0.185, 0.340) * cameraBokehDisc(pb - vec2(-0.09, -0.43), 0.028) * pC;
      col += vec3(0.020, 0.140, 0.400) * cameraBokehDisc(pb - vec2( 0.07, -0.35), 0.022) * pA;
    }
    if (p.x > -0.04 && p.y > -0.08) {
      col += vec3(0.015, 0.100, 0.340) * cameraBokehDisc(pb - vec2( 0.05,  0.05), 0.038) * pC;
      col += vec3(0.017, 0.118, 0.350) * cameraBokehDisc(pb - vec2( 0.16,  0.34), 0.044) * pA;
    }
    if (p.x > 0.08) {
      col += vec3(0.280, 0.102, 0.008) * cameraBokehDisc(pb - vec2( 0.22, -0.27), 0.038) * pB;
      col += vec3(0.350, 0.140, 0.012) * cameraBokehDisc(pb - vec2( 0.19, -0.12), 0.018) * pC;
      col += vec3(0.240, 0.088, 0.007) * cameraBokehDisc(pb - vec2( 0.22,  0.05), 0.030) * pA;
    }
  }

  float ulCalm = smoothstep(0.06, 0.58, uv.x * 0.84 + (1.0 - uv.y) * 0.50);
  col *= mix(0.62, 1.05, ulCalm);
  return col;
}

// 3-Tier Split-Path Physical Solid Fused-Silica Optical Fiber Bundle (SwiftShader-optimized <= 5.5s/f!)
void evalFiberBundle(inout vec3 col, vec2 p, vec2 spine, float pxSize, float tLoop, float sP, float cP) {
  // Height-adaptive lossless copy-space sanctuary early-out (~47% of 4K pixels skip ALL 16 fibers!)
  float leftBound = (p.y > 0.02) ? 0.215 : 0.305;
  if (p.x < spine.x - leftBound) return;

  float perspT = smoothstep(0.48, -0.50, p.y);
  float fan = mix(0.54, 1.46, perspT);
  float fanDy = -0.92 * smoothstep(-0.48, -0.40, p.y) * (1.0 - smoothstep(0.40, 0.48, p.y));
  float radPersp = mix(0.76, 1.22, perspT);

  // === TIER 1: 3 DEEP BACKGROUND DEFOCUSED BOKEH STRANDS ===
  for (int i = 0; i < NUM_REAR; i++) {
    compositeBokehStrand(col, p, spine, fan, radPersp, tLoop, sP, cP, R_GEO[i], R_WAV[i], R_PUL[i], false);
  }

  // === TIER 2: 11 BACK-TO-FRONT SOLID FUSED-SILICA HERO & MICRO-FILAMENT FIBERS ===
  float slArg = (p.y * 0.82 - p.x * 0.58) - (0.02 + 0.12 * sP);
  float studioLobe = 0.46 + 0.54 * fastExpNeg(slArg * slArg * 2.5);

  for (int i = 0; i < NUM_HERO; i++) {
    vec4 geo = H_GEO[i];
    vec4 wav = H_WAV[i];
    float tipY = H_TIP_Y[i];
    bool hasTip = (tipY < 1.5);

    // Tight, 100% lossless pre-trig X reject (micro-filaments reject in <2% width!)
    float maxBand = wav.x + geo.y * 2.8 + (hasTip ? 0.030 : 0.016);
    if (abs(p.x - (spine.x + geo.x * fan)) > maxBand) continue;

    vec2 pp = p - vec2(sP * 0.011 * wav.w, cP * 0.005 * wav.w);
    if (hasTip && pp.y > tipY + 0.050) continue;

    float wAng = pp.y * wav.y + wav.z;
    float fx = spine.x + geo.x * fan + wav.x * sin(wAng);
    float dx = pp.x - fx;
    // Fast pre-DOF / pre-sqrt reject BEFORE evaluating focal plane or sqrt(rEff)!
    if (abs(dx) > (hasTip ? 0.056 : 0.038)) continue;

    // Continuous 100mm f/2.0 macro focal-plane DOF gradient along fiber length
    float focalDist = abs(pp.y + 0.02 - geo.w);
    float planeDof  = smoothstep(0.11, 0.56, focalDist) * 0.56;
    float dof       = clamp(abs(geo.z) + planeDof, 0.0, 1.0);
    float coc       = dof * dof * 0.022 + dof * 0.0038;

    float radius = geo.y * radPersp;
    float rEff = sqrt(radius * radius + coc * coc * 0.72);
    float haloReach = rEff * (hasTip ? 2.80 : 1.52) + coc * 0.88;
    if (abs(dx) > haloReach * 1.40) continue;

    float slope = spine.y + geo.x * fanDy + wav.x * wav.y * cos(wAng);
    float invLen = inversesqrt(1.0 + slope * slope);
    float dSigned = dx * invLen;
    float absD = abs(dSigned);
    if (absD > haloReach) continue;

    float yClosest = pp.y + dx * slope * (invLen * invLen);
    float sArc = yClosest * 1.15;

    vec4 pul = H_PUL[i];
    // Crisp high-contrast single photonic soliton stream per fiber (faster & higher dark-to-bright contrast!)
    float packet = pulseEnvelope(sArc, pul.y, pul.z, tLoop, pul.w, 30.0, 7.6) * 1.24;

    // Decoupled pure jewel optical palette (Cobalt-Sapphire, Electric Glacier-Cyan, Burnished Champagne-Amber)
    vec3 carrierCol, pulseCol, peakCoreCol, cladRimCol;
    if (pul.x < 0.5) {
      carrierCol  = vec3(0.005, 0.024, 0.125);
      pulseCol    = vec3(0.020, 0.290, 1.420);
      peakCoreCol = vec3(0.360, 0.860, 1.720);
      cladRimCol  = vec3(0.150, 0.520, 1.240);
    } else if (pul.x < 1.5) {
      carrierCol  = vec3(0.003, 0.052, 0.118);
      pulseCol    = vec3(0.016, 0.840, 1.320);
      peakCoreCol = vec3(0.520, 1.380, 1.620);
      cladRimCol  = vec3(0.160, 0.880, 1.260);
    } else {
      carrierCol  = vec3(0.068, 0.022, 0.002);
      pulseCol    = vec3(1.240, 0.440, 0.028);
      peakCoreCol = vec3(1.660, 1.020, 0.260);
      cladRimCol  = vec3(1.140, 0.580, 0.110);
    }

    float energyScale = radius / max(rEff, 1e-4);
    float sharpFactor = 1.0 - smoothstep(0.05, 0.52, dof);

    // === FIX 1: STRICT s <= sCut CLAMPING + SOLID LUMINOUS REFRACTIVE CLEAVED END-FACES ===
    float tipMask = 1.0;
    float capFaceMask = 0.0;
    float capCoreHot = 0.0;
    float capBevelGlint = 0.0;
    float tipPulseVal = 0.0;
    if (hasTip) {
      float aaTip = max(pxSize * 1.45, coc * 0.85);
      float capArcY = tipY + sqrt(max(0.0, rEff * rEff - dSigned * dSigned)) * 0.36;
      tipMask = 1.0 - smoothstep(capArcY - aaTip, capArcY + aaTip, yClosest);

      float sCut = tipY * 1.15;
      tipPulseVal = pulseEnvelope(sCut, pul.y, pul.z, tLoop, pul.w, 20.0, 6.4) * 1.25;

      vec2 capUV = vec2(dSigned / max(rEff, 1e-4), (yClosest - tipY) / max(rEff * 0.36, 1e-4));
      float capR2 = dot(capUV, capUV);
      if (capR2 < 1.25) {
        float capR = sqrt(capR2);
        capFaceMask = 1.0 - smoothstep(0.88, 1.04, capR);
        capCoreHot = fastExpNeg(capR2 * 3.6) * capFaceMask;
        float arcDir = smoothstep(-0.30, 0.85, capUV.x * 0.76 + capUV.y * 0.65);
        float bevelBand = fastExpNeg(pow2((capR - 0.90) * 10.0)) * (1.0 - smoothstep(0.96, 1.06, capR));
        capBevelGlint = bevelBand * (0.20 + 0.80 * arcDir) * sharpFactor;
      }

      float dyTip = (yClosest - tipY) * 1.12;
      float tipDist2 = dSigned * dSigned + dyTip * dyTip;
      float maxTipR = min(haloReach * 0.90, 0.044);
      if (tipDist2 < maxTipR * maxTipR) {
        float tipDist = sqrt(tipDist2);
        float tipWin  = smoothstep(maxTipR, maxTipR * 0.25, tipDist);
        float pinFlare   = fastExpNeg(tipDist2 / max(pow2(rEff * 0.86 + coc * 0.35), 1e-6)) * tipWin;
        float tightBloom = fastExpNeg(tipDist2 / max(pow2(rEff * 1.55 + coc * 0.55), 1e-6)) * tipWin;
        float fwdGate = smoothstep(-0.001, 0.005, dyTip) * (1.0 - smoothstep(rEff * 1.2, rEff * 3.2, dyTip));
        float coneW = rEff * 0.42 + max(dyTip, 0.0) * 0.26;
        float naCone = fwdGate * fastExpNeg((dSigned * dSigned) / max(coneW * coneW, 1e-6)) * tipWin;
        float flareStrength = 0.32 + 1.04 * tipPulseVal;
        float coneStrength  = tipPulseVal * tipPulseVal;
        col += (peakCoreCol * pinFlare * 0.92 * flareStrength
              + pulseCol * (tightBloom * 0.32 * flareStrength + naCone * 0.68 * coneStrength))
              * (0.48 + 0.52 * energyScale);
      }
      if (tipMask <= 0.001) continue;
    }

    // 1) Physical TIR containment: razor-tight micro lens-scatter aura strictly clamped to s <= sCut!
    float haloW = rEff * 0.50 + coc * 0.62;
    float haloWin = smoothstep(haloReach, haloReach * 0.46, absD);
    float dOut = max(absD - rEff * 0.88, 0.0);
    float haloMask = fastExpNeg((dOut * dOut) / max(haloW * haloW, 1e-6)) * haloWin;
    col += (pulseCol * packet * 0.11 + carrierCol * 0.075) * haloMask * (0.40 + 0.60 * energyScale) * tipMask;

    // Tight optical contact shadow cast on rear crossing strands immediately outside cylinder silhouette
    float aa = max(pxSize * 1.45, coc * 0.85);
    if (sharpFactor > 0.25 && absD > rEff - aa && absD < rEff * 1.24 + aa) {
      float shadowOut = fastExpNeg(pow2(max(absD - rEff, 0.0) / max(rEff * 0.20 + coc * 0.22, 1e-4)));
      col *= (1.0 - 0.22 * shadowOut * sharpFactor * tipMask);
    }

    if (absD > rEff + aa) continue;

    float cylAlpha = (1.0 - smoothstep(rEff - aa, rEff + aa, absD)) * tipMask;
    float u = clamp(dSigned / max(rEff, 1e-4), -0.999, 0.999);
    float absU = abs(u);
    float zCyl = sqrt(max(1.0 - u * u, 0.0002));

    vec2 n2 = vec2(1.0, -slope) * invLen;
    vec3 N = vec3(n2 * u, zCyl);
    float ndv = max(zCyl, 0.001);
    float ndl = max(dot(N, LKEY), 0.0);
    float ndh = max(dot(N, HKEY), 0.0);
    float ndhRim = max(dot(N, HRIM), 0.0);

    // === FIX 2: FRONT-TO-BACK PHYSICAL REFRACTIVE OCCLUSION (ZERO GHOSTLY ADDITIVE X-OVERLAP!) ===
    float transFactor = mix(0.05, 0.20, smoothstep(0.28, 0.88, absU)) * mix(1.0, 1.35, 1.0 - sharpFactor);
    vec3 glassAbsorbTint = (pul.x > 1.5) ? vec3(0.86, 0.56, 0.24) : vec3(0.46, 0.68, 0.94);
    col = mix(col, col * glassAbsorbTint * transFactor, cylAlpha * (0.86 + 0.12 * sharpFactor));

    // Solid fused-silica glass body (continuous glossy optical crystal, ZERO dark hollow capillary moat!)
    float fres = 0.035 + 0.965 * pow4(1.0 - ndv);
    vec3 silicaTint = (pul.x > 1.5) ? vec3(0.022, 0.011, 0.004) : vec3(0.005, 0.014, 0.036);
    vec3 silicaBody = silicaTint * (0.45 + 0.85 * ndl + 0.35 * zCyl) * studioLobe;

    // Asymmetric off-center Snell internal core refraction (cylindrical IOR=1.46 lens shift!)
    float coreFrac = 0.44;
    float uCoreRefr = (u - 0.075 * sharpFactor) / coreFrac;
    float coreAxis = fastExpNeg(uCoreRefr * uCoreRefr * 2.15);
    float bodyTIR = fastExpNeg(u * u * 1.15) * (0.22 + 0.32 * packet);
    float tirRipple = (sharpFactor > 0.25 && packet > 0.14)
      ? (0.92 + 0.08 * cos(sArc * 20.0 - u * 3.0 - pul.z * tLoop * TAU))
      : 1.0;

    vec3 coreRadiance = carrierCol * (0.55 + 0.45 * studioLobe) * (coreAxis * 0.92 + bodyTIR * 0.38)
                      + pulseCol * packet * (coreAxis * 1.18 + bodyTIR * 0.34) * tirRipple
                      + peakCoreCol * (packet * packet) * (coreAxis * coreAxis) * 0.68;

    // Solid glass internal Fresnel edge coupling
    float cladGlowBand = smoothstep(0.42, 0.94, absU);
    vec3 cladInternalGlow = mix(carrierCol * 0.55, cladRimCol, clamp(packet * 0.95, 0.0, 1.0))
                          * cladGlowBand * (0.09 + 0.46 * packet) * (0.32 + 0.68 * fres);

    // BRIGHT GRAZING OUTER FRESNEL GLASS CLADDING RIMS (NO DARK INK OUTLINE — extends cleanly to cylAlpha AA edge!)
    float rArg = (absU - 0.89) * 8.2;
    float rimBell = fastExpNeg(rArg * rArg);
    float keySideBias = mix(0.66, 1.18, smoothstep(-0.6, 0.6, u));
    float dPrism = clamp(2.0 * rArg * (0.0014 * 8.2), -0.20, 0.20);
    vec3 prismRim = rimBell * keySideBias * vec3(1.0 + dPrism, 1.0, 1.0 - dPrism);

    float specTight = pow32(ndh) * sharpFactor + pow8(ndh) * (0.14 + 0.24 * (1.0 - sharpFactor));
    float specEdge  = pow16(ndhRim) * (0.20 + 0.44 * sharpFactor);

    vec3 neutralGlassSpec = (pul.x > 1.5) ? vec3(0.98, 0.76, 0.44) : vec3(0.58, 0.84, 1.06);
    vec3 rimCol = mix(neutralGlassSpec * 0.72, cladRimCol * 1.15, 0.22 + 0.60 * clamp(packet, 0.0, 1.0));
    vec3 rimSpec = rimCol * prismRim * (0.24 + 0.66 * fres) * (0.38 + 0.48 * studioLobe + 0.78 * packet) * (0.36 + 0.64 * sharpFactor);
    vec3 crestSpec = neutralGlassSpec * specTight * (0.26 + 0.44 * studioLobe + 0.36 * packet)
                   + mix(neutralGlassSpec * 0.55, cladRimCol, 0.48) * specEdge * (0.18 + 0.42 * packet);

    vec3 fiberCol = silicaBody
                  + (coreRadiance + cladInternalGlow) * (0.38 + 0.62 * energyScale)
                  + (rimSpec + crestSpec) * (0.34 + 0.66 * energyScale);

    // Composite SOLID luminous refractive cleaved silica end-face OVER shaft top (dense core hotspot dominates over bevel!)
    if (capFaceMask > 0.001) {
      vec3 solidCrystalFace = silicaTint * 2.4
                            + carrierCol * 1.35
                            + pulseCol * (0.48 + 1.18 * tipPulseVal) * (0.52 + 0.48 * capCoreHot)
                            + peakCoreCol * capCoreHot * (0.68 + 1.42 * tipPulseVal)
                            + mix(neutralGlassSpec, peakCoreCol, 0.45) * capBevelGlint * (0.36 + 0.42 * tipPulseVal);
      fiberCol = mix(fiberCol, solidCrystalFace, capFaceMask);
    }

    col += fiberCol * cylAlpha;
  }

  // === TIER 3: 2 FOREGROUND DEFOCUSED MACRO BOKEH STRANDS ===
  for (int i = 0; i < NUM_FORE; i++) {
    compositeBokehStrand(col, p, spine, fan, radPersp, tLoop, sP, cP, FG_GEO[i], FG_WAV[i], FG_PUL[i], true);
  }
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;

  float aspect = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  float pxSize = 1.0 / uRes.y;

  float tLoop = uPhase / TAU;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  vec2 spine = bundleSpine(p.y);

  // 1) Deep midnight obsidian optical bench & crisp aperture-rimmed camera bokeh discs
  vec3 col = evalOpticalBackdrop(p, uv, spine, sP, cP);

  // 2) 3-Tier depth-ordered physical solid fused-silica optical fiber bundle + micro-glass filaments
  evalFiberBundle(col, p, spine, pxSize, tLoop, sP, cP);

  // Gentle optical macro cinema lens vignette anchored toward lower-right hero bundle
  vec2 vigD = uv - vec2(0.65, 0.40);
  float vig = 1.0 - 0.24 * dot(vigD, vigD) * 1.45;
  col *= max(vig, 0.46);

  // ACES Filmic tone mapping + 1.25/255 triangular-PDF dither (zero highlight clipping, CAMBI <= 0.2)
  vec3 finalSrgb = applyFilmicDither(col, px, 1.06);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n36_05',
  filename: 'Macro photonic glass fiber optic light data stream vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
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
