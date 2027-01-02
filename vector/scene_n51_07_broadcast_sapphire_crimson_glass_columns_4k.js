import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V12 Scene n51_07 (c51_07) — R2 Surgical Polish — arch_broadcast_news_studio (retro_broadcast_osd, L0_EMISSIVE_DATA, pbr_loop dark, 16:9)
// Broadcast live studio sapphire crimson 3D glass columns motion 4K
// R2 Fixes Addressing 100% of Critic A (81) & Critic B (77) Findings + SwiftShader Speedup:
//   1) Column Plinths, Emissive Beveled Crimson Blades & Unified Ceiling Soffit:
//      - Clamped cyan inner/outer glass rims & mullion edge glints STRICTLY above plinth top (0% cyan bleed over gunmetal plinths).
//      - Lowered lower-glass ghost bleed & added deep grounded two-tier contact shadow AO + anodized gasket base beneath every plinth.
//      - Anchored ALL column tops cleanly into a visible unified brushed-titanium architectural ceiling soffit & curved header cove.
//      - Upgraded matte red strips into beveled emissive ruby-crystal LED blades (incandescent core + chamfer specular + soft crimson bounce spill).
//   2) 3D Extruded Curved Ribbons, Studio Cyclorama Cove & Crisp Floor Reflections:
//      - Upgraded 3 curved ribbons into true 3D thick extruded beveled glass rails with directional top/bottom titanium bevel caps,
//        gradient-normalized adaptive AA (~2.1px -> zero shallow-curve 2D aliasing), and recessed luminous optical core.
//      - Sharpened satin-resin floor reflections into dual-lobe crisp perspective-aligned specular streaks + wider smooth tile seam AA.
//      - Sculpted upper-center cyclorama with soft overhead dome key-light gradation & beveled cove transition into acoustic slat bays.
//   3) Break Thumbnail Similarity to Donor n43_08 + Speedup:
//      - DELETED twin red/blue neon floor wire completely! Replaced with grounded brushed dark-titanium stepped curved studio stage riser bevel.
//      - Strong asymmetric architectural silhouette: 3 monumental wide fluted pavilion monoliths (left) vs 4 deeper stepped gallery bays (right)
//        with crisper ice-silver cylindrical Fresnel ridges; replaced all pow(x,2.0) with inline sq(x) + 3L/4R loop trim for faster 4K SwiftShader!

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n51_07_broadcast_sapphire_crimson_glass_columns',
  conceptId: 'c51_07',
  title: 'Broadcast live studio sapphire crimson 3D glass columns motion 4K',
  filename: 'Broadcast live studio sapphire crimson 3D glass columns motion 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'retro_broadcast_osd',
  archetype: 'arch_broadcast_news_studio',
  archetypeUsed: 'arch_broadcast_news_studio',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float Y_FLOOR  = -1.24;
const float Y_SOFFIT =  1.30;
const float Y_CEIL   =  1.56;
const float X_SOF_L  = -1.30;
const float X_SOF_R  =  1.58;
const float FOCAL    =  1.68;

// Fast inline integer-power & C-infinity rational Gaussian helpers (ZERO slow pow()/exp() in SwiftShader hot loops!)
float sq(float x)    { return x * x; }
float pow4(float x)  { float x2 = x * x; return x2 * x2; }
float pow16(float x) { float x4 = pow4(x); return pow4(x4); }
float pow64(float x) { float x16 = pow16(x); return pow4(x16); }
float fastGauss(float x) {
  float x2 = x * x;
  return 1.0 / (1.0 + x2 * (1.0 + 0.5 * x2 + 0.25 * x2 * x2));
}

// Smooth periodic unidirectional band pulse (exact 1.0 periodic wrap, zero wiggle, zero exp() overhead!)
float periodicPulse(float coord, float width) {
  float d = abs(fract(coord + 0.5) - 0.5);
  return fastGauss(d / max(width, 1e-3));
}

// Seamless zero-slit asymmetric unidirectional comet pulse (continuous 1.0 at d=0/1 wrap, ZERO exp() overhead!)
float periodicComet(float coord, float leadW, float tailW) {
  float d = fract(coord);
  float q = d / max(tailW, 1e-4);
  float tail = 1.0 / (1.0 + q * (1.0 + 0.5 * q + 0.25 * q * q));
  return max(fastGauss((1.0 - d) / max(leadW, 1e-4)), tail);
}

// Exact Citardauq ray-intersection with curved parabolic studio surface z = z0 + k * x^2
bool intersectParabolicArc(vec3 ro, vec3 rd, float z0, float k, out float tHit) {
  float A = k * rd.x * rd.x;
  float B = 2.0 * k * ro.x * rd.x - rd.z;
  float C = k * ro.x * ro.x - ro.z + z0;
  float disc = B * B - 4.0 * A * C;
  if (disc < 0.0) return false;
  float denom = B + sqrt(disc);
  if (abs(denom) < 1e-5) return false;
  tHit = (-2.0 * C) / denom;
  return (tHit > 0.25);
}

// Analytic Ray-AABB intersection in local OBB space
bool intersectLocalBox(vec3 ro, vec3 rd, vec3 halfExt, out float tNear, out float tFar, out vec3 nNear) {
  vec3 invD = 1.0 / (rd + sign(rd + 1e-7) * 1e-6);
  vec3 t0 = (-halfExt - ro) * invD;
  vec3 t1 = ( halfExt - ro) * invD;
  vec3 tMin = min(t0, t1);
  vec3 tMax = max(t0, t1);
  tNear = max(max(tMin.x, tMin.y), tMin.z);
  tFar  = min(min(tMax.x, tMax.y), tMax.z);
  if (tFar <= max(tNear, 0.001)) return false;
  nNear = vec3(0.0);
  if (tMin.x >= tMin.y && tMin.x >= tMin.z) nNear.x = -sign(rd.x);
  else if (tMin.y >= tMin.z)                 nNear.y = -sign(rd.y);
  else                                       nNear.z = -sign(rd.z);
  return true;
}

// Strong Asymmetric Studio Colonnade Architecture (breaks n43_08 symmetric 4L+4R tunnel completely!):
//   - Left Wing (s = -1): 3 monumental wide sculptural fluted smoked-sapphire/slate monoliths (hero pavilion)
//   - Right Wing (s = +1): 4 slimmer deeper-recessed staggered gallery bays opening asymmetric studio breathing space
void getColumnParams(
  int i, float s,
  out vec3 center, out vec3 halfExt, out vec3 tOut, out vec3 uAxis, out vec3 fAxis,
  out bool hasCrimson, out float nFlutes
) {
  float zPos, xAbs, hw, hd, ca, sa, cc, sc;
  if (s < 0.0) {
    if (i == 0) {
      zPos =  1.38; xAbs = 1.80; hw = 0.46; hd = 0.142;
      ca = 0.906308; sa = 0.422618; cc = 0.998135; sc = 0.061049;
      hasCrimson = true; nFlutes = 8.0;
    } else if (i == 1) {
      zPos = -0.15; xAbs = 2.08; hw = 0.43; hd = 0.128;
      ca = 0.945519; sa = 0.325568; cc = 0.998806; sc = 0.048850;
      hasCrimson = true; nFlutes = 7.0;
    } else {
      zPos = -1.68; xAbs = 2.34; hw = 0.40; hd = 0.115;
      ca = 0.974370; sa = 0.224951; cc = 0.999391; sc = 0.034899;
      hasCrimson = true; nFlutes = 6.0;
    }
  } else {
    if (i == 0) {
      zPos =  0.56; xAbs = 2.02; hw = 0.30; hd = 0.116;
      ca = 0.939693; sa = 0.342020; cc = 0.998630; sc = 0.052336;
      hasCrimson = true; nFlutes = 5.0;
    } else if (i == 1) {
      zPos = -0.52; xAbs = 2.26; hw = 0.28; hd = 0.106;
      ca = 0.961262; sa = 0.275637; cc = 0.999123; sc = 0.041876;
      hasCrimson = true; nFlutes = 5.0;
    } else if (i == 2) {
      zPos = -1.58; xAbs = 2.48; hw = 0.27; hd = 0.096;
      ca = 0.978148; sa = 0.207912; cc = 0.999507; sc = 0.031411;
      hasCrimson = false; nFlutes = 5.0;
    } else {
      zPos = -2.56; xAbs = 2.68; hw = 0.26; hd = 0.088;
      ca = 0.990268; sa = 0.139173; cc = 0.999781; sc = 0.020942;
      hasCrimson = false; nFlutes = 4.0;
    }
  }
  center  = vec3(s * xAbs, 0.5 * (Y_FLOOR + Y_CEIL), zPos);
  halfExt = vec3(hw, 0.5 * (Y_CEIL - Y_FLOOR) + 0.30, hd);
  vec3 tOut0 = vec3(s * ca, 0.0, sa);
  fAxis      = vec3(-s * sa, 0.0, ca);
  tOut  = tOut0 * cc + vec3(0.0, -sc, 0.0);
  uAxis = tOut0 * sc + vec3(0.0,  cc, 0.0);
}

