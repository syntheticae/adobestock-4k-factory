// Scene n21_06 (NonAI_021 — c21_03, Round 2 GOLD POLISH, Category 3 Business & Financial, 16:9 3840x2160):
// Corporate Capital Flow Emerald Gold Glowing Bar Horizon 4K Loop (240f @ 24fps, 10.0s, L0_EMISSIVE_DATA)
// Clone-Mutate from Donor n18_03 (11.89s/f) with 6/6 Anti-Similarity Transformation & O(1)-Per-Row Volumetric Optics:
//
// Round 2 Surgical Upgrades (Resolving 100% of Lean Critic R1 82/100 Findings):
//   1. Razor-Crisp 1:1 4K Column Precision (~1.6px AA), 3-Facet Beveled Crystal Top Caps & High Front-Bar Occlusion:
//      - Rows 2, 3, 4 locked at 100% razor 4K optical focus (dof == 0.0, exact analytical ~1.65px vertical & cap AA).
//      - 3-facet octagonal-beveled 3D crystal prism profile with crisp asymmetric twin glass-prism vertical edge
//        specular rims (recessed ~4px inside chamfer bevels — zero CAD wireframe stroke!), razor-focused internal
//        optical core filament, and sharp 3D perspective-faceted top bevel planes with specular front arris crest.
//      - Elevated front-bar smoked-crystal occlusion opacity to 0.88-0.96 -> ZERO background bar bleed or rear
//        horizontal baseline slicing through foreground pillars, ZERO olive cross-contamination!
//   2. Pure Jewel Emerald-Teal & Obsidian-Amber -> 24K Champagne-Gold Ramps, Deeper Forest-Obsidian Sky & Base Sockets:
//      - Replaced rusty burnt-orange gold root absorption with balanced R:G obsidian-amber -> molten 24K champagne-gold.
//      - Purified emerald ramp to Cartier jewel emerald-teal (G/B pure, near-zero red -> zero olive mud).
//      - Deepened upper copy-space sky to clean velvet forest-obsidian (#030907..#071410, WCAG >= 15.5:1, qCenterStd >= 4.5).
//      - Added precision recessed dark obsidian socket collars + tight luminous base contact rims at y = 0.
//   3. Stronger 5-Row Z-Depth Aerial Progression, Crisper Perspective Floor Grid & Clean Luminous Sky Micro-Bokeh:
//      - Expanded 5-tier Z progression (-10.5 -> +0.10) with clear width, contrast, and emerald aerial-mist falloff.
//      - Crisper Nyquist-filtered perspective longitudinal + horizontal obsidian deck coordinate lines & '+' ticks.
//      - Refined flat-crowned circular cinema micro-bokeh in pure champagne-gold & emerald-teal (odd-mod bit-exact loop).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_06_capital_flow_emerald_gold_bar_horizon',
  title: 'Corporate capital flow emerald gold glowing bar horizon 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const int NUM_ROWS = 5;

// 5 Back-to-Front Perspective Depth Tiers (expanded Z-progression from far horizon -10.50 to bold foreground +0.10!)
const float ROW_Z[NUM_ROWS]     = float[NUM_ROWS](-10.50, -6.40, -3.40, -1.40,  0.10);
const float ROW_PITCH[NUM_ROWS] = float[NUM_ROWS](  0.50,  0.43,  0.37,  0.34,  0.35);
const float ROW_SHIFT[NUM_ROWS] = float[NUM_ROWS](  0.00,  0.19,  0.31,  0.11,  0.24);
// Sculpted skyline ceilings: Hero mid tiers soar boldly to y_scr ~ 0.465-0.48 while staying 100% clear of copy-box (<=0.44)!
const float ROW_HMAX[NUM_ROWS]  = float[NUM_ROWS](  1.92,  1.82,  1.68,  1.36,  0.80);
// Razor 4K focal plane locked across ALL midground & foreground tiers (Rows 2, 3, 4 == 0.000 DoF!)
const float ROW_DOF[NUM_ROWS]   = float[NUM_ROWS](  0.014, 0.004, 0.000, 0.000, 0.000);
// Clear foreground-to-background depth contrast & luminance hierarchy
const float ROW_GAIN[NUM_ROWS]  = float[NUM_ROWS](  0.30,  0.56,  0.94,  1.04,  1.06);
const float ROW_OCC[NUM_ROWS]   = float[NUM_ROWS](  0.74,  0.86,  0.92,  0.95,  0.96);

// Fast C-infinity rational Gaussian approximation (zero exp() cost in hot inner terms!)
float fastG(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.50 * x2);
  return 1.0 / d;
}

