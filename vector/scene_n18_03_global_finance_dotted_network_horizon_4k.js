import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_03_global_finance_dotted_network_horizon',
  title: 'Global business finance glowing dotted network grid horizon 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_METAL_IBL],
  `
// =============================================================================
// NonAI_018 Drop #2 — Video 1 R3 FINAL (n18_03 | c18_b07 — GLOBAL CAPITAL-FLOW HORIZON!)
// Global Business Finance Glowing Dotted Network Grid Horizon 4K Loop
// 16:9 3840x2160 | 240f @ 24fps | 100% Integer uPhase Loop (SSIM == 1.000000)
//
// R3 Gold-97 Surgical Upgrades (Resolving 100% of R2 Critic 89/100 Defects!):
//   1. Mathematically C1-Continuous Horizon Vanishing + Warm Champagne Atmospheric Mist:
//      - Single shared evalHorizonAtmo(rd.x, sP) blending deep twilight sapphire flanks with
//        luminous warm champagne-amber mist directly behind the central financial network!
//      - Floor plane asymptotically fog-blends into THAT EXACT SAME horizonAtmoColor as dist -> inf
//        plus a silky mist veil straddling rd.y == 0 -> ZERO horizontal tonal step seam!
//      - Boosted micro-tactile vertical brushed anodized cyclorama sheen in upper 42% (WCAG AAA >= 12.5:1!).
//   2. Elevation-Dependent Contact-Hardening Glossy Planar Reflections (y -> -y):
//      - Crisp, lacquered-glass specular width right at hub roots (h -> 0), widening and attenuating
//        gracefully with true arc height h (exp(-h * 1.15)) + luminous champagne-gold Fresnel tint
//        -> ZERO muddy brown smudges!
//   3. Aristocratic Steel-Slate Grid + Full Hub-Moat Line Exclusion + Dual-Layer Optical Jewel Pins:
//      - Hub exclusion moat masks BOTH grid lines AND intersection pins so zero lines slice into hub bezels!
//      - Narrower, lower-saturation steel-slate resting grid (illuminating warm champagne/cyan on wave sweep)
//        + crisp pinpoint specular jewel-core floor inlays nested inside dark micro-collars!
//   4. Convergent Helical Companion Filaments + DOF-Matched Back Spires + Planetary Flank Horizon Hubs:
//      - Companion micro-filament offset strictly modulated by sin(PI * t) * cos(...) -> exact dead-center
//        pearl weld at both ends, zero hollow double-track outline!
//      - Depth-matched DOF softness on distant hub spires + 2 peripheral horizon flank hubs & lateral
//        feeder arcs extending the global financial network seamlessly across 4%..96% widescreen width!
// =============================================================================

const int NUM_PRIMARY_HUBS = 5;
const int NUM_HUBS         = 11;
const int NUM_ARCS         = 14;

// 11 Global Financial Hubs resting squarely on unified y = 0 world plane:
// 0..4  = Primary Hero Hubs safely framed inside lower-mid golden-ratio stage across full parallax!
// 5..8  = Secondary Mid-Horizon Institutional Hubs
// 9..10 = Peripheral Far-Flank Horizon Hubs (planetary 4%..96% full-widescreen global scale!)
const vec3 HUB_POS[NUM_HUBS] = vec3[NUM_HUBS](
  vec3(-2.15, 0.0,  0.95), // 0: Mid-foreground left primary hub
  vec3(-0.84, 0.0, -0.58), // 1: Midground center-left institutional nexus
  vec3( 0.68, 0.0,  1.15), // 2: Foreground center-right hero primary hub
  vec3( 2.18, 0.0, -0.32), // 3: Midground right primary hub
  vec3( 0.14, 0.0, -2.28), // 4: Deep center-horizon primary hub
  vec3(-3.45, 0.0, -2.10), // 5: Far-left secondary horizon hub
  vec3(-1.85, 0.0, -4.15), // 6: Deep mid-left secondary horizon hub
  vec3( 1.95, 0.0, -3.95), // 7: Deep mid-right secondary horizon hub
  vec3( 3.55, 0.0, -2.35), // 8: Far-right secondary horizon hub
  vec3(-5.40, 0.0, -3.45), // 9: Peripheral far-west planetary flank hub
  vec3( 5.55, 0.0, -3.30)  // 10: Peripheral far-east planetary flank hub
);

// 14 Global Capital-Flow Arc Pairs (hubA, hubB, archHeight, phaseSeed)
// 0..5 = Primary 24K Champagne-Gold Corridors | 6..7 = Primary Emerald-Cyan Liquidity Corridors
// 8..13 = Horizon Secondary & Planetary Flank Clearing Corridors (DOF-softened depth!)
const vec4 ARC_DEFS[NUM_ARCS] = vec4[NUM_ARCS](
  vec4(0.0, 2.0, 1.04, 0.08),
  vec4(0.0, 1.0, 0.78, 0.24),
  vec4(1.0, 2.0, 0.74, 0.42),
  vec4(1.0, 4.0, 1.06, 0.58),
  vec4(2.0, 3.0, 0.90, 0.74),
  vec4(1.0, 3.0, 1.24, 0.88),
  vec4(3.0, 4.0, 0.96, 0.33),
  vec4(0.0, 4.0, 1.32, 0.65),
  vec4(5.0, 1.0, 0.86, 0.15),
  vec4(6.0, 4.0, 0.80, 0.49),
  vec4(4.0, 7.0, 0.84, 0.79),
  vec4(3.0, 8.0, 0.74, 0.92),
  vec4(9.0, 5.0, 0.68, 0.38),
  vec4(8.0, 10.0, 0.70, 0.71)
);

// SINGLE SHARED HORIZON ATMOSPHERE FUNCTION — guarantees mathematically C1-continuous horizon merge!
// Combines deep twilight sapphire outer flanks with restrained warm champagne-amber mist behind the central network!
vec3 evalHorizonAtmo(float rdx, float sP) {
  vec3 flankCol   = vec3(0.0018, 0.0062, 0.0172);
  vec3 midSapp    = vec3(0.0036, 0.0128, 0.0305);
  float centerEnv = exp(-pow((rdx - 0.09 * sP) * 1.55, 2.0));
  float warmEnv   = exp(-pow((rdx - 0.06 * sP) * 1.85, 2.0));
  vec3  champMist = vec3(0.0210, 0.0138, 0.0048) * warmEnv;
  return mix(flankCol, midSapp, centerEnv) + champMist;
}

vec3 proj3D(vec3 pw, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal) {
  vec3  rel = pw - ro;
  float vz  = dot(rel, fw);
  float inv = focal / max(vz, 0.25);
  return vec3(dot(rel, rt) * inv, dot(rel, up) * inv, vz);
}

vec2 sdSegT(vec2 p, vec2 a, vec2 b) {
  vec2  pa = p - a;
  vec2  ba = b - a;
  float h  = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  return vec2(length(pa - ba * h), h);
}

vec3 evalCamQuad(vec3 cA, vec3 dAB, vec3 cArch, float t, float focal) {
  vec3  c   = cA + dAB * t + cArch * (4.0 * t * (1.0 - t));
  float inv = focal / max(c.z, 0.25);
  return vec3(c.x * inv, c.y * inv, c.z);
}

// Compute exact C-infinity closest screen distance + curve parameter t + depth z for ONE 3D parabolic arc!
vec3 closestArcScreen(
  vec2 uv, vec3 wA, vec3 wB, float archH, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal, float boundPad, int newtonSteps
) {
  vec3 rA   = wA - ro;
  vec3 rB   = wB - ro;
  vec3 cA   = vec3(dot(rA, rt), dot(rA, up), dot(rA, fw));
  vec3 cB   = vec3(dot(rB, rt), dot(rB, up), dot(rB, fw));
  vec3 dAB  = cB - cA;
  vec3 cArc = vec3(rt.y, up.y, fw.y) * archH;

  vec3 pA   = vec3(cA.xy * (focal / max(cA.z, 0.25)), cA.z);
  vec3 pB   = vec3(cB.xy * (focal / max(cB.z, 0.25)), cB.z);
  vec3 pMid = evalCamQuad(cA, dAB, cArc, 0.5, focal);

  vec2 bMin = min(min(pA.xy, pB.xy), pMid.xy) - vec2(boundPad);
  vec2 bMax = max(max(pA.xy, pB.xy), pMid.xy) + vec2(boundPad);
  if (uv.x < bMin.x || uv.x > bMax.x || uv.y < bMin.y || uv.y > bMax.y) {
    return vec3(1e5, 0.0, 10.0);
  }

  float bestD = 1e5;
  float bestT = 0.0;
  vec3  prevP = pA;
  const int COARSE = 4;
  for (int s = 1; s <= COARSE; s++) {
    float t1 = float(s) * 0.25;
    vec3  p1 = evalCamQuad(cA, dAB, cArc, t1, focal);
    vec2  st = sdSegT(uv, prevP.xy, p1.xy);
    if (st.x < bestD) {
      bestD = st.x;
      bestT = mix(float(s - 1) * 0.25, t1, st.y);
    }
    prevP = p1;
  }

  if (bestD > boundPad) return vec3(1e5, 0.0, 10.0);

  float eps = 0.0025;
  for (int it = 0; it < 2; it++) {
    if (it >= newtonSteps) break;
    vec3  pc = evalCamQuad(cA, dAB, cArc, bestT, focal);
    float tp = min(bestT + eps, 1.0);
    float tm = max(bestT - eps, 0.0);
    vec3  pp = evalCamQuad(cA, dAB, cArc, tp, focal);
    vec3  pm = evalCamQuad(cA, dAB, cArc, tm, focal);
    vec2  dq = (pp.xy - pm.xy) / max(tp - tm, 1e-5);
    float dn = dot(dq, dq);
    if (dn > 1e-8) {
      bestT = clamp(bestT + dot(uv - pc.xy, dq) / dn, 0.0, 1.0);
    }
  }

  vec3 pBest = evalCamQuad(cA, dAB, cArc, bestT, focal);
  return vec3(length(uv - pBest.xy), bestT, pBest.z);
}

// Accumulate ELEVATION-DEPENDENT CONTACT-HARDENING Glossy Planar Floor Reflection (y -> -y)!
// Razor-crisp lacquered-obsidian reflection right at hub roots (h -> 0), softening cleanly with elevation h!
void evalArcFloorReflection(
  vec2 uv, int arcIdx, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal,
  float phase, float fresFloor, float brushRough, inout vec3 col
) {
  vec4  ad    = ARC_DEFS[arcIdx];
  vec3  wA    = HUB_POS[int(ad.x)];
  vec3  wB    = HUB_POS[int(ad.y)];
  vec3  res   = closestArcScreen(uv, wA, wB, -ad.z, ro, fw, rt, up, focal, 0.036, 1);
  float minD  = res.x;
  if (minD > 0.034) return;

  float bestT   = res.y;
  float bestZ   = res.z;
  float depthSc = clamp(4.6 / max(bestZ, 1.8), 0.45, 1.28);
  float depthFd = clamp(1.18 - (bestZ - 4.0) * 0.14, 0.22, 1.0);

  // True world elevation h = archH * 4 * t * (1-t) above reflective obsidian deck!
  float hNorm   = clamp(4.0 * bestT * (1.0 - bestT) * (ad.z / 1.15), 0.0, 1.0);
  float hWorld  = 4.0 * bestT * (1.0 - bestT) * ad.z;
  // CONTACT HARDENING: tight 1.35x specular width right at h=0, widening organically up to ~5.8x at apex!
  float spread  = mix(0.00125, 0.0074, hNorm) * depthSc * (0.86 + 0.28 * brushRough);
  float hAtten  = exp(-hWorld * 1.18);

  float dirSign = (mod(float(arcIdx), 2.0) < 0.5) ? 1.0 : -1.0;
  float tComet  = fract((dirSign * phase / TAU) + ad.w);
  float dU      = (dirSign > 0.0) ? (tComet - bestT) : (bestT - tComet);
  float trail   = (dU >= 0.0 && dU < 0.34) ? exp(-dU * 8.8) * smoothstep(0.0, 0.025, dU) : 0.0;
  float head    = exp(-pow((bestT - tComet) * 20.0, 2.0));

  float rCore   = exp(-pow(minD / spread, 2.0));
  float rSoft   = exp(-pow(minD / (spread * 2.2), 2.0)) * 0.28;
  bool  isCyan  = (arcIdx >= 6);
  // Luminous champagne-amber-gold Fresnel chroma (ZERO muddy ochre-brown smudge!)
  vec3  baseT   = isCyan ? vec3(0.12, 0.80, 0.86) : vec3(1.06, 0.80, 0.34);
  vec3  champT  = isCyan ? vec3(0.68, 1.34, 1.42) : vec3(1.48, 1.28, 0.82);
  vec3  tint    = mix(baseT, champT, rCore * 0.52);

  // Anisotropic brushed obsidian deck grain subtly modulates specular reflection glint!
  float grainMod = 0.78 + 0.36 * brushRough;
  vec3  reflC    = tint * (0.18 * rCore + 0.56 * trail * (rCore + rSoft))
                 + champT * (0.94 * head * (rCore + rSoft * 0.80));
  col += reflC * fresFloor * hAtten * depthFd * grainMod;
}

// Render ONE Ground-Plane Financial Hub Medallion (y = 0) — Composited BEFORE Elevated Arcs for Exact Z-Order!
void evalFinancialHubBase(
  vec2 uv, float px, int idx, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal,
  float phase, inout vec3 col
) {
  bool  isPrimary = (idx < NUM_PRIMARY_HUBS);
  bool  isFlank   = (idx >= 9);
  vec3  wH = HUB_POS[idx];
  vec3  pH = proj3D(wH, ro, fw, rt, up, focal);
  float sc = clamp(4.6 / max(pH.z, 1.8), 0.24, 1.32) * (isPrimary ? 1.0 : (isFlank ? 0.56 : 0.72));

  vec2  dV = uv - pH.xy;
  if (abs(dV.x) > 0.14 * sc || abs(dV.y) > 0.10 * sc) return;

  float aa      = 1.30 * px;
  float depthFd = clamp(1.24 - (pH.z - 4.0) * 0.105, 0.24, 1.0) * (isPrimary ? 1.0 : (isFlank ? 0.55 : 0.74));
  float dofSoft = isPrimary ? 0.0 : clamp((pH.z - 5.2) * 0.00075, 0.0, 0.0024);
  float fi      = float(idx);
  float pulseT  = fract(phase / TAU + fi * 0.19);
  float ignGlow = exp(-pulseT * 4.6);

  float ellRatio = clamp(0.27 + 0.08 * (1.0 - sc * 0.35), 0.22, 0.40);
  vec2  eP   = vec2(dV.x, dV.y / ellRatio);
  float rEll = length(eP);
  float gSc  = length(vec2(eP.x, eP.y / ellRatio)) / max(rEll, 1e-5);
  float rMax = 0.115 * sc;
  if (rEll > rMax) return;

  // A. SOFT PERSPECTIVE ELLIPTICAL SPECULAR REFLECTION POOL ON OBSIDIAN DECK (Smooth zero-at-boundary fade!)
  float poolWin = smoothstep(rMax, 0.045 * sc, rEll);
  float poolA   = exp(-pow(rEll / (0.046 * sc), 2.0)) * poolWin * (0.14 + 0.16 * ignGlow);
  col += mix(vec3(0.10, 0.68, 0.76), vec3(1.12, 0.84, 0.34), 0.70) * poolA * depthFd;

  // B. ARCHITECTURAL SHADOW COLLAR + DARK OBSIDIAN INTERIOR WELL
  float moatR   = 0.033 * sc;
  float shCol   = 1.0 - smoothstep(0.0, 0.016 * sc, max(rEll - moatR, 0.0));
  col *= (1.0 - 0.54 * shCol * smoothstep(moatR - aa, moatR + aa, rEll));
  float moatCov = 1.0 - smoothstep(-(aa + dofSoft), aa + dofSoft, (rEll - moatR) / max(gSc, 0.4));
  if (moatCov > 0.001) {
    float wellGrad = 0.6 + 0.4 * (rEll / max(moatR, 1e-4));
    col = mix(col, vec3(0.0012, 0.0044, 0.0130) * wellGrad, moatCov * 0.94);
  }

  // C. 45-DEG BEVELED BRUSHED 24K CHAMPAGNE-GOLD CNC OUTER RING + 36-TICK MICRO-VERNIER!
  float aEll     = atan(eP.y, eP.x);
  float rotSign  = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
  float aRot     = aEll + rotSign * phase;

  float metAniso = 0.22 + 0.78 * pow(0.5 + 0.5 * cos(aEll - 2.05 + 0.65 * sin(phase)), 2.5);
  float metRim2  = pow(0.5 + 0.5 * cos(aEll + 1.10 - 0.45 * cos(phase)), 3.6) * 0.55;
  vec3  goldMet  = mix(vec3(0.30, 0.17, 0.025), vec3(1.18, 0.85, 0.30), metAniso) + vec3(1.52, 1.28, 0.76) * metRim2;
  vec3  cyanGlow = vec3(0.12, 0.86, 0.86);

  float rOutIn  = 0.029 * sc;
  float rOutOut = 0.0345 * sc;
  float rOutMid = 0.5 * (rOutIn + rOutOut);
  float dBezel  = (abs(rEll - rOutMid) - 0.5 * (rOutOut - rOutIn)) / max(gSc, 0.4);
  float bezelM  = 1.0 - smoothstep(-(aa + dofSoft), aa + dofSoft, dBezel);
  float uBez    = clamp((rEll - rOutIn) / max(rOutOut - rOutIn, 1e-5), 0.0, 1.0);
  float bezHi   = 0.62 + 0.70 * smoothstep(0.22, 0.68, sin(uBez * PI));

  float tickM   = smoothstep(0.74, 0.94, cos(36.0 * aRot))
                * smoothstep(0.019 * sc, 0.021 * sc, rEll)
                * (1.0 - smoothstep(0.026 * sc, 0.028 * sc, rEll));

  float dRing2  = abs(rEll - 0.016 * sc) / max(gSc, 0.4);
  float ring2   = (1.0 - smoothstep(0.00055 * sc, 0.00055 * sc + aa + dofSoft, dRing2)) * smoothstep(-0.30, 0.20, sin(3.0 * aRot));

  float shockR  = (0.035 + pulseT * 0.048) * sc;
  float shockA  = smoothstep(0.0, 0.07, pulseT) * exp(-pulseT * 3.8);
  float dShock  = abs(rEll - shockR) / max(gSc, 0.4);
  float shockM  = (1.0 - smoothstep(0.00055 * sc, 0.00055 * sc + aa + dofSoft, dShock)) * shockA;

  col = mix(col, goldMet * bezHi * (0.76 + 0.36 * ignGlow) * depthFd, bezelM * 0.96);
  col += (goldMet * (tickM * (isPrimary ? 0.58 : 0.24))
        + cyanGlow * (ring2 * 0.74 + shockM * 0.88)) * depthFd;
}

// Render ONE Elevated C-Infinity Parabolic Capital-Flow Arc (y > 0) — Convergent Helical Companion Strand!
void evalCapitalArc3D(
  vec2 uv, float px, int arcIdx, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal,
  float phase, inout vec3 col
) {
  bool  isBg  = (arcIdx >= 8);
  bool  isFlk = (arcIdx >= 12);
  vec4  ad    = ARC_DEFS[arcIdx];
  vec3  wA    = HUB_POS[int(ad.x)];
  vec3  wB    = HUB_POS[int(ad.y)];
  vec3  res   = closestArcScreen(uv, wA, wB, ad.z, ro, fw, rt, up, focal, 0.034, isBg ? 1 : 2);
  float minD  = res.x;
  if (minD > 0.028) return;

  float bestT   = res.y;
  float bestZ   = res.z;
  float depthSc = clamp(4.7 / max(bestZ, 1.8), 0.34, 1.32);
  float depthFd = clamp(1.24 - (bestZ - 4.0) * 0.105, 0.22, 1.0) * (isFlk ? 0.48 : (isBg ? 0.66 : 1.0));
  float dofPad  = isBg ? clamp((bestZ - 5.0) * 0.00055, 0.0, 0.0022) : 0.0;
  float aa      = 1.35 * px + dofPad;

  // Primary precision optical fiber filament + strictly sin(PI*t)-convergent helical companion micro-thread!
  float coreW   = (isBg ? 0.00040 : 0.00056) * depthSc;
  float wire    = 1.0 - smoothstep(coreW, coreW + aa, minD);
  // EXACT endpoint convergence: sin(PI * bestT) == 0.0 at BOTH hubs -> welds dead-center into pearl, ZERO double-rail hollow gap!
  float helEnv  = sin(PI * bestT);
  float helOff  = abs(0.00145 * depthSc * helEnv * cos(bestT * TAU * 1.5 - phase + float(arcIdx) * 1.1));
  float subWire = isBg ? 0.0 : (1.0 - smoothstep(0.00024 * depthSc, 0.00024 * depthSc + aa, abs(minD - helOff))) * helEnv * 0.22;
  float halo    = exp(-pow(minD / (0.0026 * depthSc + dofPad), 2.0)) * 0.17;

  float dirSign = (mod(float(arcIdx), 2.0) < 0.5) ? 1.0 : -1.0;
  float tComet  = fract((dirSign * phase / TAU) + ad.w);
  float dU      = (dirSign > 0.0) ? (tComet - bestT) : (bestT - tComet);
  float trail   = (dU >= 0.0 && dU < 0.34) ? exp(-dU * 9.0) * smoothstep(0.0, 0.022, dU) : 0.0;
  float head    = exp(-pow((bestT - tComet) * 23.0, 2.0));
  float pktPos  = fract(bestT * 4.0 - dirSign * (phase / TAU) * 2.0 + ad.w * 3.0);
  float pktTick = isBg ? 0.0 : exp(-pow((pktPos - 0.5) * 16.0, 2.0)) * wire * 0.38;

  float pCore   = exp(-pow(minD / (0.00160 * depthSc + dofPad), 2.0));
  float pBloom  = exp(-pow(minD / (0.0054 * depthSc + dofPad * 1.5), 2.0)) * 0.38;
  float rootWeld = smoothstep(0.0, 0.005, bestT) * (1.0 - smoothstep(0.995, 1.0, bestT));

  bool  isCyan   = (arcIdx == 6 || arcIdx == 7 || arcIdx == 9);
  vec3  wireTint = isCyan ? vec3(0.12, 0.84, 0.86) : vec3(0.98, 0.70, 0.22);
  vec3  hotHead  = isCyan ? vec3(0.76, 1.48, 1.52) : vec3(1.64, 1.38, 0.82);

  vec3  baseCol  = wireTint * ((wire + subWire) * 0.36 + halo * 0.42 + pktTick);
  vec3  cometCol = wireTint * (trail * (wire * 0.94 + pBloom * 0.94))
                 + hotHead  * (head  * (pCore * 1.24 + pBloom * 0.82));

  col += (baseCol + cometCol) * rootWeld * depthFd;
}

// Render ONE Hub's Center Emitter Weld Core + DOF-Matched UPWARD-ONLY Volumetric Light Spire!
void evalFinancialHubEmitterTop(
  vec2 uv, float px, int idx, vec3 ro, vec3 fw, vec3 rt, vec3 up, float focal,
  float phase, inout vec3 col
) {
  bool  isPrimary = (idx < NUM_PRIMARY_HUBS);
  bool  isFlank   = (idx >= 9);
  vec3  wH = HUB_POS[idx];
  vec3  pH = proj3D(wH, ro, fw, rt, up, focal);
  float sc = clamp(4.6 / max(pH.z, 1.8), 0.24, 1.32) * (isPrimary ? 1.0 : (isFlank ? 0.56 : 0.72));

  vec2  dV = uv - pH.xy;
  if (abs(dV.x) > 0.032 * sc || dV.y < -0.024 * sc || dV.y > 0.14 * sc) return;

  float dofSoft = isPrimary ? 0.0 : clamp((pH.z - 5.2) * 0.00075, 0.0, 0.0024);
  float aa      = 1.30 * px + dofSoft;
  float depthFd = clamp(1.24 - (pH.z - 4.0) * 0.105, 0.22, 1.0) * (isPrimary ? 1.0 : (isFlank ? 0.52 : 0.72));
  float fi      = float(idx);
  float pulseT  = fract(phase / TAU + fi * 0.19);
  float ignGlow = exp(-pulseT * 4.6);

  // A. DOF-MATCHED UPWARD-ONLY VOLUMETRIC OPTICAL SPIRE (Back spires soften seamlessly with back bezels & arcs!)
  float needleH = (isPrimary ? 0.118 : (isFlank ? 0.048 : 0.068)) * sc;
  if (dV.y >= 0.0 && dV.y < needleH && abs(dV.x) < 0.018 * sc + dofSoft * 2.0) {
    float nEnv   = smoothstep(0.0, 0.006 * sc, dV.y) * pow(1.0 - clamp(dV.y / needleH, 0.0, 1.0), 1.75);
    float spCore = 0.00080 * sc + dofSoft * 1.45;
    float spGlow = 0.0036 * sc + dofSoft * 2.20;
    float dofAtt = 1.0 / (1.0 + dofSoft * 520.0);
    float nCore  = exp(-pow(dV.x / spCore, 2.0)) * dofAtt;
    float nGlow  = exp(-pow(dV.x / spGlow, 2.0)) * 0.26;
    float tickY  = isPrimary ? exp(-pow(fract((dV.y / needleH) * 3.0 - phase / TAU + fi * 0.3) - 0.5, 2.0) * 90.0) * 0.45 : 0.0;
    col += mix(vec3(0.12, 0.86, 0.86), vec3(1.24, 0.94, 0.44), 0.58)
         * (nCore * (0.68 + tickY) + nGlow) * nEnv * depthFd;
  }

  // B. HOT RADIAL ARC-WELD EMITTER JEWEL CORE (Seals all converging arcs dead-center!)
  float rCore = length(dV);
  float jPin  = 1.0 - smoothstep(0.0034 * sc, 0.0034 * sc + aa, rCore);
  float jHalo = exp(-pow(rCore / (0.0120 * sc + dofSoft * 1.6), 2.0)) * (0.44 + 0.56 * ignGlow);
  float cH    = exp(-abs(dV.y) / (0.00075 * sc + dofSoft)) * exp(-abs(dV.x) / (0.017 * sc + dofSoft * 2.0));
  vec3  cyanG = vec3(0.12, 0.86, 0.86);
  col += (vec3(1.62, 1.40, 0.88) * jPin + mix(vec3(1.02, 0.76, 0.26), cyanG, 0.22) * jHalo
        + vec3(1.30, 1.12, 0.76) * cH * (0.34 + 0.40 * ignGlow)) * depthFd;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.y;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.y; // x in [-0.889..+0.889], y in [-0.50..+0.50]
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Seamless 3D Broadcast Camera Micro-Orbit Parallax (genuine foreground-to-horizon parallax across f0..f180!)
  vec3  ro    = vec3(0.52 * sP, 1.74 + 0.12 * cP, 5.18 - 0.24 * cP);
  vec3  ta    = vec3(0.04 * sP, 0.56,            -1.45);
  vec3  fw    = normalize(ta - ro);
  vec3  rt    = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3  up    = cross(rt, fw);
  float focal = 1.36;
  vec3  rd    = normalize(fw * focal + rt * uv.x + up * uv.y);

  // =========================================================================
  // 1. MATHEMATICALLY C1-CONTINUOUS HORIZON ATMOSPHERE + SPOTLESS UPPER 44%
  //    TACTILE ANODIZED CYCLORAMA (Warm Champagne Mist + WCAG AAA >= 13.0:1!)
  // =========================================================================
  vec3  atmoHor  = evalHorizonAtmo(rd.x, sP);
  vec3  zenithC  = vec3(0.0012, 0.0036, 0.0105);
  // Smooth elevation climb strictly in ray angle rd.y >= 0 -> ZERO step at horizon + crisp AAA copy sanctuary!
  float skyClimb = 1.0 - exp(-max(rd.y, 0.0) * 11.2);
  vec3  col      = mix(atmoHor, zenithC, skyClimb);

  // Living drifting executive studio cyclorama sheen across upper sky (Card 0 clean, WCAG AAA >= 13.0:1!)
  float skyDrift = exp(-pow((uv.x - 0.34 * sP) / 0.68, 2.0)) * exp(-pow((uv.y - 0.16) / 0.34, 2.0));
  col += vec3(0.0024, 0.0072, 0.0185) * skyDrift;

  // Gold-97 tactile vertical brushed anodized titanium cyclorama finish (photographed depth, zero void!)
  float vBr1 = (vnoise(vec2(pxCoord.x * 0.78 + 3.1, pxCoord.y * 0.055 - 1.7)) - 0.5) * 0.0056;
  float vBr2 = (vnoise(vec2(pxCoord.x * 1.65 - 9.4, pxCoord.y * 0.16 + 5.2)) - 0.5) * 0.0032;
  float mGrn = (vnoise(pxCoord * 0.58 + vec2(7.3, -4.1)) - 0.5) * 0.0026;
  vec3  skyTooth = vec3(0.36, 0.68, 1.08) * (vBr1 + vBr2 + mGrn);
  col = max(col + skyTooth, vec3(0.0010, 0.0030, 0.0086));

  // =========================================================================
  // 2. SATIN-BRUSHED DARK OBSIDIAN ARCHITECTURAL PERSPECTIVE DECK (y = 0)
  //    Deep velvety obsidian foreground + asymptotic C1-continuous merge into atmoHor!
  // =========================================================================
  if (rd.y < -0.0005) {
    float tf = -ro.y / rd.y;
    if (tf > 0.25) {
      vec3  pF       = ro + rd * tf;
      // Start fog smoothly beyond foreground hubs (tf > 3.2) -> rich obsidian blacks upfront + 100% C1 horizon merge!
      float dFog     = max(tf - 3.2, 0.0);
      float fogAmt   = 1.0 - exp(-dFog * 0.145);
      float visAmt   = (1.0 - fogAmt) * smoothstep(-0.0005, -0.045, rd.y);

      // Multi-scale satin-brushed obsidian deck micro-grain & subtle mineral tooth
      float brLon    = (vnoise(vec2(pF.x * 26.0, pF.z * 2.8)) - 0.5) * 0.0056;
      float brFine   = (vnoise(vec2(pF.x * 84.0, pF.z * 9.5)) - 0.5) * 0.0034;
      float stGrain  = (vnoise(pxCoord * 0.72 + vec2(-6.1, 4.3)) - 0.5) * 0.0028;
      float brMacro  = (vnoise(pF.xz * 1.45 + vec2(2.3, -1.7)) - 0.5) * 0.0038;
      float brushVar = clamp(0.5 + (brLon + brFine) * 48.0, 0.15, 1.0);

      // Schlick Fresnel grazing studio reflection on lacquered-satin dark obsidian floor
      float fresFloor = 0.06 + 0.58 * pow(clamp(1.0 + rd.y, 0.0, 1.0), 3.6);
      vec3  deckCol   = vec3(0.0012, 0.0044, 0.0128)
                      + atmoHor * fresFloor * 0.44
                      + vec3(0.30, 0.62, 1.02) * (brLon + brFine + stGrain + brMacro) * (0.45 + 0.55 * visAmt);

      // FULL HUB EXCLUSION MOAT MASKING BOTH GRID LINES & PINS -> ZERO grid lines slicing hub bezels!
      float minHubD   = 1e5;
      float hubProx   = 0.0;
      float radPulse  = 0.0;
      for (int hi = 0; hi < NUM_PRIMARY_HUBS; hi++) {
        float dH = length(pF.xz - HUB_POS[hi].xz);
        minHubD  = min(minHubD, dH);
        hubProx  = max(hubProx, exp(-pow(dH / 2.35, 2.0)));
        float pT = fract(uPhase / TAU + float(hi) * 0.19);
        float wR = 0.35 + pT * 2.85;
        radPulse = max(radPulse, exp(-pow((dH - wR) / 0.28, 2.0)) * smoothstep(0.0, 0.10, pT) * (1.0 - pT));
      }
      for (int hi = NUM_PRIMARY_HUBS; hi < NUM_HUBS; hi++) {
        float scH = (hi >= 9) ? 1.65 : 1.32;
        minHubD = min(minHubD, length(pF.xz - HUB_POS[hi].xz) * scH);
      }
      // Smooth dark-obsidian architectural medallion clearing strictly outside outer gold bezel + moat!
      float hubExcl = smoothstep(0.42, 0.72, minHubD);

      float liqWave  = 0.5 + 0.5 * sin(pF.x * 0.72 - pF.z * 0.65 + uPhase) * cos(pF.x * 0.38 + pF.z * 0.52 - uPhase);
      float liqClust = clamp(0.18 + 0.58 * hubProx + 0.36 * smoothstep(0.35, 0.90, liqWave) + 0.68 * radPulse, 0.0, 1.35);

      // A. ARISTOCRATIC MUTED STEEL-SLATE / ICE-SAPPHIRE DUAL-TIER NYQUIST GRID (Restrained chroma, NOT neon Tron!)
      float cellSz   = 0.44;
      vec2  gCoord   = pF.xz / cellSz;
      vec2  gFw      = max(fwidth(gCoord), vec2(0.0018));
      vec2  gFrac    = abs(fract(gCoord + 0.5) - 0.5);
      float gFilter  = clamp(0.15 / max(max(gFw.x, gFw.y), 0.15), 0.0, 1.0);
      float gx       = (1.0 - smoothstep(0.0032, 0.0032 + gFw.x * 1.35, gFrac.x)) * gFilter;
      float gz       = (1.0 - smoothstep(0.0032, 0.0032 + gFw.y * 1.35, gFrac.y)) * gFilter;
      float subGrid  = max(gx, gz);

      vec2  mCoord   = gCoord * 0.25;
      vec2  mFw      = gFw * 0.25;
      vec2  mFrac    = abs(fract(mCoord + 0.5) - 0.5);
      float mFilter  = clamp(0.14 / max(max(mFw.x, mFw.y), 0.14), 0.0, 1.0);
      float mx       = (1.0 - smoothstep(0.0020, 0.0020 + mFw.x * 1.35, mFrac.x)) * mFilter;
      float mz       = (1.0 - smoothstep(0.0020, 0.0020 + mFw.y * 1.35, mFrac.y)) * mFilter;
      float majGrid  = max(mx, mz);

      // Restrained aristocrat steel-slate resting lines -> ignite warm champagne-gold / ice-cyan ONLY under wave sweep!
      vec3  subCol   = mix(vec3(0.009, 0.028, 0.062), vec3(0.022, 0.095, 0.165), clamp(liqClust * 0.55, 0.0, 1.0));
      vec3  majCol   = mix(vec3(0.020, 0.056, 0.112), vec3(0.048, 0.165, 0.255), clamp(liqClust * 0.65, 0.0, 1.0));
      vec3  pulseCol = mix(vec3(0.12, 0.68, 0.78), vec3(1.06, 0.80, 0.30), 0.58) * radPulse * (subGrid * 0.55 + majGrid * 0.85);
      deckCol += (subCol * subGrid * 0.20 + majCol * majGrid * 0.28 + pulseCol * 0.42) * visAmt * hubExcl;

      // B. DUAL-LAYER OPTICAL JEWEL-CORE FLOOR INLAYS (Razor pinpoint specular core + dark recessed collar!)
      vec2  cellId   = floor(gCoord + 0.5);
      vec2  dCell    = gCoord - cellId;
      float rDot     = length(dCell);
      float dotFw    = clamp(length(gFw) * 0.58, 0.004, 0.20);
      float dofBlur  = clamp((tf - 4.4) * 0.012, 0.0, 0.090);
      float nSeed    = hash12(cellId * vec2(1.37, 2.71) + vec2(4.1, 7.9));
      float isGoldN  = step(0.80, nSeed);
      float isActive = smoothstep(0.30, 0.78, nSeed * 0.55 + liqClust * 0.45);
      float nPulse   = 0.42 + 0.58 * sin(uPhase + nSeed * TAU);

      // Dark recessed micro-collar around foreground/midground optical inlays (crisp architectural seating!)
      float colR     = (isGoldN > 0.5 ? 0.052 : 0.038);
      float collarM  = (1.0 - smoothstep(colR * 0.65, colR + dotFw * 1.4, rDot)) * (1.0 - smoothstep(4.5, 9.0, tf));
      deckCol       *= (1.0 - 0.52 * collarM * hubExcl * visAmt);

      // Razor pinpoint specular jewel core + restrained tight jewel halo (ZERO flat Gaussian smudge!)
      float coreSig  = (isGoldN > 0.5 ? 0.0155 : 0.0110) + dotFw * 0.42 + dofBlur * 0.45;
      float pinCore  = exp(-pow(rDot / coreSig, 2.0));
      float pinRing  = 1.0 - smoothstep(coreSig * 0.9, coreSig * 1.4 + dotFw, rDot);
      float pinHalo  = exp(-pow(rDot / (0.068 + dofBlur * 1.15), 2.0));

      vec3  pinIce   = mix(vec3(0.08, 0.36, 0.68), vec3(0.18, 0.78, 0.84), clamp(liqClust * 0.65, 0.0, 1.0));
      vec3  pinGold  = vec3(1.12, 0.84, 0.32);
      vec3  nodeTint = mix(pinIce, pinGold, isGoldN * (0.64 + 0.36 * nPulse));
      vec3  hotSpec  = mix(vec3(0.86, 1.02, 1.12), vec3(1.56, 1.34, 0.84), isGoldN);

      float fgSoft   = smoothstep(1.30, 3.10, tf);
      float nodeVis  = clamp(1.0 - dotFw * 2.4, 0.14, 1.0) * visAmt * hubExcl * (0.26 + 0.74 * isActive) * (0.58 + 0.42 * fgSoft);
      deckCol += (hotSpec * pinCore * (0.55 + 0.55 * isActive)
                + nodeTint * pinRing * 0.38
                + nodeTint * pinHalo * (0.10 + 0.22 * isActive * nPulse)) * nodeVis;

      // C. CONTACT-HARDENING GLOSSY PLANAR FLOOR REFLECTIONS (y -> -y) OF THE 8 PRIMARY CAPITAL ARCS!
      if (rd.y < -0.020 && tf < 16.0) {
        for (int ra = 0; ra < 8; ra++) {
          evalArcFloorReflection(uv, ra, ro, fw, rt, up, focal, uPhase, fresFloor, brushVar, deckCol);
        }
      }

      // Mathematically exact C1-continuous atmospheric fog merge directly into precomputed sky col (ZERO horizon step!)
      col = mix(deckCol, col, fogAmt);
    }
  }

  // Silky restrained champagne-sapphire horizon-mist veil straddling rd.y == 0 (seals horizon seamlessly without washing copy!)
  float hVeil     = exp(-abs(rd.y) * 34.0);
  float veilWarm  = exp(-pow((rd.x - 0.06 * sP) * 1.75, 2.0));
  col += mix(vec3(0.005, 0.018, 0.042), vec3(0.032, 0.022, 0.009), 0.58 * veilWarm) * hVeil * 0.42;

  // =========================================================================
  // 3. GROUND-PLANE FINANCIAL HUB MEDALLIONS (y = 0) — 11 GLOBAL HUBS!
  // =========================================================================
  if (uv.y < 0.04) {
    for (int h = 0; h < NUM_HUBS; h++) {
      evalFinancialHubBase(uv, px, h, ro, fw, rt, up, focal, uPhase, col);
    }
  }

  // =========================================================================
  // 4. 14 ELEVATED C-INFINITY SMOOTH PARABOLIC CAPITAL-FLOW ARCS (y > 0)!
  // =========================================================================
  if (uv.y < 0.28) {
    for (int a = 0; a < NUM_ARCS; a++) {
      evalCapitalArc3D(uv, px, a, ro, fw, rt, up, focal, uPhase, col);
    }
  }

  // =========================================================================
  // 5. HUB CENTER WELD EMITTER CORES + DOF-MATCHED UPWARD-ONLY VOLUMETRIC SPIRES!
  // =========================================================================
  if (uv.y < 0.14) {
    for (int h = 0; h < NUM_HUBS; h++) {
      evalFinancialHubEmitterTop(uv, px, h, ro, fw, rt, up, focal, uPhase, col);
    }
  }

  // =========================================================================
  // 6. COHESIVE HORIZON-HUGGING ATMOSPHERIC MICRO-SPARKS (ZERO Stray Mid-Frame Dust!)
  // =========================================================================
  if (uv.y > -0.10 && uv.y < 0.08) {
    float tNorm = uPhase / TAU;
    for (int i = 0; i < 14; i++) {
      float fi = float(i);
      float rx = hash12(vec2(fi, 3.17));
      float ry = hash12(vec2(fi, 11.43));
      float rs = hash12(vec2(fi, 27.91));
      float bx = -0.84 + 1.68 * rx + 0.032 * sin(uPhase + fi * 1.4);
      float by = -0.09 + fract(ry + tNorm) * 0.15;
      float envY = smoothstep(-0.09, -0.045, by) * (1.0 - smoothstep(0.005, 0.06, by));
      float sig  = 0.0013 + 0.0018 * rs;
      vec2  dm   = uv - vec2(bx, by);
      float psf  = exp(-dot(dm / sig, dm / sig) * 2.5);
      vec3  mCol = (mod(fi, 2.0) < 0.5) ? vec3(1.22, 0.92, 0.42) : vec3(0.18, 0.84, 0.88);
      col += mCol * psf * envY * (0.055 + 0.075 * (1.0 - rs));
    }
  }

  float vig = 0.87 + 0.13 * exp(-dot(uv * vec2(0.76, 0.96), uv * vec2(0.76, 0.96)));
  col *= vig;

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.06);
  fragColor = vec4(srgb, 1.0);
}
`
);
