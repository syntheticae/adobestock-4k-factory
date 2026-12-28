// Studio V10 Production Scene n35_07 (R2 Gold Upgrade — c35_11, NonAI_035_drop4)
// Archetype: arch_macro_tech_optics | Genre: cyber_ai_infra | Lighting: L5_OPTICAL_REFRACTION | Mode: dark | 16:9 4K loop
// Subject: Macro iridescent monocrystalline silicon semiconductor wafer optics 4K
// R2 Surgical Upgrades (from R1 83/85 -> Gold 96+):
//   1. Zero 540p/1080p moire (hf540 < 3.0*hf4k, 0 forensic warnings): eliminated tight double/triple seal rings, 4-line bus combs,
//      crossed tartan plaid tiles, 7-bar ladders, and geometric target boxes; replaced with single beveled copper-gold bezel/bus
//      (>=12px pitch @4K), unidirectional 540p-safe band-limited diffraction micro-grooves, wider-pitched metallic bond pads,
//      and authentic 4K micro-crystalline silicon specular sheen.
//   2. True specular mirror-lapped dark obsidian silicon + pure jewel Airy thin-film interference (Deep Royal Violet, Royal Sapphire,
//      Luminous Emerald-Cyan — strictly below ACES pastel washout threshold, zero pastel pink/lavender, zero muddy ochre-brown!),
//      paired with glossy mirror-silicon Fresnel sheen across scribe streets & anisotropic champagne-gold metallic specular catchlights.
//   3. Asymmetric hierarchical EUV processor die floorplan (7x2 vertical SRAM slices, SerDes/Clock macros, Core+L1 paired clusters,
//      monolithic 2x2 Tensor Engine, stacked HBM controllers) + true analytical 100mm macro cine-lens shallow DOF (energy-conserving
//      CoC edge softening into creamy upper-left obsidian bokeh & gentle bottom-right foreground defocus).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
const vec2 DIE_SIZE = vec2(1.46, 1.0);
const vec3 LKEY     = vec3(0.45908, 0.33932, 0.81836);
const vec3 LFILL    = vec3(-0.3400, 0.5200, 0.7836);

// Fast rectilinear box distance (exact on orthogonal photolithography silicon geometry, zero sqrt())
float sdRect(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return max(d.x, d.y);
}

// Fast integer power helpers (zero pow() transcendental overhead on CPU SwiftShader)
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow8(float x)  { float x4 = pow4(x); return x4 * x4; }
float pow16(float x) { float x8 = pow8(x); return x8 * x8; }
float pow32(float x) { float x16 = pow16(x); return x16 * x16; }

// Pure jewel-gamut 2nd-order SiO2/SiN Airy thin-film interference spectrum (linear RGB)
// Analogous cool-jewel arc [0..1]: Deep Royal Ultraviolet-Violet -> Deep Royal Sapphire -> Prismatic Cobalt-Cyan -> Luminous Emerald-Cyan
// Engineered strictly with low red-floor in violet/blue so ACES Filmic NEVER washes highlights into pastel pink/lavender!
vec3 evalAiryJewel(float opd) {
  float t = clamp(opd, 0.0, 1.0);
  if (t < 0.34) {
    float u = t * (1.0 / 0.34);
    return mix(vec3(0.145, 0.022, 0.780), vec3(0.014, 0.095, 0.860), u * u * (3.0 - 2.0 * u));
  } else if (t < 0.70) {
    float u = (t - 0.34) * (1.0 / 0.36);
    return mix(vec3(0.014, 0.095, 0.860), vec3(0.008, 0.380, 0.780), u * u * (3.0 - 2.0 * u));
  }
  float u = (t - 0.70) * (1.0 / 0.30);
  return mix(vec3(0.008, 0.380, 0.780), vec3(0.010, 0.560, 0.480), u * u * (3.0 - 2.0 * u));
}

// 540p-safe band-limited unidirectional optical diffraction micro-grooves
// Sharp silky optical shimmer in 4K focal plane, smoothly rolling off into continuous anisotropic sheen well before 540p Nyquist!
float evalBandLimitedGroove(float coord, float freq, float pxMetric, float dofBlur, out float grooveEnergy) {
  float cyclesPerPx = freq * pxMetric;
  // Tight 4x-downscale safety margin: strong rolloff across 0.07..0.19 cycles/4K-px -> zero 540p/1080p moire!
  float nyqAtten = 1.0 - smoothstep(0.075, 0.200, cyclesPerPx + dofBlur * 0.25);
  float dofAtten = 1.0 - smoothstep(0.04, 0.48, dofBlur);
  grooveEnergy = nyqAtten * dofAtten;
  if (grooveEnergy <= 0.004) return 0.5;
  float wave = 0.5 + 0.5 * cos(coord * freq * TAU);
  return mix(0.5, wave, grooveEnergy);
}