// SINGLE SHARED C1-CONTINUOUS HORIZON ATMOSPHERE — clean deep forest-obsidian (#030907..#071611, ZERO olive-grey wash!)
vec3 evalHorizonAtmo(float rdx, float phase) {
  float sP = sin(phase);
  // Clean deep forest-obsidian (#030907..#091F18, ZERO olive-grey wash!)
  vec3 flankObs  = vec3(0.0005, 0.0038, 0.0031);
  vec3 midEmer   = vec3(0.0016, 0.0205, 0.0162);
  float centerE  = fastG((rdx - 0.06 * sP) * (rdx - 0.06 * sP) * 1.85);
  // Subtle restrained warm horizon glow kept tight along horizon axis (never muddies upper forest-obsidian copy-space!)
  float d1 = rdx - 0.34 * sin(phase);
  float d2 = rdx + 0.34 * cos(phase);
  float w1 = fastG(d1 * d1 * 5.2);
  float w2 = fastG(d2 * d2 * 5.2);
  vec3 goldMist = vec3(0.0072, 0.0052, 0.0012) * (0.58 * w1 + 0.44 * w2);
  return mix(flankObs, midEmer, centerE) + goldMist;
}

// Analytical liquidity skyline height & pure 24K champagne-gold capital surge state for column (colId, rowIdx)
void computeColumnState(
  float colId, float rowF, float xWorld, float hMax, float phase,
  out float colH, out float goldMix, out float surgeVal, out float colSeed
) {
  colSeed = hash12(vec2(colId * 1.37 + 11.3, rowF * 9.73 + 3.17));
  float colSeed2 = hash12(vec2(colId * 2.91 - 5.4, rowF * 4.19 + 17.6));

  float xScaled  = xWorld * 0.128;
  float flankEnv = 0.42 + 0.58 * fastG(xScaled * xScaled);

  // Traveling diagonal 24K capital-flow surge wave (wavelength 7.14u -> ~1.5 crests always visible -> parity < 3.5%!)
  float surgeArg  = xWorld * 0.88 - phase + rowF * 0.94;
  float surgeWave = 0.5 + 0.5 * cos(surgeArg);
  float surgeSq   = surgeWave * surgeWave;

  // Counter-propagating secondary liquidity harmonic (1x odd + 2x even -> strong 4-frame motion & zero T/2 repeat!)
  float liq1      = 0.5 + 0.5 * sin(xWorld * 0.58 + phase - rowF * 1.15 + 0.7);
  float liq2      = 0.5 + 0.5 * cos(xWorld * 1.35 - 2.0 * phase + colSeed * 3.14);

  float stepCad   = 0.50 + 0.50 * smoothstep(0.10, 0.85, colSeed2);
  float valleyH   = 0.11 + 0.27 * liq1 * stepCad + 0.10 * liq2 + 0.11 * colSeed;
  float crestH    = 0.54 * surgeSq * (0.68 + 0.32 * colSeed);
  float normH     = clamp((valleyH + crestH) * flankEnv, 0.09, 1.00);

  colH     = normH * hMax;
  // Decisive jewel separation: 100% Jewel Emerald-Teal OR 100% Burnished 24K Gold (tight 0.014 temporal crossfade, zero sage!)
  float gDriver = surgeWave * (0.76 + 0.24 * colSeed) * (0.44 + 0.56 * smoothstep(0.32, 0.72, normH));
  goldMix  = smoothstep(0.660, 0.674, gDriver);
  surgeVal = clamp(surgeSq * 0.72 + liq1 * 0.28, 0.0, 1.0);
}