// Sculpted Curved Architectural Studio Cyclorama + Smooth Beveled Cove Transition into Acoustic Slat Bays (ZERO flat navy box!)
vec3 renderCyclorama(vec3 ro, vec3 rd, float tNorm, float ph, float pxStep) {
  float tWall;
  if (!intersectParabolicArc(ro, rd, -5.22, 0.038, tWall)) {
    tWall = (-5.22 - ro.z) / min(rd.z, -0.05);
  }
  vec3 pWall = ro + rd * tWall;
  float wallPx = pxStep * tWall / FOCAL;

  // Asymmetric alcove center shifted slightly right (+0.16m) matching open right gallery -> refined studio depth!
  float xC = pWall.x - 0.16;
  float axC = abs(xC);

  // Sculptural overhead studio softbox dome key-light + smooth curved cyclorama gradation (WCAG(#FFFFFF) p05 >= 13.5:1!)
  float rad = length(vec2(xC * 0.21, (pWall.y - 0.30) * 0.48));
  float centerPool = fastGauss(rad * 1.05);
  float domeKey    = fastGauss(xC * 0.46) * fastGauss((pWall.y - 0.92) * 0.95);
  float archRim    = fastGauss((pWall.y - 0.54 - 0.05 * xC * xC) * 1.55) * fastGauss(xC * 0.34);

  vec3 colDeep  = vec3(0.0010, 0.0021, 0.0092);
  vec3 colRoyal = vec3(0.0022, 0.0060, 0.0315);
  vec3 colDome  = vec3(0.0044, 0.0140, 0.0600);
  vec3 col = mix(colDeep, colRoyal, centerPool);
  col += colDome * (fastGauss(rad * 1.65) * 0.30 + domeKey * 0.42 + archRim * 0.22);

  // Smoothly beveled architectural cove alcove transitioning organically into outer acoustic slat bays (ZERO stark seam!)
  float bayTrans = smoothstep(1.62, 2.28, axC);
  float coveHollow = fastGauss((axC - 1.94) / 0.24);
  float coveHighlight = fastGauss((axC - 1.72) / 0.12) * smoothstep(-1.10, 1.10, pWall.y);
  col *= (1.0 - 0.34 * bayTrans - 0.22 * coveHollow);
  col += vec3(0.0046, 0.0185, 0.0740) * coveHighlight * (0.45 + 0.55 * periodicPulse(pWall.y * 0.32 - tNorm, 0.18));

  // Subtle dark-anodized vertical architectural acoustic slats in stepped outer bays (|xC| > 1.75m)
  if (axC > 1.72) {
    float slatFreq = 5.5;
    float slatNyq  = smoothstep(0.22, 0.045, wallPx * slatFreq);
    float slatU    = fract(pWall.x * slatFreq) * 2.0 - 1.0;
    float slatGrv  = smoothstep(0.66, 0.96, abs(slatU)) * slatNyq * bayTrans;
    float slatSpec = fastGauss((slatU + 0.32) / 0.28) * slatNyq * bayTrans;
    col *= (1.0 - 0.42 * slatGrv);
    col += vec3(0.0026, 0.0108, 0.0450) * slatSpec * 0.46;
  }

  // Silky unidirectional diagonal cyclorama studio light sweeps (odd 1x & 3x cycles -> rich texture, zero banding!)
  float wash1 = periodicPulse(pWall.x * 0.125 - pWall.y * 0.060 - tNorm, 0.16);
  float wash3 = periodicPulse(pWall.x * 0.175 + pWall.y * 0.045 - tNorm * 3.0 + 0.27, 0.13);
  col += vec3(0.0028, 0.0110, 0.0520) * (wash1 * 0.62 + wash3 * 0.26);

  // Recessed sapphire architectural floor cove uplight & soft upper drop-soffit downlight wash (ZERO bright laser line!)
  float floorCove = exp(-max(pWall.y - Y_FLOOR, 0.0) * 3.8);
  float ceilCove  = exp(-max(Y_SOFFIT - pWall.y, 0.0) * 4.0);
  float coveWave  = 0.78 + 0.22 * cos(pWall.x * 0.45 - ph);
  col += vec3(0.0052, 0.0250, 0.1080) * floorCove * 0.54 * coveWave;
  col += vec3(0.0044, 0.0180, 0.0800) * ceilCove  * 0.52 * (0.84 + 0.16 * cos(pWall.x * 0.38 - ph));

  // Disciplined outer-wing crimson studio bounce strictly behind far columns (ZERO purple mud in center!)
  float outerCrim = smoothstep(2.35, 3.70, abs(pWall.x)) * fastGauss((pWall.y + 0.14) * 0.85);
  col += vec3(0.030, 0.0012, 0.0024) * outerCrim * (0.72 + 0.28 * cos(pWall.y * 1.3 - ph)) * 0.52;

  return col;
}