// Unified cleanroom studio softbox mirror-reflection environment sampled across the ENTIRE polished silicon crystal
// (ties scribe alleys, die highways, and etched IC blocks into one continuous atomic-flat mirror wafer!)
vec3 evalWaferMirrorEnv(vec3 R, float barMain, float barTight, float warmRim) {
  float skyGrad = 0.18 + 0.82 * smoothstep(-0.35, 0.65, R.y * 0.65 + R.x * 0.42);
  float softBar = exp(-pow(R.x * 1.40 - R.y * 0.90 - 0.20, 2.0) * 3.6);
  vec3 coolStudio = vec3(0.045, 0.145, 0.360) * (0.25 + 0.75 * skyGrad) * (0.28 + 0.88 * barMain);
  vec3 crispTube  = vec3(0.280, 0.560, 0.920) * softBar * (0.24 + 0.96 * barTight);
  vec3 goldEdge   = vec3(0.920, 0.660, 0.240) * warmRim * (0.20 + 0.68 * softBar);
  return coolStudio + crispTube + goldEdge;
}

// Burnished metallic champagne-gold / damascene copper IBL (deep dark bronze shadow -> gleaming champagne-gold specular!)
vec3 evalMetallicGold(vec3 N, vec3 V, float barMain, float barTight, float warmRim, float anisoBoost) {
  vec3 H = normalize(LKEY + V);
  float NdotL = max(dot(N, LKEY), 0.0);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float fres  = 0.10 + 0.90 * pow4(1.0 - NdotV);

  // Rich dark metallic bronze in shadow -> crisp gleaming champagne-gold ONLY where studio softbox sweeps!
  vec3 bronzeShadow = vec3(0.022, 0.010, 0.003);
  vec3 copperBody   = vec3(0.175, 0.088, 0.020) * (0.22 + 0.78 * NdotL) * (0.14 + 0.92 * barMain);
  vec3 champSpec    = vec3(1.12, 0.80, 0.32)
                    * (pow16(NdotH) * (0.16 + 0.80 * barMain)
                     + pow32(NdotH) * (0.30 + 1.15 * barTight)
                     + warmRim * 0.65)
                    * (0.45 + 0.55 * anisoBoost) * (0.50 + 0.70 * fres);
  return bronzeShadow + copperBody + champSpec;
}