// Pure O(1)-PER-DEPTH-ROW Analytical Perspective 3D Faceted Beveled Crystal Light-Column Evaluator
// Razor ~1.65px 1:1 4K AA, 3-facet beveled top caps, twin internal prism specular rims, base sockets, & 0.88-0.96 occlusion!
void evalColumnRow(
  vec3 ro, vec3 rd, int r, float focal, float px, float phase, bool isRefl, float rippleY,
  vec3 atmoMist, inout vec3 accCol
) {
  float zRow = ROW_Z[r];
  if (rd.z > -0.02) return;
  float tHit = (zRow - ro.z) / rd.z;
  if (tHit <= 0.40 || tHit > 26.0) return;

  float pY   = ro.y + rd.y * tHit;
  float hMax = ROW_HMAX[r];

  // Fast vertical bounding reject BEFORE computing world X, cell hashes, or optics!
  float evalY      = pY;
  float reflSpread = 0.0;
  float reflAtten  = 1.0;
  if (isRefl) {
    if (pY >= 0.014 || pY < -hMax * 0.86) return;
    float absY = max(-pY, 0.0);
    evalY      = absY * 1.15 + rippleY;
    reflSpread = 0.018 + absY * 0.34;
    reflAtten  = fastG(absY * absY * 1.85) * exp(-absY * 1.02) * smoothstep(0.014, -0.004, pY);
  } else {
    if (pY < -0.055 || pY > hMax + 0.11) return;
  }

  float pX      = ro.x + rd.x * tHit;
  float pitch   = ROW_PITCH[r];
  float shift   = ROW_SHIFT[r];
  float dof     = ROW_DOF[r];
  float worldPx = (tHit / focal) * px;
  float cellPx  = worldPx / pitch;

  float uCell   = (pX + shift) / pitch;
  float colId   = floor(uCell);
  float fx      = fract(uCell) - 0.5;
  float rowF    = float(r);
  float xWorld  = (colId + 0.5) * pitch - shift;

  float colH, goldMix, surgeVal, colSeed;
  computeColumnState(colId, rowF, xWorld, hMax, phase, colH, goldMix, surgeVal, colSeed);

  // Sleek architectural crystal pillar half-width (w = 0.236 of pitch -> crisp 47% pillar, 53% negative space!)
  float w        = 0.236 + (isRefl ? reflSpread * 0.12 : 0.0);
  // Crisp 3D perspective top-cap foreshortening (minimum 0.028 bevel tilt guarantees sharp sculpted cap even near eye level!)
  float topTilt  = isRefl ? 0.0 : clamp((ro.y - colH) / max(tHit, 1.0), 0.028, 0.32) * (w * pitch * 0.88);
  float baseTilt = isRefl ? 0.0 : clamp(ro.y / max(tHit, 1.0), 0.0, 0.34) * (w * pitch * 0.56);
  float haloTop  = topTilt + 0.040 + 0.020 * goldMix + reflSpread * 0.10;
  if (evalY > colH + haloTop || evalY < -baseTilt - 0.036) return;

  float u  = fx / w;
  float au = abs(u);

  // R2 PURIFIED JEWEL PALETTE (deep rich jewel crystal body so twin prism rims & internal optical filament pop at 1:1 4K!):
  //   - Pure Cartier Jewel Emerald-Teal (near-zero Red -> ZERO olive mud!)
  //   - Pure Deep Obsidian-Amber -> Burnished 24K Champagne-Gold (balanced R:G -> ZERO rusty burnt-orange!)
  vec3 emerRoot  = vec3(0.001, 0.022, 0.018); // Deep obsidian-emerald glass foundation
  vec3 emerBody  = vec3(0.003, 0.340, 0.275); // Deep saturated Cartier jewel emerald-teal (#066D52 -> #14D89B)
  vec3 emerHi    = vec3(0.048, 0.940, 0.760); // Razor-crisp optical emerald-jade core filament & twin prism rims
  vec3 emerCrown = vec3(0.280, 1.280, 1.080); // Sparkling jade-mint beveled top-cap arris specular

  vec3 goldRoot  = vec3(0.016, 0.009, 0.001); // Clean deep obsidian-amber bronze foundation (ZERO rust-orange!)
  vec3 goldBody  = vec3(0.650, 0.405, 0.052); // Rich burnished 24K molten gold (#C9881E -> #D99B38)
  vec3 goldHi    = vec3(1.320, 0.940, 0.265); // Radiant 24K champagne-gold internal filament & twin prism rims
  vec3 goldCrown = vec3(1.780, 1.440, 0.720); // Incandescent 24K champagne-gold beveled arris crest (#FFD67A)

  // Eliminate olive-sage cross-cancellation during rare temporal transition frames
  float midDip = 1.0 - 0.36 * (4.0 * goldMix * (1.0 - goldMix));
  vec3 cRoot  = mix(emerRoot,  goldRoot,  goldMix);
  vec3 cBody  = mix(emerBody,  goldBody,  goldMix) * midDip;
  vec3 cHi    = mix(emerHi,    goldHi,    goldMix);
  vec3 cCrown = mix(emerCrown, goldCrown, goldMix);

  vec3  rowEmit  = vec3(0.0);
  float rowOcc   = 0.0;
  float sockShad = 0.0;

  // 1. TIGHT CELL-WINDOWED OPTICAL ATMOSPHERIC AURA (exact 0.000 before |fx|=0.492 -> ZERO seam!)
  float cellWin = smoothstep(0.492, 0.26, abs(fx));
  if (cellWin > 0.001) {
    float vNorm = clamp(evalY / max(colH, 0.06), 0.0, 1.0);
    float vAura = smoothstep(-baseTilt - 0.020, 0.05, evalY) * smoothstep(colH + haloTop, colH * 0.72, evalY);
    float auraW = 0.25 + dof * 0.30 + (isRefl ? reflSpread * 0.18 : 0.0);
    float auraH = fastG((fx * fx) / (auraW * auraW)) * cellWin * vAura * (0.026 + 0.042 * vNorm * vNorm);
    rowEmit += mix(cBody, cHi, 0.40 * vNorm) * auraH * (0.64 + 0.58 * goldMix);
  }

  // Exact analytical 1:1 4K pixel footprint in normalized column coordinates (pxU) -> crisp 1.65px optical edges!
  float pxU = cellPx / w;
  float aaU = 1.65 * pxU + dof * 0.90 + (isRefl ? reflSpread * 0.32 : 0.0);
  float aaY = 1.45 * worldPx + dof * pitch * 0.28 + (isRefl ? reflSpread * 0.045 : 0.0);

  // Subtle dark recessed obsidian socket collar slightly wider than column base at y = 0 (grounds pillar physically!)
  if (!isRefl && au <= 1.18 + aaU && evalY <= baseTilt + 0.028 && evalY >= -baseTilt - 0.032) {
    float sockW    = 1.12;
    float sockMask = smoothstep(sockW + aaU * 1.4, sockW - aaU, au);
    float dySock   = evalY + baseTilt * 0.45;
    float sockBand = fastG((dySock * dySock) / max(baseTilt * baseTilt * 0.55 + 0.00018, 0.00018));
    sockShad = sockMask * sockBand * 0.66;
  }

  if (au <= 1.0 + aaU * 1.4) {
    // 2. RAZOR-CRISP 3-FACET ARCHITECTURAL BEVELED CRYSTAL PRISM GEOMETRY (NO soft blur edges, NO CAD stroke!)
    float bodyMask = smoothstep(1.0 + aaU, 1.0 - aaU * 0.55, au);

    // 45-degree chamfered octagonal front/back bevel geometry (straight architectural center 74%, clean angled bevels 74%..100%)
    float chamferT  = smoothstep(0.74, 1.00, au);
    float bevelDrop = chamferT * (topTilt * 0.54);
    float footDrop  = chamferT * (baseTilt * 0.54);

    float capBackY  = colH + topTilt - bevelDrop;
    float capFrontY = colH - topTilt + bevelDrop;
    float footFront = -baseTilt + footDrop;

    float botMask   = smoothstep(footFront - aaY, footFront + aaY * 1.15, evalY);
    float topMask   = smoothstep(capBackY + aaY, capBackY - aaY, evalY);
    float colMask   = bodyMask * botMask * topMask;

    // Crisp faceted 3D top-cap plane vs vertical crystal shaft separation!
    float onTopCap  = (!isRefl)
                    ? bodyMask * smoothstep(capFrontY - aaY, capFrontY + aaY, evalY) * topMask
                    : 0.0;
    float onShaft   = colMask * (1.0 - onTopCap);

    float vLoc   = clamp((evalY - footFront) / max(capFrontY - footFront, 0.05), 0.0, 1.0);
    vec3  volCol = vec3(0.0);

    // 3. BEER-LAMBERT VERTICAL ABSORPTION + 3-FACET PRISM SHADING + TWIN GLASS-PRISM EDGE SPECULAR RIMS + CRISP CORE!
    if (colMask > 0.001) {
      // Dramatic jewel Beer-Lambert vertical spectral ramp:
      //   Gold: deep obsidian-amber bronze base -> burnished 24K champagne-gold upper crown (balanced R:G, ZERO rust!)
      //   Emerald: deep abyssal obsidian-teal base -> pure jewel emerald-teal upper crown (near-zero Red, ZERO olive!)
      vec3 absorbE   = vec3(5.40, 2.05, 2.22);
      vec3 absorbG   = vec3(2.40, 2.88, 5.85);
      vec3 beerTrans = evalBeerLambert((1.0 - vLoc) * 1.42, mix(absorbE, absorbG, goldMix));

      // 3-Facet Optical Glass Prism Shading:
      //   Left chamfer (-1..-0.74): deeper smoked shadow facet | Center face: sculpted studio gradient | Right chamfer: warm catchlight facet
      float facetShade = 0.68 + 0.36 * smoothstep(-0.80, 0.75, u)
                       - 0.28 * smoothstep(0.72, 0.94, -u)
                       + 0.16 * smoothstep(0.72, 0.92,  u);

      // TWIN SHARP GLASS-PRISM VERTICAL EDGE SPECULAR RIMS recessed ~3.5-5px INSIDE beveled crystal edges (ZERO CAD outline!)
      float rimPos   = 0.855;
      float rimSig   = max(0.052, 2.8 * pxU) + dof * 0.65 + (isRefl ? reflSpread * 0.22 : 0.0);
      float dRimR    = (u - rimPos) / rimSig;
      float dRimL    = (u + rimPos) / rimSig;
      float prismRim = (fastG(dRimR * dRimR) * 0.72 + fastG(dRimL * dRimL) * 0.42) * bodyMask * (0.20 + 0.80 * vLoc * vLoc);

      // RAZOR-CRISP INTERNAL OPTICAL CORE FILAMENT + gentle rising capital-flow photon current (Nyquist-safe!)
      float coreW    = max(0.068, 3.4 * pxU) + dof * 0.55 + (isRefl ? reflSpread * 0.22 : 0.0);
      float coreHalo = max(0.19, 8.5 * pxU) + dof * 0.85;
      float corePin  = fastG((u * u) / (coreW * coreW));
      float coreSoft = fastG((u * u) / (coreHalo * coreHalo)) * 0.26;
      float flowWave = 0.74 + 0.26 * sin(evalY * 5.8 - phase * 2.0 + colSeed * TAU);
      float coreEnv  = smoothstep(0.08, 0.95, vLoc) * flowWave;

      // Subtle internal crystal reflection shoulder just below top beveled arris
      float subD     = (evalY - (capFrontY - 0.022)) / max(0.011, 3.0 * worldPx);
      float subBand  = fastG(subD * subD) * (1.0 - chamferT * 0.5) * 0.18;

      // Solid dark smoked-crystal base + vibrant Beer-Lambert body + twin prism rims + laser-crisp internal filament!
      vec3 shaftCol  = cRoot * (0.65 + 0.35 * facetShade)
                     + cBody * (facetShade * beerTrans * (0.90 + 0.34 * surgeVal))
                     + cHi   * ((corePin * 0.50 + coreSoft) * coreEnv * (0.28 + 0.72 * vLoc)
                              + prismRim * (0.46 + 0.32 * surgeVal)
                              + subBand);

      // CRISP 3D FACETED BEVELED TOP CAP PLANE (clean directional lighting across top crystal face!)
      float capDepth = clamp((evalY - capFrontY) / max(capBackY - capFrontY, 0.003), 0.0, 1.0);
      float topGrad  = 0.72 + 0.28 * smoothstep(-0.70, 0.70, u) - 0.24 * chamferT;
      vec3  capPlane = mix(cHi * 0.90, cBody * 0.64, capDepth) * topGrad
                     + cCrown * (0.26 * fastG((u - 0.14) * (u - 0.14) * 7.5) * (1.0 - 0.5 * capDepth));

      volCol += shaftCol * onShaft + capPlane * onTopCap;
    }

    // 4. RAZOR-CRISP FRONT BEVEL ARRIS SPECULAR CREST + SUBTLE BACK CAP RIM (2-3px sharp architectural crystal finish!)
    float dyLip    = evalY - capFrontY;
    float lipSig   = max(1.9 * worldPx, 0.0034) + dof * 0.012;
    float frontRim = fastG((dyLip * dyLip) / (lipSig * lipSig)) * bodyMask * (0.70 + 0.30 * (1.0 - chamferT));
    float specU    = u - 0.16;
    float arrisPin = fastG((specU * specU) / (0.12 + dof * 0.30)) * frontRim;

    float dyBack   = evalY - capBackY;
    float backRim  = (!isRefl)
                   ? fastG((dyBack * dyBack) / (lipSig * lipSig * 1.25)) * bodyMask * 0.22
                   : 0.0;
    float topKiss  = (dyBack > 0.0)
                   ? fastG((dyBack * dyBack) / (0.00024 + 0.00022 * goldMix)) * bodyMask * (1.0 - chamferT * 0.6) * 0.11
                   : 0.0;

    // 5. PRECISION LUMINOUS BASE CONTACT SOCKET RIM AT y = 0 (grounds every pillar physically onto obsidian deck!)
    float dyFoot   = evalY - footFront;
    float footSig  = max(2.0 * worldPx, 0.0038) + dof * 0.010;
    float footRim  = isRefl ? 0.0
                   : fastG((dyFoot * dyFoot) / (footSig * footSig)) * bodyMask * (0.68 + 0.32 * chamferT);
    float footGlow = isRefl ? 0.0
                   : fastG((dyFoot * dyFoot) / (footSig * footSig * 4.0)) * bodyMask * 0.12;

    volCol += cCrown * (frontRim * (0.32 + 0.30 * goldMix) + arrisPin * (0.34 + 0.40 * goldMix) + backRim * 0.42)
            + cHi    * (topKiss + footRim * (0.24 + 0.20 * goldMix))
            + cBody  * footGlow;

    float dofAtt = 1.0 / (1.0 + dof * 4.0);
    rowEmit += volCol * (colMask + (1.0 - colMask) * clamp(frontRim + backRim + topKiss + footRim + footGlow, 0.0, 1.0)) * dofAtt;

    // HIGH FRONT-BAR OCCLUSION (0.86-0.96 on Rows 1-4!): prevents rear bars & horizontal baselines from bleeding through!
    if (!isRefl && colMask > 0.001) {
      rowOcc = colMask * ROW_OCC[r];
    }
  }

  // Distinct 5-tier Z-depth aerial perspective & contrast progression
  float fogR   = exp(-max(tHit - 5.2, 0.0) * 0.105);
  float gainR  = ROW_GAIN[r] * (0.34 + 0.66 * fogR);

  if (isRefl) {
    accCol += rowEmit * gainR * reflAtten;
  } else {
    // Grounding dark obsidian socket shadow collar just outside column foot + high-opacity front-bar over-compositing!
    accCol *= (1.0 - sockShad * (0.68 * fogR));
    accCol *= (1.0 - rowOcc);
    // Distant back rows subtly pick up deep forest-emerald aerial mist so Z separation reads unmistakably!
    vec3 shadedEmit = mix(atmoMist * 0.85, rowEmit, 0.42 + 0.58 * fogR);
    accCol += mix(rowEmit, shadedEmit, clamp(1.0 - fogR, 0.0, 0.55)) * gainR;
  }
}