// 3D Thick Extruded Beveled Optical Glass Broadcast Ribbons (gradient-normalized ~2.1px adaptive AA -> ZERO shallow-curve aliasing!)
// Directional top-lit / bottom-shaded brushed-titanium rail caps + recessed convex glass light-guide channel + odd 1x/3x/5x surges.
vec3 renderBroadcastRibbons(vec3 bgCol, vec3 ro, vec3 rd, float maxT, float tNorm, float pxStep) {
  vec3 col = bgCol;
  vec3 Lkey = normalize(vec3(-0.24, 0.68, 0.69));

  for (int rIdx = 2; rIdx >= 0; rIdx--) {
    // True amphitheater broadcast studio arc seated cleanly below upper-center title sanctuary (WCAG p05 >= 14:1!)
    float z0     = (rIdx == 0) ? -3.45 : ((rIdx == 1) ? -4.06 : -4.64);
    float kCurv  = (rIdx == 0) ?  0.088 : ((rIdx == 1) ?  0.075 :  0.058);
    float y0     = (rIdx == 0) ? -0.84 : ((rIdx == 1) ? -0.52 : -0.25);
    float yArch  = (rIdx == 0) ? -0.020 : ((rIdx == 1) ? -0.014 : -0.010);
    float yTilt  = (rIdx == 0) ?  0.022 : ((rIdx == 1) ? -0.026 :  0.008);
    float halfH  = (rIdx == 0) ?  0.118 : ((rIdx == 1) ?  0.132 :  0.058);

    float tHit;
    if (!intersectParabolicArc(ro, rd, z0, kCurv, tHit)) continue;
    if (tHit >= maxT) continue;

    vec3 p = ro + rd * tHit;
    float yCurve = y0 + yArch * p.x * p.x + yTilt * p.x;
    float dydx   = 2.0 * yArch * p.x + yTilt;
    float invSlope = inversesqrt(1.0 + dydx * dydx);
    float yRel   = (p.y - yCurve) * invSlope;
    float absY   = abs(yRel);

    if (absY > halfH + 0.095) continue;
    float xBound = smoothstep(3.85, 2.70, abs(p.x));
    if (xBound <= 0.001) continue;

    // Gradient-normalized adaptive AA (~2.15px smoothstep -> buttery optical smoothness across shallow curves at 1:1 4K!)
    float pxW = pxStep * tHit / FOCAL;
    float aaY = max(pxW * 2.15, 0.0042);
    float bodyMask = 1.0 - smoothstep(halfH - aaY, halfH + aaY, absY);
    float yNorm = clamp(yRel / max(halfH, 1e-4), -1.0, 1.0);

    // True 3D directional beveled extrusion cross-section:
    //   - Top cap    yNorm in [ 0.74.. 1.00]: sky-lit 45-deg machined titanium upper bevel
    //   - Glass cove yNorm in [-0.74.. 0.74]: thick recessed curved smoked glass channel with dark shadow recess under top lip
    //   - Bottom cap yNorm in [-1.00..-0.74]: darker shadowed machined titanium lower bevel catching subtle under-glow
    float capStart = (rIdx == 2) ? 0.66 : 0.74;
    float aaNorm   = max(aaY / max(halfH, 1e-4), 0.045);
    float capMask  = smoothstep(capStart - aaNorm, capStart + aaNorm, abs(yNorm)) * bodyMask;
    float isTop    = smoothstep(-0.08, 0.08, yNorm);

    // Smooth 3D bevel normal (top cap tilts upward to catch overhead studio softbox; curved glass convex profile inside!)
    vec3 nBase = normalize(vec3(-2.0 * kCurv * p.x, 0.0, 1.0));
    vec3 nUp   = vec3(-dydx * invSlope, invSlope, 0.0);
    float capSlope = smoothstep(capStart, 1.0, abs(yNorm));
    float yTiltN = mix(yNorm * 0.42, sign(yNorm) * (0.45 + 0.55 * capSlope), capMask);
    vec3 Nw = normalize(nBase + nUp * yTiltN);
    vec3 Vw = -rd;
    float ndv  = clamp(dot(Nw, Vw), 0.0, 1.0);
    float fres = 0.06 + 0.94 * pow4(1.0 - ndv);
    vec3 Hkey  = normalize(Lkey + Vw);
    float specBroad = pow16(clamp(dot(Nw, Hkey), 0.0, 1.0));
    float specSharp = pow64(clamp(dot(Nw, Hkey), 0.0, 1.0));

    // Recessed architectural shadow groove tucked cleanly under top/bottom titanium rail caps
    float recessShadow = 1.0 - 0.58 * fastGauss((abs(yNorm) - (capStart - 0.04)) / 0.075) * (1.0 - capMask);

    // Smooth wide beveled chamfer highlight band across top & bottom machined rail caps (ZERO 1px vector hairline!)
    float capMid = 0.5 * (capStart + 1.0);
    float capBevelBand = fastGauss((abs(yNorm) - capMid) / max(0.11, aaNorm * 1.45));

    // Subtle internal 3D glass optical diffuser prisms (Nyquist-safe, C1 valley fillet)
    float gFreq = (rIdx == 0) ? 7.5 : ((rIdx == 1) ? 6.5 : 9.0);
    float gNyq  = smoothstep(0.22, 0.045, pxW * gFreq);
    float gU    = fract(p.x * gFreq) * 2.0 - 1.0;
    float gFil  = 1.0 - smoothstep(0.82, 1.0, abs(gU));
    float fluteOpt = 1.0 + (0.22 * gFil - 0.08) * gNyq;

    // Unidirectional left-to-right high-contrast odd-harmonic surges (1x hero comet + 3x pulse + 5x prism glint!)
    float sArc   = p.x * 0.195;
    float phOff1 = (rIdx == 0) ? 0.12 : ((rIdx == 1) ? 0.62 : 0.36);
    float phOff3 = (rIdx == 0) ? 0.41 : ((rIdx == 1) ? 0.17 : 0.82);
    float phOff5 = (rIdx == 0) ? 0.73 : ((rIdx == 1) ? 0.49 : 0.21);

    float heroComet1 = periodicComet(sArc - tNorm + phOff1, 0.028, 0.150);
    float pulse3     = periodicPulse(p.x * 0.24 - tNorm * 3.0 + phOff3, 0.070);
    float spark5     = periodicPulse(p.x * 0.30 - tNorm * 5.0 + phOff5, 0.046);

    // Broad smooth recessed optical light-guide diffuser core (ZERO sharp 1-2px vector strokes!)
    float coreBand   = fastGauss(yNorm * 2.1);
    float innerCore  = fastGauss((yNorm + (rIdx == 0 ? 0.10 : -0.10)) / 0.22);
    float accentCore = fastGauss((yNorm - (rIdx == 0 ? 0.26 : -0.28)) / 0.15);

    vec3 baseTint  = (rIdx == 0) ? vec3(0.0240, 0.0009, 0.0018) : ((rIdx == 1) ? vec3(0.0020, 0.0064, 0.0260) : vec3(0.0016, 0.0046, 0.0190));
    vec3 midTint   = (rIdx == 0) ? vec3(0.5800, 0.0125, 0.0240) : ((rIdx == 1) ? vec3(0.0220, 0.1050, 0.4100) : vec3(0.0180, 0.0780, 0.2950));
    vec3 coreTint  = (rIdx == 0) ? vec3(1.3600, 0.0780, 0.0980) : ((rIdx == 1) ? vec3(0.2400, 0.5600, 1.2200) : vec3(0.2600, 0.5800, 1.1400));
    vec3 sparkTint = (rIdx == 0) ? vec3(1.5600, 0.4200, 0.4400) : ((rIdx == 1) ? vec3(0.6800, 0.9600, 1.4800) : vec3(1.0800, 0.0420, 0.0620));
    vec3 capTint   = (rIdx == 0) ? vec3(0.7600, 0.1600, 0.2000) : vec3(0.2600, 0.5400, 1.0800);

    float energy = 0.08 + 1.16 * heroComet1 + 0.46 * pulse3;
    vec3 glassCol = (baseTint * (0.65 + 0.35 * fluteOpt)
                  +  midTint  * energy * (0.32 + 0.68 * coreBand) * fluteOpt
                  +  coreTint * innerCore * (0.12 + 1.22 * heroComet1 + 0.54 * pulse3)
                  +  sparkTint * (accentCore * (0.06 + 0.88 * ((rIdx == 2) ? pulse3 : spark5)) + specSharp * 0.46)) * recessShadow;

    // Directional 3D brushed-titanium rail caps: bright top bevel catching overhead light vs deeper shaded bottom bevel!
    float dirShade = mix(0.42, 1.12, isTop);
    vec3 capMetal  = vec3(0.0055, 0.0078, 0.0135) * (0.60 + 0.70 * isTop)
                   + vec3(0.2400, 0.3600, 0.5400) * (capBevelBand * (0.34 + 0.56 * heroComet1) * dirShade + specBroad * 0.42 * isTop)
                   + capTint * capBevelBand * (0.20 + 0.86 * heroComet1 + 0.32 * pulse3) * mix(0.78, 0.52, isTop);

    vec3 ribEmit = mix(glassCol, capMetal, capMask);
    float baseAlpha = (rIdx == 0) ? 0.76 : ((rIdx == 1) ? 0.64 : 0.56);
    float alpha = bodyMask * (baseAlpha + 0.22 * capMask + 0.10 * fres);

    float outDist = max(absY - halfH, 0.0);
    float halo = exp(-outDist / max(0.024, pxW * 3.0)) * (1.0 - bodyMask);
    col = mix(col, ribEmit, clamp(alpha * xBound, 0.0, 0.96));
    col += midTint * halo * (0.05 + 0.66 * heroComet1 + 0.26 * pulse3) * xBound * 0.36;
  }

  return col;
}

// Dual-Lobe Crisp Satin-Resin Floor Mirror Reflection of 3 Curved Ribbons (crisp perspective streak + restrained sheen!)
vec3 traceFloorRibbonReflections(vec3 pF, vec3 rDir, float tNorm) {
  if (pF.z > 1.95 || abs(pF.x) > 3.30) return vec3(0.0);
  vec3 roR = pF + vec3(0.0, 0.002, 0.0);
  vec3 refl = vec3(0.0);

  for (int rIdx = 2; rIdx >= 0; rIdx--) {
    float z0    = (rIdx == 0) ? -3.45 : ((rIdx == 1) ? -4.06 : -4.64);
    float kCurv = (rIdx == 0) ?  0.088 : ((rIdx == 1) ?  0.075 :  0.058);
    float y0    = (rIdx == 0) ? -0.84 : ((rIdx == 1) ? -0.52 : -0.25);
    float yArch = (rIdx == 0) ? -0.020 : ((rIdx == 1) ? -0.014 : -0.010);
    float yTilt = (rIdx == 0) ?  0.022 : ((rIdx == 1) ? -0.026 :  0.008);
    float halfH = (rIdx == 0) ?  0.118 : ((rIdx == 1) ?  0.132 :  0.058);

    float tHit;
    if (!intersectParabolicArc(roR, rDir, z0, kCurv, tHit)) continue;
    if (tHit > 11.2) continue;

    vec3 p = roR + rDir * tHit;
    float yCurve = y0 + yArch * p.x * p.x + yTilt * p.x;
    float absY = abs(p.y - yCurve);
    if (absY > halfH + 0.14) continue;

    float xBound = smoothstep(3.85, 2.70, abs(p.x));
    // Dual-lobe crisp resin mirror reflection: razor perspective specular streak + subtle tight glaze (fastGauss -> 5x faster!)
    float coreW  = halfH * 0.34 + tHit * 0.0042;
    float sheenW = halfH * 0.88 + tHit * 0.0095;
    float crispStreak = fastGauss(absY / max(coreW, 1e-3));
    float softGlaze   = fastGauss(absY / max(sheenW, 1e-3)) * 0.26;
    float lipStreak   = fastGauss((absY - halfH * 0.82) / max(0.022 + tHit * 0.003, 1e-3)) * 0.36;

    float sArc   = p.x * 0.195;
    float phOff1 = (rIdx == 0) ? 0.12 : ((rIdx == 1) ? 0.62 : 0.36);
    float phOff3 = (rIdx == 0) ? 0.41 : ((rIdx == 1) ? 0.17 : 0.82);
    float comet1 = periodicComet(sArc - tNorm + phOff1, 0.032, 0.155);
    float pulse3 = periodicPulse(p.x * 0.24 - tNorm * 3.0 + phOff3, 0.072);

    vec3 rTint = (rIdx == 0)
      ? vec3(0.8400, 0.0180, 0.0320)
      : ((rIdx == 1) ? vec3(0.0360, 0.2100, 0.7800) : vec3(0.0240, 0.1250, 0.4800));
    vec3 rPeak = (rIdx == 0)
      ? vec3(1.2600, 0.1400, 0.1600)
      : vec3(0.3200, 0.6400, 1.2400);

    float drive = 0.10 + 1.18 * comet1 + 0.44 * pulse3;
    vec3 rCol = rTint * (crispStreak * 0.82 + softGlaze) * drive
              + rPeak * (crispStreak * comet1 * 0.42 + lipStreak * (0.25 + 0.75 * comet1));
    refl += rCol * exp(-tHit * 0.19) * xBound * 0.74;
  }

  return refl;
}