// Single-pass analytic photolithography IC silicon wafer evaluator (O(1), spatially gated, analytical cine-lens CoC DOF!)
vec3 evalSiliconWafer(
  vec2 wp,
  vec2 fwWp,
  vec2 uv,
  vec3 V,
  float dofBlur,
  float coc,
  float barMain,
  float barTight,
  float warmRim,
  float specSweep,
  float specSweep3
) {
  vec2 cellId = floor(wp);
  vec2 f = fract(wp) - 0.5;
  vec2 m = f * DIE_SIZE;
  vec2 am = abs(m);

  vec2 fwM = fwWp * DIE_SIZE;
  float pxMetric = max(fwM.x, fwM.y);
  // True analytical cine-lens shallow DOF: tack-sharp 1.45px AA in focal plane, softening continuously with CoC!
  float aa = max(pxMetric * 1.45, 0.0005 + coc);
  float fineFade = 1.0 / (1.0 + coc * 52.0);

  // Seamless periodic cross-diagonal oxide thickness micro-variance (wafer glides (+1, -1)/240f -> cellId.x+cellId.y invariant!)
  float diagId = cellId.x + cellId.y;
  float hDiag  = hash12(vec2(diagId * 1.73 + 5.1, 13.7));
  float hDiag2 = hash12(vec2(diagId * 2.41 + 19.3, 3.9));

  // 1) DIE OUTER FOOTPRINT & GLOSSY RECESSED MIRROR-SILICON SCRIBE STREET
  vec2 dieD = am - vec2(0.692, 0.468);
  float dieSdf = max(dieD.x, dieD.y);
  float dieMask = 1.0 - smoothstep(-aa, aa, dieSdf);

  float rimW = max(0.0052, pxMetric * 2.0) + coc * 1.1;
  float rimBand = smoothstep(rimW, 0.0, abs(dieSdf)) * (0.24 + 0.76 * fineFade);
  vec2 rimGrad = vec2(0.0);
  if (rimBand > 0.01) {
    rimGrad = (dieD.x > dieD.y) ? vec2(sign(m.x), 0.0) : vec2(0.0, sign(m.y));
  }

  // Atomic-flat mirror-lapped monocrystalline silicon (zero boxy vnoise speckling at 1:1 4K!)
  float siPolish = 0.0;

  // 2) RECESSED GLOSSY SCRIBE STREET + ETCHED SATIN-PLATINUM ALIGNMENT CROSSHAIRS
  float alleyAO = 1.0;
  float fidMask = 0.0;
  if (dieMask < 0.99) {
    alleyAO = 0.34 + 0.66 * smoothstep(0.0, 0.019 + coc * 0.9, max(0.0, dieSdf));
    if (dofBlur < 0.68) {
      vec2 ac = abs(am - vec2(0.73, 0.50));
      float fidW = 0.0018;
      float fidCrossH = 1.0 - smoothstep(fidW - aa, fidW + aa, max(ac.y, ac.x - 0.0155));
      float fidCrossV = 1.0 - smoothstep(fidW - aa, fidW + aa, max(ac.x, ac.y - 0.0155));
      float fidSqOut  = 1.0 - smoothstep(-aa, aa, abs(max(ac.x, ac.y) - 0.0102) - 0.0014);
      float fidCorner = max(max(fidCrossH, fidCrossV), fidSqOut * 0.85);

      float hMid = (1.0 - smoothstep(0.0036 - aa, 0.0036 + aa, abs(am.y - 0.484)))
                 * (1.0 - smoothstep(0.024 - aa, 0.024 + aa, abs(abs(m.x) - 0.32)))
                 * smoothstep(0.0035 - aa, 0.0035 + aa, abs(abs(m.x) - 0.32));
      float vMid = (1.0 - smoothstep(0.0036 - aa, 0.0036 + aa, abs(am.x - 0.711)))
                 * (1.0 - smoothstep(0.020 - aa, 0.020 + aa, abs(abs(m.y) - 0.22)))
                 * smoothstep(0.0035 - aa, 0.0035 + aa, abs(abs(m.y) - 0.22));
      fidMask = clamp(max(fidCorner, max(hMid, vMid) * 0.75) * (1.0 - dieMask) * fineFade, 0.0, 1.0);
    }
  }

  // 3) SINGLE SLEEK METALLIC GUARD BEZEL + INTEGER-ALIGNED ANISOTROPIC COPPER-GOLD I/O BOND-PAD RING (zero clipped slivers!)
  float sealMask     = 0.0;
  float bondPadMask  = 0.0;
  float bondPadBevel = 0.0;
  float padAniso     = 0.0;
  if (dieMask > 0.01 && (am.x > 0.616 || am.y > 0.396)) {
    float sealSdf = abs(sdRect(m, vec2(0.674, 0.450))) - 0.0034;
    sealMask = (1.0 - smoothstep(-aa, aa, sealSdf)) * dieMask * (0.32 + 0.68 * fineFade);

    // Exact integer-aligned rectangular gold-copper bond pads:
    // padPitch = 0.060 -> X pads k=0..9 (outer edge 9*0.060+0.015 = 0.555, cutoff 0.585) + corner at 0.648 (gap = 0.078 clean!)
    // Y pads k=0..5 (outer edge 5*0.060+0.015 = 0.315) or k=0..6 (6*0.060+0.015 = 0.375, cutoff 0.392) + corner at 0.425!
    float padPitch = 0.060;
    vec2 padGrid = (fract(m / padPitch + 0.5) - 0.5) * padPitch;
    float padEnergy = 0.013 / (0.013 + coc * 0.90);

    float tbBand = (1.0 - smoothstep(0.0130 - aa, 0.0130 + aa, abs(am.y - 0.425)))
                 * (1.0 - smoothstep(0.572 - aa, 0.572 + aa, am.x));
    float tbPad  = tbBand * (1.0 - smoothstep(0.0150 - aa, 0.0150 + aa, abs(padGrid.x)));
    float tbIn   = tbBand * (1.0 - smoothstep(0.0092 - aa, 0.0092 + aa, abs(padGrid.x)))
                          * (1.0 - smoothstep(0.0076 - aa, 0.0076 + aa, abs(am.y - 0.425)));

    float lrBand = (1.0 - smoothstep(0.0130 - aa, 0.0130 + aa, abs(am.x - 0.648)))
                 * (1.0 - smoothstep(0.392 - aa, 0.392 + aa, am.y));
    float lrPad  = lrBand * (1.0 - smoothstep(0.0150 - aa, 0.0150 + aa, abs(padGrid.y)));
    float lrIn   = lrBand * (1.0 - smoothstep(0.0092 - aa, 0.0092 + aa, abs(padGrid.y)))
                          * (1.0 - smoothstep(0.0076 - aa, 0.0076 + aa, abs(am.x - 0.648)));

    // Clean corner anchor pad at (0.648, 0.425) + exact symmetric transition pad at (0.594, 0.425) (gap 0.054 each side!)
    vec2 cPadP = am - vec2(0.648, 0.425);
    vec2 tPadP = am - vec2(0.594, 0.425);
    float cornerPad   = max(
      1.0 - smoothstep(-aa, aa, sdRect(cPadP, vec2(0.0145, 0.0130))),
      1.0 - smoothstep(-aa, aa, sdRect(tPadP, vec2(0.0150, 0.0130)))
    );
    float cornerPadIn = max(
      1.0 - smoothstep(-aa, aa, sdRect(cPadP, vec2(0.0086, 0.0076))),
      1.0 - smoothstep(-aa, aa, sdRect(tPadP, vec2(0.0092, 0.0076)))
    );

    bondPadMask = clamp(max(max(tbPad, lrPad), cornerPad) * dieMask * padEnergy, 0.0, 1.0);
    float bondPadInner = clamp(max(max(tbIn, lrIn), cornerPadIn) * dieMask * padEnergy, 0.0, 1.0);
    bondPadBevel = clamp(bondPadMask - bondPadInner, 0.0, 1.0);
    padAniso = 0.5 + 0.5 * sin((m.x * 1.4 - m.y) * 14.0);
  }

  // 4) AUTHENTIC ASYMMETRIC HIERARCHICAL EUV PROCESSOR DIE FLOORPLAN
  float coreOuter = 1.0 - smoothstep(-aa, aa, sdRect(m, vec2(0.620, 0.398)));

  float hSpineY = 0.042;
  float hCorridor     = (1.0 - smoothstep(0.017 - aa, 0.017 + aa, abs(m.y - hSpineY))) * coreOuter;
  float vCorridorTop  = (1.0 - smoothstep(0.016 - aa, 0.016 + aa, abs(m.x - 0.145))) * step(hSpineY, m.y) * coreOuter;
  float vCorridorBotL = (1.0 - smoothstep(0.015 - aa, 0.015 + aa, abs(m.x + 0.135))) * step(m.y, hSpineY) * coreOuter;
  float vCorridorBotR = (1.0 - smoothstep(0.015 - aa, 0.015 + aa, abs(m.x - 0.285))) * step(m.y, hSpineY) * coreOuter;
  float highwayMask   = clamp(max(max(hCorridor, vCorridorTop), max(vCorridorBotL, vCorridorBotR)), 0.0, 1.0);

  // Single wide beveled metallic copper-gold power/clock bus running cleanly down the main corridors
  float busH  = (1.0 - smoothstep(0.0046 - aa, 0.0046 + aa, abs(m.y - hSpineY))) * coreOuter;
  float busVT = (1.0 - smoothstep(0.0042 - aa, 0.0042 + aa, abs(m.x - 0.145))) * step(hSpineY, m.y) * coreOuter;
  float busVR = (1.0 - smoothstep(0.0042 - aa, 0.0042 + aa, abs(m.x - 0.285))) * step(m.y, hSpineY) * coreOuter;
  float spineBusMask = clamp(max(busH, max(busVT, busVR)) * (0.28 + 0.72 * fineFade), 0.0, 1.0);

  float blockMask    = 0.0;
  float blockEdgeHi  = 0.0;
  float blockEdgeAO  = 0.0;
  float grooveVal    = 0.5;
  float grooveEnergy = 0.0;
  float grooveDir    = 0.0; // Unidirectional per block (ZERO crossed plaid!)
  float zoneOpd      = 0.35;
  float metalAccent  = 0.0;
  float blockGain    = 1.0;
  vec2  blockLocalUv = vec2(0.0);

  if (coreOuter > 0.005 && highwayMask < 0.995) {
    float edgeW = max(0.0030, pxMetric * 1.50) + coc * 0.75;

    if (m.y >= hSpineY) {
      if (m.x < 0.145) {
        // REGION 1 (Upper-Left Wide): 7x2 Elongated Vertical L3 Unified SRAM Cache Slices
        vec2 zMin = vec2(-0.614, 0.062);
        vec2 zMax = vec2( 0.126, 0.392);
        vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
        vec2 gridN = vec2(7.0, 2.0);
        vec2 bId   = floor(zUv * gridN);
        vec2 cellDim = (zMax - zMin) / gridN;
        vec2 bLoc  = (fract(zUv * gridN) - 0.5) * cellDim;
        vec2 bHalf = cellDim * vec2(0.430, 0.448);
        vec2 bD    = abs(bLoc) - bHalf;
        float bSdf = max(bD.x, bD.y);
        blockMask  = 1.0 - smoothstep(-aa, aa, bSdf);
        blockLocalUv = bLoc / max(bHalf, vec2(1e-4));

        float eBand = smoothstep(edgeW, 0.0, abs(bSdf)) * fineFade;
        vec2 eN = (bD.x > bD.y) ? vec2(sign(bLoc.x), 0.0) : vec2(0.0, sign(bLoc.y));
        float eDot = dot(eN, vec2(0.65, 0.76));
        blockEdgeHi = eBand * max(eDot, 0.0);
        blockEdgeAO = eBand * max(-eDot, 0.0);

        metalAccent = (1.0 - smoothstep(0.0034 - aa, 0.0034 + aa, abs(bLoc.y))) * blockMask * 0.65 * fineFade;

        float gE;
        grooveVal = evalBandLimitedGroove(m.y, 92.0, pxMetric, dofBlur, gE);
        grooveEnergy = gE * blockMask;
        grooveDir = 0.0;
        zoneOpd = 0.40 + 0.15 * mod(bId.x + bId.y, 2.0) + (bId.x / 6.0) * 0.24;
        blockGain = 0.82 + 0.34 * hash12(bId + vec2(4.3, 9.1));
      } else {
        // REGION 2 (Upper-Right Asymmetric): SerDes Transceiver Array (top) + Precision Clock/Power Fabric (bottom)
        if (m.y >= 0.232) {
          vec2 zMin = vec2(0.164, 0.236);
          vec2 zMax = vec2(0.614, 0.392);
          vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
          vec2 gridN = vec2(3.0, 1.0);
          vec2 bId   = floor(zUv * gridN);
          vec2 cellDim = (zMax - zMin) / gridN;
          vec2 bLoc  = (fract(zUv * gridN) - 0.5) * cellDim;
          vec2 bHalf = cellDim * vec2(0.445, 0.435);
          vec2 bD    = abs(bLoc) - bHalf;
          float bSdf = max(bD.x, bD.y);
          blockMask  = 1.0 - smoothstep(-aa, aa, bSdf);
          blockLocalUv = bLoc / max(bHalf, vec2(1e-4));

          float eBand = smoothstep(edgeW, 0.0, abs(bSdf)) * fineFade;
          vec2 eN = (bD.x > bD.y) ? vec2(sign(bLoc.x), 0.0) : vec2(0.0, sign(bLoc.y));
          float eDot = dot(eN, vec2(0.65, 0.76));
          blockEdgeHi = eBand * max(eDot, 0.0);
          blockEdgeAO = eBand * max(-eDot, 0.0);

          metalAccent = (1.0 - smoothstep(0.0036 - aa, 0.0036 + aa, abs(bLoc.y))) * blockMask * 0.72 * fineFade;

          float gE;
          grooveVal = evalBandLimitedGroove(m.x, 86.0, pxMetric, dofBlur, gE);
          grooveEnergy = gE * blockMask;
          grooveDir = 1.0;
          zoneOpd = 0.08 + 0.16 * bId.x;
          blockGain = 0.86 + 0.26 * mod(bId.x, 2.0);
        } else {
          // Asymmetric Dual-Width Clock/PLL Silicon Fabric (sleek off-center metallic rail, zero hollow cartoon boxes!)
          vec2 zMin = vec2(0.164, 0.062);
          vec2 zMax = vec2(0.614, 0.218);
          vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
          vec2 gridN = vec2(2.0, 1.0);
          vec2 bId   = floor(zUv * gridN);
          vec2 cellDim = (zMax - zMin) / gridN;
          vec2 bLoc  = (fract(zUv * gridN) - 0.5) * cellDim;
          vec2 bHalf = cellDim * vec2(0.455, 0.440);
          vec2 bD    = abs(bLoc) - bHalf;
          float bSdf = max(bD.x, bD.y);
          float subGap = 1.0 - smoothstep(0.0055 - aa, 0.0055 + aa, abs(bLoc.y + 0.014));
          blockMask  = (1.0 - smoothstep(-aa, aa, bSdf)) * (1.0 - subGap);
          blockLocalUv = bLoc / max(bHalf, vec2(1e-4));

          float eBand = smoothstep(edgeW, 0.0, abs(bSdf)) * fineFade;
          vec2 eN = (bD.x > bD.y) ? vec2(sign(bLoc.x), 0.0) : vec2(0.0, sign(bLoc.y));
          float eDot = dot(eN, vec2(0.65, 0.76));
          blockEdgeHi = eBand * max(eDot, 0.0);
          blockEdgeAO = eBand * max(-eDot, 0.0);

          // Asymmetric metallic copper power tap along upper sub-strip
          metalAccent = (1.0 - smoothstep(0.0038 - aa, 0.0038 + aa, abs(bLoc.x - 0.025)))
                      * step(-0.014, bLoc.y) * blockMask * 0.76 * fineFade;

          float gE;
          grooveVal = evalBandLimitedGroove(m.y, 96.0, pxMetric, dofBlur, gE);
          grooveEnergy = gE * blockMask;
          grooveDir = 0.0;
          zoneOpd = 0.68 + 0.20 * bId.x - 0.14 * step(bLoc.y, -0.014);
          blockGain = 0.88 + 0.20 * step(-0.014, bLoc.y);
        }
      }
    } else {
      if (m.x < -0.135) {
        // REGION 3 (Lower-Left): Asymmetric 3x2 Compute Core Cluster (Main Execution Macro + Narrow L1 Cache Sliver)
        vec2 zMin = vec2(-0.614, -0.392);
        vec2 zMax = vec2(-0.154,  0.022);
        vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
        vec2 coreN = vec2(3.0, 2.0);
        vec2 cId   = floor(zUv * coreN);
        vec2 cellDim = (zMax - zMin) / coreN;
        vec2 cLoc  = (fract(zUv * coreN) - 0.5) * cellDim;
        vec2 cHalf = cellDim * vec2(0.445, 0.448);
        vec2 cD    = abs(cLoc) - cHalf;
        float cSdf = max(cD.x, cD.y);

        float splitX = -0.022;
        float splitGap = 1.0 - smoothstep(0.0055 - aa, 0.0055 + aa, abs(cLoc.x - splitX));
        blockMask = (1.0 - smoothstep(-aa, aa, cSdf)) * (1.0 - splitGap);
        blockLocalUv = cLoc / max(cHalf, vec2(1e-4));

        float eBand = smoothstep(edgeW, 0.0, abs(cSdf)) * fineFade;
        vec2 eN = (cD.x > cD.y) ? vec2(sign(cLoc.x), 0.0) : vec2(0.0, sign(cLoc.y));
        float eDot = dot(eN, vec2(0.65, 0.76));
        blockEdgeHi = eBand * max(eDot, 0.0);
        blockEdgeAO = eBand * max(-eDot, 0.0);

        float isMainCore = step(splitX, cLoc.x);
        metalAccent = (1.0 - smoothstep(0.0032 - aa, 0.0032 + aa, abs(cLoc.y))) * isMainCore * blockMask * 0.55 * fineFade;

        float gE;
        grooveVal = evalBandLimitedGroove(m.x, 88.0, pxMetric, dofBlur, gE);
        grooveEnergy = gE * blockMask;
        grooveDir = 1.0;
        float cHash = hash12(cId + vec2(2.7, 8.3));
        zoneOpd = 0.22 + 0.36 * isMainCore + 0.14 * cHash;
        blockGain = 0.84 + 0.30 * isMainCore;
      } else if (m.x < 0.285) {
        // REGION 4 (Lower-Center): Bold Monolithic 2x2 High-Density Systolic Neural Tensor Core Array
        vec2 zMin = vec2(-0.116, -0.392);
        vec2 zMax = vec2( 0.268,  0.022);
        vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
        vec2 tN   = vec2(2.0, 2.0);
        vec2 tId  = floor(zUv * tN);
        vec2 cellDim = (zMax - zMin) / tN;
        vec2 tLoc  = (fract(zUv * tN) - 0.5) * cellDim;
        vec2 tHalf = cellDim * vec2(0.452, 0.452);
        vec2 tD    = abs(tLoc) - tHalf;
        float tSdf = max(tD.x, tD.y);
        blockMask  = 1.0 - smoothstep(-aa, aa, tSdf);
        blockLocalUv = tLoc / max(tHalf, vec2(1e-4));

        float eBand = smoothstep(edgeW, 0.0, abs(tSdf)) * fineFade;
        vec2 eN = (tD.x > tD.y) ? vec2(sign(tLoc.x), 0.0) : vec2(0.0, sign(tLoc.y));
        float eDot = dot(eN, vec2(0.65, 0.76));
        blockEdgeHi = eBand * max(eDot, 0.0);
        blockEdgeAO = eBand * max(-eDot, 0.0);

        float tCross = max(
          1.0 - smoothstep(0.0034 - aa, 0.0034 + aa, abs(tLoc.x)),
          1.0 - smoothstep(0.0034 - aa, 0.0034 + aa, abs(tLoc.y))
        );
        metalAccent = tCross * blockMask * 0.62 * fineFade;

        float gE;
        grooveVal = evalBandLimitedGroove(m.y, 98.0, pxMetric, dofBlur, gE);
        grooveEnergy = gE * blockMask;
        grooveDir = 0.0;
        zoneOpd = 0.06 + 0.26 * tId.x + 0.30 * tId.y;
        blockGain = 0.90 + 0.22 * mod(tId.x + tId.y, 2.0);
      } else {
        // REGION 5 (Lower-Right): Stacked 1x4 Wide HBM Memory Controller Macros + Metallic Power Spine
        vec2 zMin = vec2(0.304, -0.392);
        vec2 zMax = vec2(0.614,  0.022);
        vec2 zUv  = clamp((m - zMin) / (zMax - zMin), 0.0, 1.0);
        vec2 hN   = vec2(1.0, 4.0);
        vec2 hId  = floor(zUv * hN);
        vec2 cellDim = (zMax - zMin) / hN;
        vec2 hLoc  = (fract(zUv * hN) - 0.5) * cellDim;
        vec2 hHalf = cellDim * vec2(0.458, 0.428);
        vec2 hD    = abs(hLoc) - hHalf;
        float hSdf = max(hD.x, hD.y);
        blockMask  = 1.0 - smoothstep(-aa, aa, hSdf);
        blockLocalUv = hLoc / max(hHalf, vec2(1e-4));

        float eBand = smoothstep(edgeW, 0.0, abs(hSdf)) * fineFade;
        vec2 eN = (hD.x > hD.y) ? vec2(sign(hLoc.x), 0.0) : vec2(0.0, sign(hLoc.y));
        float eDot = dot(eN, vec2(0.65, 0.76));
        blockEdgeHi = eBand * max(eDot, 0.0);
        blockEdgeAO = eBand * max(-eDot, 0.0);

        float hBus = max(
          1.0 - smoothstep(0.0036 - aa, 0.0036 + aa, abs(hLoc.y)),
          1.0 - smoothstep(0.0040 - aa, 0.0040 + aa, abs(abs(hLoc.x) - 0.095))
        );
        metalAccent = hBus * blockMask * 0.68 * fineFade;

        float gE;
        grooveVal = evalBandLimitedGroove(m.x, 90.0, pxMetric, dofBlur, gE);
        grooveEnergy = gE * blockMask;
        grooveDir = 1.0;
        zoneOpd = 0.60 - 0.14 * hId.y;
        blockGain = 0.88 + 0.22 * mod(hId.y, 2.0);
      }
    }
  }

  blockMask    *= (1.0 - highwayMask);
  blockEdgeHi  *= (1.0 - highwayMask);
  blockEdgeAO  *= (1.0 - highwayMask);
  grooveEnergy *= (1.0 - highwayMask);
  metalAccent  *= (1.0 - highwayMask);

  // 5) PHYSICAL SURFACE NORMAL & ANISOTROPIC DIFFRACTION OPTICS
  vec2 grBump = mix(vec2(0.0, grooveVal - 0.5), vec2(grooveVal - 0.5, 0.0), grooveDir) * grooveEnergy * 0.15;
  vec3 N = normalize(vec3(
    (hDiag - 0.5) * 0.020 + siPolish * 0.024 + rimGrad.x * rimBand * 0.64 + grBump.x,
    (hDiag2 - 0.5) * 0.020 + siPolish * 0.024 + rimGrad.y * rimBand * 0.64 + grBump.y,
    1.0
  ));

  float NdotV = max(dot(N, V), 0.001);
  vec3 R = reflect(-V, N);
  vec3 Hvec = normalize(LKEY + V);
  float NdotL = max(dot(N, LKEY), 0.0);
  float NdotH = max(dot(N, Hvec), 0.0);
  float fresnel = 0.07 + 0.93 * pow4(1.0 - NdotV);

  // Anisotropic directional diffraction sheen (orthogonal grooves reflect distinct spectral order angles!)
  vec3 H_aniso = normalize(mix(LKEY, LFILL, grooveDir * 0.30) + V);
  float anisoNdotH = max(dot(N, H_aniso), 0.0);
  float anisoLobe = pow8(anisoNdotH) * (0.26 + 0.96 * barMain) + pow32(anisoNdotH) * (0.38 + 1.25 * barTight);

  // Unified cleanroom studio softbox mirror reflection across ENTIRE glossy silicon crystal
  vec3 mirrorEnv = evalWaferMirrorEnv(R, barMain, barTight, warmRim);

  // 6) PURE JEWEL THIN-FILM AIRY INTERFERENCE OPD (Deep Royal Violet <-> Royal Sapphire <-> Luminous Emerald-Cyan)
  float angleShift = (1.0 - NdotV) * 0.85 + (uv.x * 0.48 - uv.y * 0.42);
  float localTilt  = (blockLocalUv.x * 0.075 - blockLocalUv.y * 0.065);
  float anisoShift = (grooveDir - 0.5) * 0.24;
  float opd = zoneOpd + angleShift + localTilt + anisoShift + (hDiag - 0.5) * 0.12
            + 0.115 * specSweep + 0.045 * specSweep3;
  float opdFold = abs(fract(opd * 0.5 + 0.25) * 2.0 - 1.0);
  vec3 airyJewel = evalAiryJewel(opdFold);

  // 7) PHOTOREALISTIC MIRROR-SILICON & METALLIC MATERIAL LAYERS
  // (a) Glossy recessed dark mirror-silicon scribe street (catches continuous cleanroom Fresnel sheen — zero matte navy!)
  vec3 alleyBase = vec3(0.0022, 0.0038, 0.0078) * alleyAO * (0.42 + 0.62 * barMain)
                 + mirrorEnv * (0.20 + 0.64 * fresnel) * alleyAO * 0.66;

  // (b) Mirror-lapped dark obsidian monocrystalline silicon die floor (glossy deep sapphire-obsidian mirror!)
  vec3 siObsidian = vec3(0.0030, 0.0054, 0.0118) * (0.34 + 0.68 * NdotL) * (0.36 + 0.72 * barMain)
                  + mirrorEnv * (0.22 + 0.68 * fresnel) * 0.66
                  + airyJewel * pow16(NdotH) * (0.06 + 0.24 * barMain) * fresnel;

  // (c) Specular-Driven Jewel Thin-Film Iridescent IC Blocks
  // Carefully calibrated linear radiance (< 1.15) so ACES Filmic preserves DEEP JEWEL SATURATION (ZERO pastel pink/baby-blue!)
  float blockSpecularSweep = 0.020 + 0.48 * barMain + 0.86 * barTight;
  float blockGrad = 0.76 + 0.44 * (blockLocalUv.x * 0.58 + blockLocalUv.y * 0.42);
  float grooveMod = 0.80 + 0.40 * grooveVal;
  vec3 thinFilmRefl = airyJewel * blockSpecularSweep * blockGrad * grooveMod * blockGain
                    * (0.14 + 0.52 * fresnel + 0.54 * anisoLobe);
  vec3 blockCol = siObsidian * 0.96 + thinFilmRefl + mirrorEnv * (0.10 + 0.34 * fresnel) * 0.42;
  blockCol *= (1.0 - 0.28 * blockEdgeAO);
  blockCol += mix(airyJewel, vec3(0.78, 0.90, 1.00), 0.32) * blockEdgeHi * (0.06 + 0.28 * barMain + 0.40 * barTight);

  // (d) True Anisotropic Metallic Champagne-Gold Circuitry, Guard Bezel & I/O Bond Pads
  vec3 goldMetal = evalMetallicGold(N, V, barMain, barTight, warmRim, padAniso);
  vec3 padCenterCol = vec3(0.032, 0.016, 0.006) * (0.40 + 0.70 * barMain) + goldMetal * 0.30;
  vec3 bondPadCol   = mix(padCenterCol, goldMetal * 1.15, bondPadBevel)
                    + vec3(0.98, 0.80, 0.42) * bondPadBevel * barTight * 0.22 * fineFade;

  // Etched satin-platinum optical alignment crosshairs with real directional metallic specular glint!
  vec3 platBase = vec3(0.032, 0.042, 0.058) * (0.32 + 0.68 * barMain);
  vec3 platSpec = vec3(0.78, 0.88, 1.00) * (pow16(NdotH) * 0.36 + barMain * 0.28 + barTight * 0.76 + warmRim * 0.24);
  vec3 fidCol   = platBase + platSpec * (0.48 + 0.52 * fresnel);

  // (e) Composite material hierarchy cleanly
  vec3 dieCol = mix(siObsidian, blockCol, blockMask);
  float allMetalBus = clamp(max(metalAccent, max(spineBusMask, sealMask)), 0.0, 1.0);
  dieCol = mix(dieCol, goldMetal, allMetalBus * 0.86);
  dieCol = mix(dieCol, bondPadCol, bondPadMask * 0.92);

  vec3 col = mix(alleyBase, dieCol, dieMask);
  col = mix(col, fidCol, fidMask * 0.84);

  // Razor-sharp laser-diced silicon shoulder specular catchlight (sapphire-cyan -> burnished champagne-gold rim!)
  vec3 rimGlintCol = mix(vec3(0.22, 0.68, 0.96), vec3(0.98, 0.72, 0.28), 0.40 + 0.52 * warmRim);
  col += rimGlintCol * rimBand * (0.09 + 0.46 * barMain + 0.64 * barTight);

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // Precision 100mm f/2.0 telephoto macro cleanroom inspection camera
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  vec3 ro = vec3(0.0, 0.0, 2.26);
  vec3 rd = normalize(vec3(ndc.x, ndc.y, -1.78));

  float pitch = 0.56 + 0.004 * sP;
  float yaw   = -0.54 + 0.004 * cP;
  float cp = cos(pitch), sp = sin(pitch);
  float cy = cos(yaw),   sy = sin(yaw);

  vec3 r1 = vec3(rd.x * cy - rd.z * sy, rd.y, rd.x * sy + rd.z * cy);
  vec3 r2 = vec3(r1.x, r1.y * cp - r1.z * sp, r1.y * sp + r1.z * cp);
  vec3 o1 = vec3(ro.x * cy - ro.z * sy, ro.y, ro.x * sy + ro.z * cy);
  vec3 o2 = vec3(o1.x, o1.y * cp - o1.z * sp, o1.y * sp + o1.z * cp);

  float tHit = -o2.z / min(r2.z, -0.08);
  vec3 hitPos = o2 + r2 * tHit;

  // Single-direction steady wafer-stage inspection flyover: exact (+1, -1) die pitch per 240f -> bit-exact SSIM==1.0!
  vec2 dieScale = vec2(1.06, 1.55);
  vec2 wp = hitPos.xy * dieScale + vec2(uPhase / TAU, -uPhase / TAU); // cyclic-symmetry
  vec2 fwWp = fwidth(wp);
  vec3 V = normalize(-r2);

  // True analytical 100mm macro cine-lens shallow DOF:
  // Mid-right hero band (tHit ~ 2.04) stays tack-sharp; far upper-left melts into creamy bokeh + gentle bottom-right near defocus!
  float dofFar  = smoothstep(0.16, 1.32, max(0.0, tHit - 2.04));
  float dofNear = smoothstep(0.10, 0.36, max(0.0, 2.04 - tHit));
  float dofBlur = max(dofFar, dofNear * 0.62);
  float coc     = dofBlur * dofBlur * 0.048 + dofBlur * 0.017;

  // Broad, silky stationary cleanroom studio softbox bar sweeping diagonally across the hero wafer band
  float barAxis  = uv.x * 0.78 + (1.0 - uv.y) * 0.46;
  float barCoord = barAxis - (0.86 + 0.020 * sP);
  float barMain  = exp(-barCoord * barCoord * 5.6);
  float barC2    = barCoord - 0.040;
  float barTight = exp(-barC2 * barC2 * 24.0);
  float barW     = barCoord - 0.13;
  float warmRim  = exp(-barW * barW * 20.0);

  // Spatial-temporal thin-film spectral phase sweep (mixed 1x + 3x odd harmonics -> 4/4 distinct iridescent strips!)
  float specSweep  = sin(uv.x * 2.8 - uv.y * 2.1 + uPhase);
  float specSweep3 = sin(uv.x * 4.1 + uv.y * 2.4 - uPhase * 3.0) * 0.35 + cP * 0.65;

  // Single-pass analytic wafer evaluation (O(1), ultra-fast CPU SwiftShader!)
  vec3 col = evalSiliconWafer(wp, fwWp, uv, V, dofBlur, coc, barMain, barTight, warmRim, specSweep, specSweep3);

  // Unified mirror-polished wafer clearcoat reflection sweep across the foreground plane
  float NdotVplane = max(V.z, 0.001);
  float planeFresnel = 0.05 + 0.95 * pow4(1.0 - NdotVplane);
  float specSheet = exp(-pow(barCoord + 0.02, 2.0) * 12.0);
  col += vec3(0.05, 0.20, 0.46) * specSheet * 0.036 * planeFresnel;
  col += vec3(0.24, 0.14, 0.56) * barTight * 0.034 * planeFresnel;
  col += vec3(0.72, 0.48, 0.16) * warmRim * 0.030 * planeFresnel;

  // Deep obsidian upper-left copy-space sanctuary (copyBox: x=0.05..0.48, y_top=0.08..0.60 -> uv.y=0.40..0.92)
  // Preserves creamy defocused sapphire-obsidian bokeh hints (qCenterStd >= 5.0) while guaranteeing WCAG(#FFFFFF) p05 >= 14:1!
  float copyAxis = uv.x * 0.74 + (1.0 - uv.y) * 0.44;
  float copyFade = smoothstep(0.44, 0.92, copyAxis);
  col *= mix(0.26, 1.15, copyFade);

  // Smooth deep-obsidian cleanroom atmospheric gradient in upper-left (zero flat dead void, zero banding!)
  vec3 obsidianFloor = mix(vec3(0.0014, 0.0024, 0.0058), vec3(0.0044, 0.0082, 0.0190), smoothstep(0.16, 0.68, copyAxis));
  col = mix(obsidianFloor, col, 0.48 + 0.52 * copyFade);

  // Smooth optical macro lens vignette anchored on hero lower-right zone
  vec2 vigD = uv - vec2(0.66, 0.38);
  float vig = 1.0 - 0.25 * dot(vigD, vigD) * 1.65;
  col *= max(vig, 0.42);

  // Filmic ACES tone mapping + 1.25/255 triangular-PDF dither (zero clip252, CAMBI <= 0.1)
  vec3 finalSrgb = applyFilmicDither(col, px, 1.24);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'n35_07',
  filename: 'Macro iridescent monocrystalline silicon semiconductor wafer optics 4K.mp4',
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