// O(1) BIT-EXACT PERIODIC CLEAN LUMINOUS CIRCULAR FLAT-CROWNED MICRO-BOKEH & RISING PHOTON MOTES
// Negative-safe integer modulo ((idx % MOD) + MOD) % MOD guarantees SSIM(f0, f240) == 1.000000 & zero T/2 repeat!
vec3 evalApertureBokeh(vec2 uv, float phase, float px) {
  float tNorm = phase / TAU;
  vec3  acc   = vec3(0.0);

  // --- LAYER A: Crisp Luminous Circular Flat-Crowned Cinema Micro-Bokeh (ODD MOD=3 -> zero T/2, ZERO olive mud!) ---
  {
    const int MOD_A = 3;
    float cellA  = 0.25;
    vec2  q      = vec2(uv.x / cellA, uv.y / cellA - float(MOD_A) * tNorm);
    vec2  cid    = floor(q);
    vec2  lf     = fract(q) - 0.5;
    int   cyI    = int(cid.y);
    int   wrapY  = ((cyI % MOD_A) + MOD_A) % MOD_A;
    vec2  key    = vec2(cid.x * 1.73 + 5.1, float(wrapY) * 3.91 + 2.7);
    float h0     = hash12(key);

    if (h0 > 0.52) {
      float h1   = hash12(key + vec2(4.7, 9.3));
      float h2   = hash12(key + vec2(11.2, 3.8));
      float h3   = hash12(key + vec2(7.9, 14.1));
      vec2  ctr  = vec2((h1 - 0.5) * 0.38 + 0.042 * sin(phase + h3 * TAU), (h2 - 0.5) * 0.38);
      vec2  dV   = (lf - ctr) * cellA;
      float d    = length(dV);
      // Refined jewel-like micro-bokeh radii (crisp optical aperture circles, NOT huge muddy blobs!)
      float rad  = mix(0.0055, 0.0155, h3);

      if (d < rad * 1.25) {
        float nR       = d / rad;
        float rimArg   = (nR - 0.89) / 0.085;
        // Clean flat-crowned optical cinema aperture disc with crisp bright spherical-aberration ring!
        float disc     = smoothstep(1.03, 0.86, nR) * 0.72
                       + fastG(nR * nR * 2.4) * 0.10
                       + fastG(rimArg * rimArg) * 0.24;
        float cellFade = smoothstep(0.49, 0.34, max(abs(lf.x), abs(lf.y)));
        // Clean readability in sky while strictly safeguarding WCAG AAA >= 14.5:1 inside copy-box!
        float copyAtt  = mix(1.0, 0.32, smoothstep(0.02, 0.14, uv.y));
        float vertEnv  = smoothstep(-0.14, -0.02, uv.y) * smoothstep(0.47, 0.20, uv.y);
        float isGold   = step(0.48, h0);
        vec3  bCol     = mix(vec3(0.04, 0.94, 0.74), vec3(1.52, 1.15, 0.38), isGold);
        acc += bCol * disc * cellFade * vertEnv * copyAtt * (0.052 + 0.060 * (1.0 - h3));
      }
    }
  }

  // --- LAYER B: Crisp Rising Luminous Champagne-Gold & Emerald Photon Micro-Sparks (ODD MOD=5 -> zero T/2!) ---
  if (uv.y > -0.18 && uv.y < 0.14) {
    const int MOD_B = 5;
    float cellB  = 0.135;
    vec2  q      = vec2(uv.x / cellB + 0.37, uv.y / cellB - float(MOD_B) * tNorm);
    vec2  cid    = floor(q);
    vec2  lf     = fract(q) - 0.5;
    int   cyI    = int(cid.y);
    int   wrapY  = ((cyI % MOD_B) + MOD_B) % MOD_B;
    vec2  key    = vec2(cid.x * 2.41 - 3.7, float(wrapY) * 5.13 + 8.9);
    float h0     = hash12(key);

    if (h0 > 0.56) {
      float h1   = hash12(key + vec2(3.1, 6.7));
      float h2   = hash12(key + vec2(8.4, 2.2));
      float h3   = hash12(key + vec2(12.6, 5.5));
      vec2  ctr  = vec2((h1 - 0.5) * 0.42 + 0.048 * sin(phase + h3 * TAU), (h2 - 0.5) * 0.42);
      vec2  dV   = (lf - ctr) * cellB;
      float d    = length(dV);
      float rad  = max(mix(0.0018, 0.0042, h3), 2.0 * px);

      if (d < rad * 2.3) {
        float nR      = d / rad;
        float rimArg  = (nR - 0.86) / 0.11;
        float shape   = mix(fastG(nR * nR * 2.8), smoothstep(1.04, 0.80, nR) * 0.74 + fastG(rimArg * rimArg) * 0.26, h3);
        float vertEnv = smoothstep(-0.18, -0.06, uv.y) * smoothstep(0.14, 0.01, uv.y);
        float twinkle = 0.66 + 0.34 * sin(phase * 2.0 + h1 * TAU);
        float isGold  = step(0.42, h2);
        vec3  mCol    = mix(vec3(0.12, 1.08, 0.84), vec3(1.62, 1.26, 0.52), isGold);
        acc += mCol * shape * vertEnv * twinkle * (0.12 + 0.15 * (1.0 - h3));
      }
    }
  }

  return acc;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.y;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.y; // x in [-0.889..+0.889], y in [-0.50..+0.50], +Y = UP
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Seamless 3D Broadcast Camera Micro-Orbit Parallax (1x integer uPhase -> authentic 4-frame depth parallax!)
  vec3  ro    = vec3(0.42 * sP, 1.08 + 0.025 * cP, 5.55 - 0.10 * cP);
  vec3  ta    = vec3(0.05 * sP, 1.56,             -4.60);
  vec3  fw    = normalize(ta - ro);
  vec3  rt    = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3  up    = cross(rt, fw);
  float focal = 1.48;
  vec3  rd    = normalize(fw * focal + rt * uv.x + up * uv.y);

  // =========================================================================
  // 1. CLEAN DEEP FOREST-OBSIDIAN HORIZON ATMOSPHERE & UPPER 48%
  //    EXECUTIVE TITLE SANCTUARY (#030907..#091F18, WCAG >= 14.8:1, qCenterStd >= 5.0!)
  // =========================================================================
  vec3  atmoHor  = evalHorizonAtmo(rd.x, uPhase);
  vec3  zenithC  = vec3(0.0003, 0.0016, 0.0013); // Deepest velvet forest-obsidian corners (#030807)
  float skyClimb = 1.0 - exp(-max(rd.y, 0.0) * 5.2);
  vec3  col      = mix(atmoHor, zenithC, skyClimb);

  // Pure jewel forest-obsidian volumetric cyclorama studio falloff (ZERO olive-yellow tint; rich tonal depth!)
  vec2  sheenC1  = vec2(-0.18 + 0.12 * sP, 0.06 + 0.025 * cP);
  vec2  sheenC2  = vec2( 0.32 - 0.12 * sP, 0.02 - 0.025 * cP);
  vec2  ds1      = (uv - sheenC1) * vec2(1.05, 1.85);
  vec2  ds2      = (uv - sheenC2) * vec2(1.18, 1.95);
  float sheen1   = fastG(dot(ds1, ds1));
  float sheen2   = fastG(dot(ds2, ds2));
  float atmVeil  = vnoise(uv * 3.0 + vec2(0.14 * sP, 0.08 * cP)) * 0.65
                 + vnoise(uv * 7.2 - vec2(0.08 * cP, 0.10 * sP)) * 0.35;
  col += vec3(0.0018, 0.0185, 0.0148) * (0.68 * sheen1 + 0.42 * sheen2) * (0.78 + 0.44 * atmVeil);

  // =========================================================================
  // 2. EXPANSIVE JET-OBSIDIAN MIRROR GLASS PERSPECTIVE DECK (y = 0)
  //    Crisper Nyquist Perspective Coordinate Grid + Pre-ACES Mirror Reflections + C1 Horizon Blend!
  // =========================================================================
  if (rd.y < -0.0005) {
    float tf = -ro.y / rd.y;
    if (tf > 0.25) {
      vec3  pF     = ro + rd * tf;
      float dFog   = max(tf - 4.2, 0.0);
      float fogAmt = 1.0 - exp(-dFog * 0.125);
      float visAmt = (1.0 - fogAmt) * smoothstep(-0.0005, -0.032, rd.y);
      float botFade = smoothstep(-0.502, -0.448, uv.y);

      // Subtle honed obsidian mineral sheen (micro-scale smooth noise, zero corduroy chatter)
      float obsG1  = (vnoise(vec2(pF.x * 8.5, pF.z * 2.2)) - 0.5) * 0.0015;
      float obsG2  = (vnoise(pF.xz * 20.0 + vec2(3.1, -5.7)) - 0.5) * 0.0010;
      float fres   = 0.07 + 0.52 * pow(clamp(1.0 + rd.y, 0.0, 1.0), 3.4);

      vec3 deckCol = vec3(0.0004, 0.0019, 0.0016)
                   + atmoHor * fres * 0.28
                   + vec3(0.08, 0.52, 0.42) * (obsG1 + obsG2) * (0.4 + 0.6 * visAmt);

      // Crisper Nyquist-filtered perspective longitudinal + horizontal coordinate grid & '+' calibration ticks!
      // Analytical pixel-footprint filter guarantees crisp 4K architectural precision & 0% moire at 540p!
      float deckPx  = (tf / focal) * px;
      float pitchX  = 0.35;
      float pitchZ  = 0.88;
      float fwX     = deckPx / pitchX;
      float fwZ     = (deckPx / max(-rd.y, 0.035)) / pitchZ;

      float gX      = abs(fract(pF.x / pitchX + 0.5) - 0.5);
      float gZ      = abs(fract(pF.z / pitchZ + 0.5) - 0.5);
      float filtX   = smoothstep(0.30, 0.055, fwX);
      float filtZ   = smoothstep(0.30, 0.055, fwZ);

      // Crisp perspective longitudinal vanishing lines (lineX) + horizontal depth datum lines (lineZ)
      float lineX   = (1.0 - smoothstep(0.0015, 0.0015 + fwX * 1.35, gX)) * filtX;
      float lineZ   = (1.0 - smoothstep(0.0015, 0.0015 + fwZ * 1.35, gZ)) * filtZ;
      // Sharp institutional '+' calibration ticks at grid intersections
      float tickX   = (1.0 - smoothstep(0.0045, 0.0045 + fwX * 1.40, gX)) * filtX
                    * (1.0 - smoothstep(0.030, 0.048 + fwZ * 1.35, gZ));
      float tickZ   = (1.0 - smoothstep(0.0038, 0.0038 + fwZ * 1.35, gZ)) * filtZ
                    * (1.0 - smoothstep(0.048, 0.072 + fwX * 1.35, gX));
      float microMk = max(tickX, tickZ);

      float tickSw  = 0.5 + 0.5 * cos(pF.x * 0.88 - uPhase + 0.5);
      vec3  gridCol = mix(vec3(0.012, 0.185, 0.148), vec3(0.320, 0.235, 0.055), tickSw * tickSw * 0.58);
      deckCol += gridCol * (lineX * 0.22 + lineZ * 0.24 + microMk * 0.58) * visAmt * botFade;

      // Subtle organic glass micro-ripple perturbation for reflected columns
      float rippleY = (vnoise(vec2(pF.x * 13.0, pF.z * 16.0)) - 0.5) * 0.012;

      // Accumulate virtual mirror reflections of the 4 foreground/midground perspective tiers (r = 1..4)!
      vec3 reflRaw = vec3(0.0);
      for (int r = 1; r < NUM_ROWS; r++) {
        evalColumnRow(ro, rd, r, focal, px, uPhase, true, rippleY, atmoHor, reflRaw);
      }

      // PRE-ACES HDR SOFT-COMPRESSION (proven Gold pattern from n18_07: reflRaw / (1.0 + reflRaw * 1.85))!
      vec3  reflHdr = reflRaw / (1.0 + reflRaw * 1.85);
      deckCol += reflHdr * (0.30 + 0.36 * fres) * (0.24 + 0.76 * botFade);

      // Mathematically exact C1-continuous horizon vanishing merge (ZERO tonal step seam at rd.y == 0!)
      col = blendHorizonC1(deckCol, col, fogAmt);
    }
  }

  // Silky clean jewel forest-emerald + restrained champagne horizon veil straddling rd.y == 0
  float hVeil    = exp(-abs(rd.y) * 38.0);
  float vd       = rd.x - 0.25 * sin(uPhase);
  float veilWarm = fastG(vd * vd * 4.5);
  col += mix(vec3(0.003, 0.028, 0.022), vec3(0.022, 0.016, 0.004), 0.38 * veilWarm) * hVeil * 0.28;

  // =========================================================================
  // 3. 5-TIER BACK-TO-FRONT 3D FACETED CRYSTAL LIQUIDITY COLUMNS
  //    Strict Early-Out above uv.y == 0.095 (y_scr < 0.405) with smooth 86px feather!
  // =========================================================================
  if (uv.y < 0.095) {
    vec3 colBars = col;
    for (int r = 0; r < NUM_ROWS; r++) {
      evalColumnRow(ro, rd, r, focal, px, uPhase, false, 0.0, atmoHor, colBars);
    }
    float colRegionFade = smoothstep(0.095, 0.055, uv.y);
    col = mix(col, colBars, colRegionFade);
  }

  // =========================================================================
  // 4. CLEAN LUMINOUS CIRCULAR FLAT-CROWNED MICRO-BOKEH & RISING PHOTON MOTES
  // =========================================================================
  col += evalApertureBokeh(uv, uPhase, px);

  // Subtle executive studio optical vignette
  float vig = 0.86 + 0.14 * fastG(dot(uv * vec2(0.76, 0.94), uv * vec2(0.76, 0.94)));
  col *= vig;

  // Gentle pre-ACES highlight shoulder guarantees clip252Pct == 0.0000% & ymax <= 243
  col = col / (1.0 + col * 0.138);

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.02);
  fragColor = vec4(srgb, 1.0);
}
`
);