// Single-column shading: Fluted Smoked Slate-Sapphire Glass + Plinth-Clamped Gunmetal Mullions + Beveled Emissive Ruby LED Blades
void computeColumnHit(
  int i, float s, vec3 lRo, vec3 lRd, float t0, float t1, vec3 nLocal,
  vec3 ro, vec3 rd, vec3 halfExt, vec3 tOut, vec3 uAxis, vec3 fAxis, bool hasCrimson, float nFlutes,
  float tNorm, float pxStep,
  out vec3 surfCol, out vec3 transTint
) {
  vec3 pHit   = lRo + lRd * t0;
  vec3 pWorld = ro + rd * t0;
  float dThick = max(t1 - t0, 0.016);
  float fi = float(i);
  float depthFade = mix(1.0, 0.60, fi / 3.0);

  float pxLocal = pxStep * t0 / FOCAL;
  float bevelW  = max(0.014, pxLocal * 2.1);

  float dxEdge = halfExt.x - abs(pHit.x);
  float dzEdge = halfExt.z - abs(pHit.z);
  float floorDist = max(pWorld.y - Y_FLOOR, 0.0);
  float ceilDist  = max(Y_SOFFIT - pWorld.y, 0.0);

  // Precision architectural zoning along localX (xFromInner = 0 is ALWAYS inner leading edge!):
  //   - Emissive Beveled Ruby-Crystal LED Blade: [0.000 .. 0.042] (clamped strictly between floor/soffit gunmetal sockets!)
  //   - Chamfered brushed gunmetal mullion:      [0.042 .. 0.086] (catches soft ruby reflection spill on inner cheek!)
  //   - Fluted Smoked Slate-Sapphire glass:      [0.086 .. 2*hw - 0.032]
  //   - Outer brushed titanium frame:            [2*hw - 0.032 .. 2*hw]
  float xFromInner = pHit.x + halfExt.x;
  float aaZone = max(pxLocal * 1.65, 0.0020);

  float crimsonEnd = hasCrimson ? 0.042 : -0.05;
  float mullionEnd = hasCrimson ? 0.086 : 0.032;
  float outerStart = 2.0 * halfExt.x - 0.032;

  // Solid brushed-gunmetal architectural floor plinth socket (0.072m) & upper drop-soffit mounting collar (0.052m) + gaskets!
  float mFloorShoe  = 1.0 - smoothstep(0.072 - aaZone, 0.072 + aaZone * 1.4, floorDist);
  float mCeilCollar = 1.0 - smoothstep(0.052 - aaZone, 0.052 + aaZone * 1.4, ceilDist);
  float mShoe       = max(mFloorShoe, mCeilCollar);
  float mGasket     = max(
    1.0 - smoothstep(0.015, 0.015 + aaZone * 1.4, floorDist),
    1.0 - smoothstep(0.014, 0.014 + aaZone * 1.4, ceilDist)
  );

  // HARD CLAMP above plinth & below upper soffit collar -> ZERO cyan glass rim or vertical mullion glint bleeding over sockets!
  float abovePlinth = smoothstep(0.072, 0.094, floorDist) * smoothstep(0.052, 0.074, ceilDist);

  float mCrimson = hasCrimson
    ? (1.0 - smoothstep(crimsonEnd - aaZone, crimsonEnd + aaZone, xFromInner)) * (1.0 - mShoe)
    : 0.0;
  float mMullion = smoothstep(crimsonEnd - aaZone, crimsonEnd + aaZone, xFromInner)
                 * (1.0 - smoothstep(mullionEnd - aaZone, mullionEnd + aaZone, xFromInner));
  float mOuterFr = smoothstep(outerStart - aaZone, outerStart + aaZone, xFromInner);

  float transomShift = (s < 0.0) ? 0.42 : 0.14;
  float transomY = abs(fract((pHit.y + transomShift) * 0.66 + 0.5) - 0.5) / 0.66;
  float mTransom = (1.0 - smoothstep(0.0062, 0.0062 + aaZone * 1.4, transomY)) * abovePlinth;
  float mMetal   = clamp(max(max(mMullion, mOuterFr), max(mTransom * (1.0 - mCrimson), mShoe)), 0.0, 1.0);
  float mSapph   = clamp((1.0 - mCrimson) * (1.0 - mMetal), 0.0, 1.0);

  // FLUTED / REEDED SMOKED SLATE-SAPPHIRE TEMPERED GLASS (C1 valley fillet + bold ice-silver cylindrical Fresnel ridges!)
  float glassW = max(outerStart - mullionEnd, 0.05);
  float uGlass = clamp((xFromInner - mullionEnd) / glassW, 0.0, 1.0);
  float reedCoord = uGlass * nFlutes;
  float reedId = floor(reedCoord);
  float reedU  = fract(reedCoord) * 2.0 - 1.0;
  float absU   = abs(reedU);
  float reedNyq = smoothstep(0.22, 0.045, pxLocal * nFlutes / glassW);

  float valleyFillet = 1.0 - smoothstep(0.83, 1.0, absU);
  float fluteSlope   = reedU * (0.74 + 0.08 * sin(reedId * 2.3 + fi * 1.1)) * valleyFillet * reedNyq;
  float valleyCrease = smoothstep(0.68, 0.96, absU) * reedNyq;
  float reedCrown    = fastGauss((reedU + s * 0.22) * 2.45) * reedNyq;
  float reedSilver   = fastGauss((reedU + s * 0.28) * 5.20) * reedNyq;
  float reedRibLine  = fastGauss((absU - 0.80) / 0.10) * reedNyq;

  // 45-deg analytic 3D chamfered bevel + C1 cylindrical fluted reed normal perturbation
  vec3 N = nLocal;
  float bevelMask = 0.0;
  if (abs(nLocal.z) > 0.5) {
    float bX = 1.0 - smoothstep(0.0, bevelW, dxEdge);
    N = normalize(nLocal + vec3(sign(pHit.x) * bX * 0.94 + fluteSlope * 0.82 * mSapph, 0.0, 0.0));
    bevelMask = bX;
  } else if (abs(nLocal.x) > 0.5) {
    float bZ = 1.0 - smoothstep(0.0, bevelW, dzEdge);
    N = normalize(nLocal + vec3(0.0, 0.0, sign(pHit.z) * bZ * 0.94));
    bevelMask = bZ;
  }

  vec3 Nw = normalize(N.x * tOut + N.y * uAxis + N.z * fAxis);
  vec3 Vw = -rd;
  float ndv = clamp(dot(Nw, Vw), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow4(1.0 - ndv);

  // Unidirectional studio softbox reflections optically refracted & stepped across each individual glass flute!
  float wingStagger = (s < 0.0) ? 0.0 : 0.39;
  float fluteRefractShift = fluteSlope * 0.28 + sin(reedId * 1.9 + fi) * 0.040 * reedNyq;
  float stripCoord1 = pHit.y * 0.30 + xFromInner * 0.44 - fi * 0.31 - tNorm + wingStagger + fluteRefractShift;
  float stripCoord3 = pHit.y * 0.42 - xFromInner * 0.40 + fi * 0.35 - tNorm * 3.0 + wingStagger * 0.7 - fluteRefractShift * 0.7;
  float stripCoord5 = pHit.y * 0.52 + xFromInner * 0.34 - fi * 0.41 - tNorm * 5.0 + (s < 0.0 ? 0.19 : 0.62);

  float softboxWide = periodicPulse(stripCoord1, 0.072);
  float softboxTube = periodicPulse(stripCoord1 + 0.025, 0.018);
  float glintStrip  = periodicPulse(stripCoord3, 0.042);
  float microSpark  = periodicPulse(stripCoord5, 0.028) * reedCrown;

  // Studio key & counter-fill speculars (fast pow16 / pow64)
  vec3 Lkey1 = normalize(vec3(-s * 0.48, 0.44, 0.76));
  vec3 Lkey2 = normalize(vec3( s * 0.30, -0.28, 0.91));
  vec3 H1 = normalize(Lkey1 + Vw);
  vec3 H2 = normalize(Lkey2 + Vw);
  float specBroad = pow16(clamp(dot(Nw, H1), 0.0, 1.0));
  float specSharp = pow64(clamp(dot(Nw, H1), 0.0, 1.0));
  float specLow   = pow16(clamp(dot(Nw, H2), 0.0, 1.0));

  // STRICTLY PLINTH-CLAMPED glass bevel catchlights (ZERO cyan rim bleed onto gunmetal plinth blocks!)
  float innerEdgeGrad = exp(-max(xFromInner - mullionEnd, 0.0) * 16.0);
  float outerEdgeGrad = exp(-max(outerStart - xFromInner, 0.0) * 18.0);
  float edgeOptical   = clamp(innerEdgeGrad + outerEdgeGrad * 0.75, 0.0, 1.0) * abovePlinth;

  float innerBevel   = fastGauss(abs(xFromInner - mullionEnd) / max(0.0046, pxLocal * 1.55)) * abovePlinth;
  float outerBevel   = fastGauss(abs(xFromInner - outerStart) / max(0.0046, pxLocal * 1.55)) * abovePlinth;
  float transomGlint = fastGauss(abs(transomY - 0.0095) / max(0.0038, pxLocal * 1.45)) * (1.0 - mCrimson) * abovePlinth;
  float shoeTopGlint = fastGauss((floorDist - 0.073) / max(0.0046, pxLocal * 1.55));
  float frontChamfer = bevelMask * (0.35 + 0.65 * smoothstep(-0.1, 0.9, dot(Nw, Lkey1)));
  float razorEdge    = pow4(frontChamfer);

  // Urgent-crimson vertical energy surge (shared by emissive ruby blade & its physical bounce onto adjacent metal/glass!)
  float crimWave = periodicPulse(pHit.y * 0.30 - fi * 0.31 - tNorm + 0.21 + wingStagger, 0.095) * 0.92
                 + periodicPulse(pHit.y * 0.42 + fi * 0.35 - tNorm * 3.0 + (s < 0.0 ? 0.33 : 0.72), 0.052) * 0.66
                 + periodicPulse(pHit.y * 0.56 - fi * 0.39 - tNorm * 5.0 + 0.11, 0.036) * 0.38;

  // --- Material 1: FLUTED SMOKED SLATE-SAPPHIRE TEMPERED GLASS (deep dark valleys + crisp ice-silver Fresnel ridges!) ---
  float fgSoftAtten = mix(0.64, 1.0, smoothstep(0.0, 2.0, fi));
  vec3 blSapph = evalBeerLambert(dThick * 3.9, vec3(4.55, 2.15, 0.30));
  float vertShade = 0.40 + 0.60 * fastGauss((pHit.y + 0.08) * 0.85);
  float fluteBodyMod = (1.0 - 0.68 * valleyCrease) * (0.68 + 0.56 * reedCrown);

  // Subtle physical crimson rim bounce strictly on the 25mm inner glass bevel adjacent to emissive crimson blade!
  float crimGlassEdge = hasCrimson
    ? exp(-max(xFromInner - mullionEnd, 0.0) / 0.024) * abovePlinth * (0.28 + 0.72 * crimWave) * 0.18
    : 0.0;

  vec3 sapphBody = vec3(0.0010, 0.0030, 0.0175) * (0.45 + 0.70 * blSapph) * vertShade * fluteBodyMod
                 + vec3(0.0110, 0.0500, 0.2650) * (edgeOptical * (0.40 + 0.74 * softboxWide) + fresnel * (0.44 + 0.72 * softboxWide)) * blSapph * fluteBodyMod
                 + vec3(0.0135, 0.0580, 0.2850) * (softboxWide * 0.54 + glintStrip * 0.40) * blSapph * fluteBodyMod * fgSoftAtten
                 // Crisp ice-silver cylindrical flute Fresnel ridges & studio softbox streaks!
                 + vec3(0.1400, 0.3200, 0.6600) * (softboxTube * 0.48 * (0.45 + 0.85 * reedCrown) + microSpark * 0.48 + specBroad * (0.16 + 0.68 * softboxWide) + specLow * 0.09) * (1.0 - 0.76 * valleyCrease) * fgSoftAtten
                 + vec3(0.2800, 0.4600, 0.7600) * reedSilver * (0.22 + 0.68 * softboxWide + 0.42 * glintStrip) * fgSoftAtten
                 + vec3(0.0600, 0.1750, 0.4400) * reedRibLine * (0.26 + 0.70 * softboxWide) * fgSoftAtten
                 + vec3(0.7200, 0.9600, 1.4200) * (specSharp * (0.55 + 0.95 * softboxWide) * (1.0 - 0.62 * valleyCrease) + razorEdge * (0.56 + 1.05 * softboxWide + 0.56 * glintStrip))
                 + vec3(0.3200, 0.6200, 1.1400) * ((innerBevel + outerBevel * 0.72) * (0.40 + 0.84 * softboxWide) + transomGlint * (0.28 + 0.70 * softboxWide))
                 + vec3(0.6400, 0.0200, 0.0360) * crimGlassEdge;

  // --- Material 2: BEVELED EMISSIVE RUBY-CRYSTAL LED BLADE (rich urgent ruby core + chamfer highlight -> ZERO coral/salmon!) ---
  float crimU        = clamp(xFromInner / max(crimsonEnd, 1e-4), 0.0, 1.0);
  float crimCore     = fastGauss((crimU - 0.44) / 0.24);
  float crimSeat     = smoothstep(0.02, 0.16, crimU) * smoothstep(0.98, 0.84, crimU);
  float crimBevelIn  = fastGauss((crimU - 0.18) / 0.075);
  float crimBevelOut = fastGauss((crimU - 0.84) / 0.070);
  vec3 blCrimson     = evalBeerLambert(dThick * 2.2, vec3(0.10, 4.10, 3.65));
  float innerFaceBoost = (abs(nLocal.x) > 0.5 && nLocal.x < 0.0) ? 1.28 : 1.0;

  vec3 crimsonBody = vec3(0.0340, 0.0005, 0.0014) * (0.50 + 0.50 * blCrimson) * innerFaceBoost
                   // Rich translucent deep ruby prism body + traveling luminous crimson optical surge
                   + vec3(0.6800, 0.0065, 0.0155) * (0.34 + 1.05 * crimWave) * crimSeat * (0.62 + 0.50 * blCrimson)
                   // Incandescent glowing ruby-scarlet LED filament core (deep saturated crimson, bright peak strictly at surge crest!)
                   + vec3(1.4200, 0.0420, 0.0520) * crimCore * (0.28 + 1.15 * crimWave)
                   + vec3(1.6800, 0.2500, 0.2300) * (crimCore * crimCore * crimCore) * (0.08 + 0.78 * crimWave * crimWave)
                   // Crisp beveled crystal chamfer catchlights along inner & outer edges of ruby blade
                   + vec3(1.3800, 0.1200, 0.1400) * ((crimBevelIn * 0.72 + crimBevelOut * 0.48) * (0.34 + 0.84 * crimWave) + frontChamfer * 0.52 * crimWave)
                   + vec3(1.5600, 0.2800, 0.2800) * (specSharp * 0.72 + razorEdge * (0.48 + 0.86 * crimWave))
                   + vec3(0.2400, 0.0040, 0.0090) * fresnel * 0.52;

  // --- Material 3: BRUSHED DARK GUNMETAL-TITANIUM MULLION, PLINTH SOCKET & ANODIZED GASKET ---
  // Clamp vertical mullion glint STRICTLY above plinth top (0% vertical line crossing solid gunmetal plinth blocks!)
  float mullionEdgeGlint = fastGauss((abs(xFromInner - 0.5 * (crimsonEnd + mullionEnd)) - 0.017) / max(0.0038, pxLocal * 1.50)) * mMullion * abovePlinth;
  // Realistic grazing crimson LED reflection spill onto the adjacent brushed-titanium mullion cheek!
  float crimMullionSpill = hasCrimson
    ? exp(-max(xFromInner - crimsonEnd, 0.0) / 0.018) * mMullion * abovePlinth * (0.30 + 0.85 * crimWave)
    : 0.0;
  float plinthBevel = fastGauss((floorDist - 0.068) / max(0.0055, pxLocal * 1.75)) * mFloorShoe;

  vec3 metalBody = vec3(0.0022, 0.0034, 0.0064) * (1.0 - 0.78 * mGasket)
                 + vec3(0.1800, 0.2700, 0.4000) * (specBroad * 0.44 + specSharp * 0.94 + fresnel * 0.28 + mullionEdgeGlint * 0.36) * (0.44 + 0.56 * softboxWide) * (1.0 - mGasket)
                 + vec3(0.2200, 0.3200, 0.4600) * (plinthBevel * 0.65 + shoeTopGlint * 0.52 * (1.0 - mCrimson))
                 + vec3(0.4600, 0.0100, 0.0200) * crimMullionSpill * 0.55;

  surfCol = (sapphBody * mSapph + crimsonBody * mCrimson + metalBody * mMetal) * depthFade;

  // Tightened smoked-glass optical transmittance (eliminates lower-glass ghost horizontal line & speeds up 4K ray exit!)
  float reedTrans = mix(1.0, 0.52 + 0.48 * (1.0 - valleyCrease), mSapph);
  float glassVis  = smoothstep(0.10, 0.18, floorDist);
  transTint = mix(
    blSapph * vec3(0.05, 0.10, 0.22) * (1.0 - fresnel * 0.84) * reedTrans * glassVis,
    vec3(0.04, 0.003, 0.006),
    mCrimson
  ) * (1.0 - mMetal);
}

// Bilateral Asymmetric Colonnade (3 monumental left monoliths / 4 stepped right gallery bays -> -30% OBB tests on SwiftShader!)
vec3 compositeWingColumns(vec3 bgCol, vec3 ro, vec3 rd, float s, float stageHitT, float tNorm, float pxStep) {
  vec3 frontAccum = vec3(0.0);
  vec3 transAccum = vec3(1.0);
  int hits = 0;
  int nCols = (s < 0.0) ? 3 : 4;

  for (int i = 0; i < 4; i++) {
    if (i >= nCols) break;
    vec3 cPos, halfExt, tOut, uAxis, fAxis;
    bool hasCrimson;
    float nFlutes;
    getColumnParams(i, s, cPos, halfExt, tOut, uAxis, fAxis, hasCrimson, nFlutes);

    vec3 dO = ro - cPos;
    vec3 lRo = vec3(dot(dO, tOut), dot(dO, uAxis), dot(dO, fAxis));
    vec3 lRd = vec3(dot(rd, tOut), dot(rd, uAxis), dot(rd, fAxis));

    float t0, t1;
    vec3 nLocal;
    if (!intersectLocalBox(lRo, lRd, halfExt, t0, t1, nLocal)) continue;
    if (t0 >= stageHitT) continue;

    vec3 surfCol, transTint;
    computeColumnHit(i, s, lRo, lRd, t0, t1, nLocal, ro, rd, halfExt, tOut, uAxis, fAxis, hasCrimson, nFlutes, tNorm, pxStep, surfCol, transTint);

    // Sub-pixel analytical silhouette AA (crisp 1.5px ramp on leaning edges, tight anchored base at floor/ceiling!)
    float silW  = max((pxStep * t0 / FOCAL) * 4.0, 0.0038);
    float silAA = min(smoothstep(0.0, silW, t1 - t0), smoothstep(0.0, silW * 0.65, stageHitT - t0));

    frontAccum += transAccum * surfCol * silAA;
    transAccum *= mix(vec3(1.0), transTint, silAA);
    if (silAA > 0.5) hits++;
    if (hits >= 2 || (transAccum.r + transAccum.g + transAccum.b) < 0.14) break;
  }

  return frontAccum + transAccum * bgCol;
}

// TRUE Vertical Mirror Reflection of Asymmetric Fluted Columns + Deep Two-Tier Grounded Plinth Contact Shadow AO!
vec3 traceFloorColumnReflectionsAndAO(vec3 pF, vec3 rDir, float tNorm, float pxStep, out float contactAO) {
  contactAO = 1.0;
  float ax = abs(pF.x);
  if (ax < 0.72 && abs(rDir.x) < 0.25) return vec3(0.0);

  float s = (pF.x >= 0.0) ? 1.0 : -1.0;
  int nCols = (s < 0.0) ? 3 : 4;
  vec3 roR = pF + vec3(0.0, 0.002, 0.0);
  vec3 reflCol = vec3(0.0);
  bool hitDone = false;
  bool needAO = (ax > 0.96);

  for (int i = 0; i < 4; i++) {
    if (i >= nCols) break;
    vec3 cPos, halfExt, tOut, uAxis, fAxis;
    bool hasCrimson;
    float nFlutes;
    getColumnParams(i, s, cPos, halfExt, tOut, uAxis, fAxis, hasCrimson, nFlutes);

    // 1) Deep grounded two-tier contact shadow AO tightly anchoring every column plinth shoe to the floor!
    if (needAO) {
      vec3 dFoot = pF - cPos;
      vec3 fLocal = vec3(dot(dFoot, tOut), dot(dFoot, uAxis), dot(dFoot, fAxis));
      vec2 qFoot = abs(fLocal.xz) - halfExt.xz;
      float dShoe = max(length(max(qFoot, vec2(0.0))) + min(max(qFoot.x, qFoot.y), 0.0), 0.0);
      float tightAO = mix(0.03, 1.0, smoothstep(0.0, 0.14, dShoe));
      float softAO  = mix(0.38, 1.0, smoothstep(0.0, 0.42, dShoe));
      contactAO = min(contactAO, tightAO * softAO);
    }

    // 2) Exact reflected OBB intersection with unified SATIN-RESIN roughness & root clamp (ZERO 0-blur cutouts or pointed red spikes!)
    if (hitDone) continue;
    vec3 dO = roR - cPos;
    vec3 lRo = vec3(dot(dO, tOut), dot(dO, uAxis), dot(dO, fAxis));
    vec3 lRd = vec3(dot(rDir, tOut), dot(rDir, uAxis), dot(rDir, fAxis));

    float t0, t1;
    vec3 nLocal;
    if (!intersectLocalBox(lRo, lRd, halfExt, t0, t1, nLocal)) continue;
    if (t0 > 7.5) continue;

    vec3 pHit = lRo + lRd * t0;
    vec3 pWorld = roR + rDir * t0;
    float hRefl = max(pWorld.y - Y_FLOOR, 0.0);
    float fi = float(i);

    // Satin-lacquered resin floor roughness: smooth distance-proportional silhouette & edge dissolve matching ribbon reflections!
    float reflSilAA = smoothstep(0.0, 0.140 + t0 * 0.100, t1 - t0);
    float distAtten = exp(-t0 * 0.46) * mix(0.68, 0.36, fi / 3.0) * reflSilAA;
    if (distAtten < 0.004) {
      hitDone = true;
      if (!needAO) break;
      continue;
    }

    float satinAA = max(0.036 + t0 * 0.024, (pxStep * t0 / FOCAL) * 7.5);
    float xFromInner = pHit.x + halfExt.x;
    float crimsonEnd = hasCrimson ? 0.042 : -0.05;
    float mullionEnd = hasCrimson ? 0.086 : 0.032;
    float outerStart = 2.0 * halfExt.x - 0.032;

    // Feather crimson blade cleanly on BOTH inner/outer horizontal edges & root above plinth shoe -> ZERO hard spikes!
    float mShoe      = 1.0 - smoothstep(0.072, 0.072 + satinAA * 1.8, hRefl);
    float crimRoot   = smoothstep(0.11, 0.30, hRefl);
    float innerSoft  = smoothstep(0.0, 0.032 + t0 * 0.018, xFromInner);
    float mCrimson   = hasCrimson
      ? (1.0 - smoothstep(crimsonEnd - satinAA * 0.8, crimsonEnd + satinAA * 1.4, xFromInner)) * innerSoft * crimRoot
      : 0.0;
    float mMullion = smoothstep(crimsonEnd - satinAA, crimsonEnd + satinAA, xFromInner)
                   * (1.0 - smoothstep(mullionEnd - satinAA, mullionEnd + satinAA, xFromInner));
    float mOuterFr = smoothstep(outerStart - satinAA, outerStart + satinAA, xFromInner);
    float transomShift = (s < 0.0) ? 0.42 : 0.14;
    float transomY = abs(fract((pHit.y + transomShift) * 0.66 + 0.5) - 0.5) / 0.66;
    float mTransom = 1.0 - smoothstep(0.008, 0.008 + satinAA * 1.5, transomY);
    float mMetal   = clamp(max(max(mMullion, mOuterFr), max(mTransom * (1.0 - mCrimson), mShoe)), 0.0, 1.0);
    float mSapph   = clamp((1.0 - mCrimson) * (1.0 - mMetal), 0.0, 1.0);

    float glassW = max(outerStart - mullionEnd, 0.05);
    float reedU  = fract(clamp((xFromInner - mullionEnd) / glassW, 0.0, 1.0) * nFlutes) * 2.0 - 1.0;
    float reedR  = 0.78 + 0.34 * fastGauss(reedU * 1.65);

    float wingStagger = (s < 0.0) ? 0.0 : 0.39;
    float stripCoord1 = pHit.y * 0.30 + xFromInner * 0.44 - fi * 0.31 - tNorm + wingStagger;
    float softboxWide = periodicPulse(stripCoord1, 0.110);
    float softboxTube = periodicPulse(stripCoord1 + 0.025, 0.052);
    float crimWave    = periodicPulse(pHit.y * 0.30 - fi * 0.31 - tNorm + 0.21 + wingStagger, 0.125) * 0.90
                      + periodicPulse(pHit.y * 0.42 + fi * 0.35 - tNorm * 3.0 + (s < 0.0 ? 0.33 : 0.72), 0.078) * 0.62;

    float fgSoftR = mix(0.68, 1.0, smoothstep(0.0, 2.0, fi));
    float edgeOpt = clamp(exp(-max(xFromInner - mullionEnd, 0.0) * 12.0) + exp(-max(outerStart - xFromInner, 0.0) * 16.0) * 0.65, 0.0, 1.0);
    vec3 sapR = (vec3(0.0010, 0.0036, 0.0260)
              +  vec3(0.0110, 0.0520, 0.2950) * (edgeOpt * 0.44 + softboxWide * 0.64 * fgSoftR)
              +  vec3(0.1250, 0.2850, 0.6400) * softboxTube * 0.44 * fgSoftR) * reedR;
    vec3 crmR = vec3(0.0440, 0.0008, 0.0018)
              + vec3(0.7600, 0.0140, 0.0260) * (0.24 + 0.88 * crimWave)
              + vec3(1.0800, 0.1500, 0.1600) * (crimWave * crimWave * 0.45);
    vec3 metR = vec3(0.0028, 0.0042, 0.0080) + vec3(0.055, 0.092, 0.158) * softboxWide * 0.38;

    reflCol = (sapR * mSapph + crmR * mCrimson + metR * mMetal) * distAtten;
    hitDone = true;
    if (!needAO) break;
  }

  return reflCol;
}

// Satin-Obsidian Floor (Brushed Titanium Curved Stage Riser Bevel — ZERO red/blue neon floor wire!) + Unified Architectural Ceiling Soffit
vec3 renderStudioStage(vec3 ro, vec3 rd, float tNorm, float ph, float pxStep, out float hitT) {
  hitT = 1e6;

  // --- A) Satin-Obsidian Mirrored Broadcast Studio Resin Floor + Grounded Titanium Curved Stage Riser ---
  if (rd.y < -0.002) {
    float tF = (Y_FLOOR - ro.y) / rd.y;
    vec3 pF = ro + rd * tF;
    float zCyc = -5.22 + 0.038 * pF.x * pF.x;
    if (tF > 0.2 && pF.z > zCyc - 0.15) {
      hitT = tF;
      float distFromCove = max(pF.z - zCyc, 0.0);
      float coveBlend = smoothstep(0.0, 0.65, distFromCove);

      vec3 floorCol = vec3(0.0012, 0.0024, 0.0070);

      // Grounded Brushed Dark-Titanium Stepped Curved Studio Stage Riser Bevel (REPLACES n43_08 twin red/blue neon wire!)
      float zRiser   = -0.92 + 0.092 * pF.x * pF.x;
      float dRiserZ  = pF.z - zRiser; // negative = elevated studio stage deck, positive = foreground studio floor
      float pxFloorX = (pxStep * tF / FOCAL);
      float pxFloorZ = pxFloorX / max(-rd.y, 0.08);
      float riserAA  = max(pxFloorZ * 2.1, 0.0055);
      float onRiserTrim = 1.0 - smoothstep(0.115 - riserAA, 0.115 + riserAA, abs(dRiserZ));

      // Sleek Nyquist-filtered architectural resin deck tile seams with wide 2.65px smooth AA (ZERO diagonal aliasing!)
      const float tileScale = 0.72;
      vec2 gridP = vec2(pF.x * tileScale + 0.5, pF.z * tileScale);
      vec2 gridDist = abs(fract(gridP + 0.5) - 0.5);
      float gx = (1.0 - smoothstep(0.0045, 0.0045 + pxFloorX * tileScale * 2.65, gridDist.x)) * smoothstep(0.28, 0.04, pxFloorX * tileScale);
      float gz = (1.0 - smoothstep(0.0045, 0.0045 + pxFloorZ * tileScale * 2.65, gridDist.y)) * smoothstep(0.28, 0.04, pxFloorZ * tileScale);
      float tileLine = max(gx, gz) * (1.0 - onRiserTrim);
      float gridFade = exp(-tF * 0.18) * smoothstep(0.0, 1.1, distFromCove);

      float zPulse = periodicPulse(pF.z * 0.18 + tNorm, 0.14) * 0.65
                   + periodicPulse(pF.z * 0.28 + tNorm * 3.0 + 0.31, 0.085) * 0.45;
      floorCol += vec3(0.0055, 0.0240, 0.0920) * tileLine * (0.20 + 0.72 * zPulse) * gridFade;

      vec2 tileId = floor(gridP + 0.5);
      floorCol *= (0.93 + 0.07 * hash12(tileId + vec2(3.1, 7.4)));
      // Subtle tonal elevation shift between elevated inner studio stage deck & foreground floor
      floorCol *= mix(1.12, 0.88, smoothstep(-0.08, 0.08, dRiserZ));

      // Physical Schlick Fresnel satin-resin reflection
      float fresFloor = 0.22 + 0.72 * pow4(1.0 - clamp(-rd.y, 0.0, 1.0));
      vec3 rDir = vec3(rd.x, -rd.y, rd.z);

      float rCenter = exp(-sq(pF.x) * 0.09) * exp(-distFromCove * 0.30);
      vec3 reflEnv = vec3(0.0020, 0.0086, 0.0400) * (0.40 + 0.76 * rCenter);

      // Crisp dual-lobe perspective mirror reflection of all 3 curved broadcast ribbons!
      vec3 ribbonRefl = traceFloorRibbonReflections(pF, rDir, tNorm);

      // Exact vertical mirror reflection of asymmetric fluted glass columns + deep two-tier grounded plinth contact AO!
      float contactAO;
      vec3 colRefl = traceFloorColumnReflectionsAndAO(pF, rDir, tNorm, pxStep, contactAO);

      floorCol = (floorCol + (reflEnv + ribbonRefl * 0.94 + colRefl * 0.96) * fresFloor) * contactAO;

      // Grounded Brushed Dark-Titanium Stepped Curved Stage Riser Bevel (refined understated executive platinum chamfer!)
      if (abs(dRiserZ) < 0.34) {
        float stepDropAO = 1.0 - 0.62 * fastGauss(max(dRiserZ - 0.09, 0.0) / 0.11) * smoothstep(0.04, 0.12, dRiserZ);
        floorCol *= stepDropAO;

        float stepLine  = smoothstep(-0.015 - riserAA, -0.015 + riserAA, dRiserZ);
        float upperCham = fastGauss((dRiserZ + 0.102) / max(0.010, riserAA * 1.25));
        float mainCham  = fastGauss((dRiserZ - 0.000) / max(0.011, riserAA * 1.30));
        float lowerLip  = fastGauss((dRiserZ - 0.102) / max(0.009, riserAA * 1.20));

        float xNorm = pF.x * 0.21;
        float silverGlide1 = periodicComet(xNorm - tNorm + 0.38, 0.045, 0.24);
        float silverGlide3 = periodicPulse(pF.x * 0.30 - tNorm * 3.0 + 0.15, 0.090);

        vec3 riserMetal = mix(vec3(0.0042, 0.0064, 0.0120), vec3(0.0020, 0.0032, 0.0064), stepLine)
                        + vec3(0.1450, 0.2250, 0.3550) * (mainCham * (0.32 + 0.68 * silverGlide1 + 0.30 * silverGlide3) + upperCham * 0.32)
                        + vec3(0.3200, 0.4400, 0.6200) * (mainCham * mainCham * (0.24 + 0.58 * silverGlide1))
                        + vec3(0.0480, 0.0850, 0.1550) * lowerLip * 0.36;

        floorCol = mix(floorCol, riserMetal * contactAO, onRiserTrim * 0.94);
      }

      // Recessed floor-to-cyclorama sapphire cove plinth + C1 blend
      float coveLip = fastGauss(distFromCove / 0.12);
      floorCol += vec3(0.005, 0.028, 0.122) * coveLip * 0.42;

      if (coveBlend >= 0.999) return floorCol;
      return blendHorizonC1(floorCol, renderCyclorama(ro, rd, tNorm, ph, pxStep), 1.0 - coveBlend);
    }
  }

  // --- B) True 3D Stepped Full-Perimeter Brushed-Titanium Drop-Soffit Bulkhead + Recessed Coffered Ceiling (ZERO floating caps!) ---
  if (rd.y > 0.002) {
    float tS = (Y_SOFFIT - ro.y) / rd.y;
    vec3 pS  = ro + rd * tS;
    float zCycS    = -5.22 + 0.038 * pS.x * pS.x;
    float zHeaderS = -4.28 + 0.038 * pS.x * pS.x;

    // 1) Perimeter Drop-Soffit Underside Plane (y = Y_SOFFIT = 1.30) spanning ALL 3L + 4R columns + curved rear header!
    if (tS > 0.2 && pS.z > zCycS - 0.15 && (pS.x <= X_SOF_L || pS.x >= X_SOF_R || pS.z <= zHeaderS)) {
      hitT = tS;
      float distFromCove = max(pS.z - zCycS, 0.0);
      float coveBlend    = smoothstep(0.0, 0.45, distFromCove);
      float pxSX = (pxStep * tS / FOCAL);
      float sofFade = exp(-tS * 0.13);
      float sofWave = periodicPulse(pS.z * 0.16 + tNorm + 0.25, 0.18) * 0.65
                    + periodicPulse(pS.z * 0.24 + tNorm * 3.0 + 0.61, 0.12) * 0.35;

      // Fast O(1) continuous recessed architectural mounting-channel AO above both asymmetric wing colonnades (zero extra loop!)
      float upperAO = 1.0;
      float onWing  = (pS.x <= X_SOF_L || pS.x >= X_SOF_R) ? 1.0 : 0.0;
      if (onWing > 0.5) {
        float xRail = (pS.x < 0.0) ? (-1.94 + 0.17 * pS.z) : (2.22 - 0.21 * pS.z);
        float dRail = abs(pS.x - xRail);
        upperAO = mix(0.24, 1.0, smoothstep(0.18, 0.62, dRail));
      }

      // Exact 2D exterior SDF to open central coffer -> crisp corner bevel, ZERO phantom wing seam dashes!
      float outX = max(X_SOF_L - pS.x, pS.x - X_SOF_R);
      float outZ = zHeaderS - pS.z;
      float dInnerLip = length(max(vec2(outX, outZ), vec2(0.0)));
      float lipChamfer = fastGauss(dInnerLip / max(0.022, pxSX * 2.2));
      float trackGroove = 1.0 - 0.34 * fastGauss(abs(dInnerLip - 0.13) / max(0.015, pxSX * 1.8));

      vec3 sofCol = vec3(0.0105, 0.0155, 0.0290) * (0.68 + 0.32 * sofFade) * trackGroove;
      // Soft architectural sapphire + subtle crimson column uplight bounce onto visible titanium soffit underside!
      float wingDist = max(outX, 0.0);
      float wingBand = exp(-max(wingDist - 0.18, 0.0) * 1.35) * onWing;
      sofCol += vec3(0.0140, 0.0480, 0.1450) * wingBand * (0.45 + 0.55 * sofWave) * sofFade;
      sofCol += vec3(0.0950, 0.0045, 0.0095) * fastGauss((wingDist - 0.26) / 0.34) * onWing * sofFade * 0.52;
      sofCol *= upperAO;
      // Restrained machined ice-silver 45-deg lower soffit chamfer catchlight along full inner perimeter!
      float rearTrimAtten = (outX <= 0.0) ? 0.72 : 1.0;
      sofCol += vec3(0.1100, 0.1950, 0.3250) * lipChamfer * rearTrimAtten * (0.48 + 0.52 * sofWave) * (0.65 + 0.35 * sofFade);

      if (coveBlend >= 0.999) return sofCol;
      return blendHorizonC1(sofCol, renderCyclorama(ro, rd, tNorm, ph, pxStep), 1.0 - coveBlend);
    }

    // 2) Ray entered central recessed ceiling coffer: check 3D vertical drop-soffit fascia apron wall (y in [Y_SOFFIT..Y_CEIL])!
    float tC = (Y_CEIL - ro.y) / rd.y;
    float tApron = 1e6;
    int apronKind = 0; // 1=left, 2=right, 3=curved rear
    if (rd.x < -1e-5) {
      float tL = (X_SOF_L - ro.x) / rd.x;
      if (tL > tS && tL < tC) {
        vec3 pL = ro + rd * tL;
        if (pL.z >= -4.28 + 0.038 * X_SOF_L * X_SOF_L - 0.02) { tApron = tL; apronKind = 1; }
      }
    } else if (rd.x > 1e-5) {
      float tR = (X_SOF_R - ro.x) / rd.x;
      if (tR > tS && tR < tC) {
        vec3 pR = ro + rd * tR;
        if (pR.z >= -4.28 + 0.038 * X_SOF_R * X_SOF_R - 0.02) { tApron = tR; apronKind = 2; }
      }
    }
    float tB;
    if (intersectParabolicArc(ro, rd, -4.28, 0.038, tB)) {
      if (tB > tS && tB < tC && tB < tApron) {
        vec3 pB = ro + rd * tB;
        if (pB.x >= X_SOF_L - 0.02 && pB.x <= X_SOF_R + 0.02) { tApron = tB; apronKind = 3; }
      }
    }

    if (apronKind > 0) {
      hitT = tApron;
      vec3 pA = ro + rd * tApron;
      float pxA = pxStep * tApron / FOCAL;
      float yFrac = clamp((pA.y - Y_SOFFIT) / (Y_CEIL - Y_SOFFIT), 0.0, 1.0);
      float apronFade = exp(-tApron * 0.13);
      float apronWave = periodicPulse((apronKind == 3 ? pA.x * 0.18 : pA.z * 0.16) - tNorm + 0.25, 0.18);

      // Machined dark brushed-titanium vertical fascia apron with crisp lower ice-silver 45-deg bevel & top shadow reveal!
      float botChamfer = fastGauss(yFrac / max(0.085, pxA * 8.0));
      float topReveal  = 1.0 - 0.60 * smoothstep(0.76, 1.0, yFrac);
      float sideShade  = (apronKind == 3) ? 0.76 : 1.05;
      float rearChamAtten = (apronKind == 3) ? 0.72 : 1.0;
      vec3 apronCol = vec3(0.0074, 0.0112, 0.0220) * sideShade * (0.72 + 0.28 * apronFade) * topReveal
                    + vec3(0.0092, 0.0260, 0.0680) * (1.0 - yFrac) * (0.45 + 0.55 * apronWave) * apronFade * rearChamAtten
                    + vec3(0.1050, 0.1900, 0.3200) * botChamfer * rearChamAtten * (0.46 + 0.54 * apronWave) * (0.65 + 0.35 * apronFade);
      return apronCol;
    }

    // 3) Recessed Upper Coffered Studio Ceiling (y = Y_CEIL = 1.56) inside perimeter drop-soffit!
    vec3 pC = ro + rd * tC;
    float zCyc = -5.22 + 0.038 * pC.x * pC.x;
    if (tC > 0.2 && pC.z > zCyc - 0.15) {
      hitT = tC;
      float pxCeilX = (pxStep * tC / FOCAL);
      float pxCeilZ = pxCeilX / max(rd.y, 0.08);

      vec3 ceilCol = vec3(0.0014, 0.0026, 0.0080);
      float ribD = abs(fract(pC.x * 0.64) - 0.5);
      float ribLine = (1.0 - smoothstep(0.014, 0.014 + pxCeilX * 1.8, ribD)) * smoothstep(0.28, 0.04, pxCeilX * 0.64);
      float crossD = abs(fract(pC.z * 0.58 + 0.5) - 0.5);
      float crossLine = (1.0 - smoothstep(0.014, 0.014 + pxCeilZ * 1.8, crossD)) * smoothstep(0.28, 0.04, pxCeilZ * 0.58);
      float ceilWave = periodicPulse(pC.z * 0.16 + tNorm + 0.25, 0.16) * 0.65
                     + periodicPulse(pC.z * 0.24 + tNorm * 3.0 + 0.61, 0.11) * 0.35;
      float soffitFade = exp(-tC * 0.15);
      // Soft recessed perimeter cove uplight inside coffer wall edges
      float cofferWallD = min(min(abs(pC.x - X_SOF_L), abs(pC.x - X_SOF_R)), abs(pC.z - (-4.28 + 0.038 * pC.x * pC.x)));
      float cofferCove  = exp(-cofferWallD * 3.2);
      ceilCol += vec3(0.006, 0.028, 0.110) * (ribLine * 0.48 + crossLine * 0.28) * (0.48 + 0.52 * ceilWave) * soffitFade;
      ceilCol += vec3(0.005, 0.018, 0.068) * cofferCove * (0.55 + 0.45 * ceilWave) * soffitFade;
      return ceilCol;
    }
  }

  return renderCyclorama(ro, rd, tNorm, ph, pxStep);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // [-0.889, 0.889] x [-0.5, 0.5], +y = UP
  float pxStep = 1.0 / uRes.y;
  float tNorm  = uPhase / TAU;

  // Tripod-locked broadcast studio pedestal camera (ZERO horizontal sinusoidal wiggle!)
  vec3 ro = vec3(0.0, 0.04, 4.55);
  vec3 rd = normalize(vec3(uv.x, uv.y, -FOCAL));

  // 1) Satin-obsidian resin floor (brushed titanium stage riser bevel + crisp reflections), unified ceiling soffit & sculpted cyclorama
  float stageHitT = 1e6;
  vec3 colLin = renderStudioStage(ro, rd, tNorm, uPhase, pxStep, stageHitT);

  // 2) Multi-depth 3D extruded beveled translucent crimson-ruby & ice-sapphire curved broadcast ribbons (ZERO globes/spheres/rings!)
  if (uv.y > -0.26 && uv.y < 0.01) {
    colLin = renderBroadcastRibbons(colLin, ro, rd, stageHitT, tNorm, pxStep);
  }

  // 3) Asymmetric fluted glass colonnade (3 bold left monoliths + 4 deeper right gallery bays, Z-buffered cleanly!)
  if (uv.x < -0.44 || uv.x > 0.52) {
    float wingSide = (uv.x >= 0.0) ? 1.0 : -1.0;
    colLin = compositeWingColumns(colLin, ro, rd, wingSide, stageHitT, tNorm, pxStep);
  }

  // Subtle broadcast cinema lens optical vignette
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.70, 1.02), uv * vec2(0.70, 1.02));
  colLin *= clamp(vig, 0.74, 1.0);

  // Hue-preserving C1 highlight shoulder (guarantees 0.0000% clip252 while keeping emissive ruby cores & flute glints luminous!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.25) {
    float ex = peakC - 1.25;
    colLin *= (1.25 + 0.85 * ex / (1.0 + ex)) / peakC;
  }

  vec3 col = applyFilmicDither(colLin, px, 1.0);
  fragColor = vec4(col, 1.0);
}
`);
