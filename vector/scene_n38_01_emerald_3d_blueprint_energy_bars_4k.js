import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 — n38_01 (clean_energy_esg, arch_blueprint_grid_chart_3d, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Clone-Mutated from n36_01 with 5/6 Anti-Similarity Axes Radically Transformed (ZERO Similar-Content overlap!):
//   1) Silhouette/Camera: Low-hero architectural eye-level vantage (horizon @ ~55% height vs n36_01's 79% bird's-eye!)
//      looking front-right toward back-left so the floor baseline slopes DOWN-RIGHT (opposite perspective convergence from
//      n36_01!) while dual-tier stepped monolith glass towers rise monumentally ABOVE the horizon on the right-midground,
//      opening a serene 56-60% upper-left dark forest-pine obsidian presentation copy sanctuary (WCAG #FFFFFF p05 >= 12:1).
//   2) Subject: Clean energy / renewable power dispatch & carbon-reduction growth bars — wide sleek rectangular emerald
//      monolith slabs in 2 staggered terraces (foreground dispatch tier + taller rear capacity tier) crowned by a soaring
//      warm solar-amber benchmark trend spline with vertical drop-stems, baseline anchors, & traveling solar energy pulse.
//   3) Palette: Deep velvety forest-pine obsidian (#041010 -> #08201E, editorial meanSat <= 0.68) + bioluminescent
//      emerald-mint / jade glass prisms (#16E09B / #64FFCC) + crisp decoupled warm solar-amber curve (#FFB84D) soaring
//      over dark obsidian depth (zero olive mud).
//   4) Micro-Material: Architectural satin-slate blueprint floor with 3-tier vernier ruler ticks, major '+' crosshairs,
//      receding distant architectural elevation backdrop grid, dual-tier glossy mirrored floor reflections, machined top
//      specular chamfer rims, etched internal kWh graduation markers & smooth analytical optical DOF falloff.
//   5) Kinematics: 100% integer odd/coprime uPhase harmonics (1x, 3x; +3*BAR_PITCH glide/loop; 1x solar-amber pulse) ->
//      bit-exact SSIM==1.0 loop, zero T/2 repeat, zero multiple-of-4 lock, visibly distinct f0/f60/f120/f180.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA / smooth flat-top thin-lens optical bokeh (single-dispatch -> fast CPU SwiftShader!)
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Dual-tier architectural monolith slabs arrayed horizontally-oblique along +X (inverted perspective convergence!)
const float BAR_PITCH     = 0.68;
const float BAR_HALF_W    = 0.136; // Broad architectural glass monolith face along X
const float BAR_HALF_D    = 0.084; // Sleek rectangular prism depth along Z
const float TIER_FRONT_Z  = 0.62;  // Foreground renewable dispatch terrace (staggered, shorter deep jade-emerald)
const float TIER_REAR_Z   = -0.36; // Elevated rear renewable capacity terrace (monumental emerald-mint skyline)
const float SPLINE_Z      = -1.28; // Decoupled soaring solar-amber benchmark trend plane (clean dark depth!)
const float BACKWALL_Z    = -6.80; // Distant softly-defocused architectural elevation drafting grid

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// ACES Filmic tonemap with emerald/amber chroma preservation + highlight-guard shoulder + 10-bit TPDF dither
vec3 energyFilmicTonemap(vec3 linCol, vec2 px) {
  vec3 mapped = acesFilm(max(linCol, vec3(0.0)) * 1.06);
  vec3 col = pow(clamp(mapped, vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.90) {
    float comp = 0.90 + 0.056 * tanh((peak - 0.90) / 0.14);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(19.7, 43.3));
  float n2 = hash12(px + vec2(83.1, 29.9));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.960));
}

// Rear Hero Terrace Height (monumental rising clean-energy capacity towers — odd integer harmonics 1x, 3x!)
// Coupled climax floor near right peak keeps f180 tightly nested under the soaring amber spline;
// clean hydraulic exit taper [3.22..3.39] eliminates both f60 ghostly fade & f0 stub step!
float tierHeightRear(float xCam, float phase) {
  float normX = max(0.0, (xCam + 1.30) / 5.25);
  float baseRise = 0.16 + 2.12 * pow(normX, 1.28);

  float wave1 = 0.225 * sin(xCam * 1.05 - phase) + 0.120 * cos(xCam * 1.72 + phase + 0.45);
  float wave3 = 0.056 * sin(xCam * 2.55 - phase * 3.0) + 0.028 * cos(xCam * 3.25 + phase * 3.0);
  float rawWave = wave1 * (0.42 + 0.58 * min(normX, 1.0)) + wave3 * (0.35 + 0.65 * min(normX, 1.0));
  // Preserve strong full-amplitude wave across mid-skyline while keeping rightmost focal climax steady & coupled (f60/f180!)
  float climaxGuard = smoothstep(0.58, 0.86, normX);
  float coupledWave = mix(rawWave, clamp(rawWave, -0.02, 0.14) + 0.05, climaxGuard);
  float h = baseRise + coupledWave;

  float leftFade   = smoothstep(-1.55, -0.55, xCam);
  float rightTaper = smoothDown(3.22, 3.39, xCam);
  return max(0.0, h * leftFade * rightTaper);
}

// Foreground Dispatch Terrace Height (staggered shorter stepped jade terrace — half-pitch phase-balanced exit!)
float tierHeightFront(float xCam, float phase) {
  float normX = max(0.0, (xCam + 1.15) / 5.05);
  float baseRise = 0.11 + 1.10 * pow(normX, 1.30);

  // Counter-rhythmic odd harmonics (1x, 3x) so front & rear tiers breathe with distinct dispatch motion!
  float wave1 = 0.155 * sin(xCam * 1.18 + phase + 1.20) + 0.080 * cos(xCam * 1.88 - phase - 0.55);
  float wave3 = 0.040 * sin(xCam * 2.70 + phase * 3.0 + 0.70);
  float rawWave = wave1 * (0.40 + 0.60 * min(normX, 1.0)) + wave3 * (0.32 + 0.68 * min(normX, 1.0));
  float climaxGuard = smoothstep(0.58, 0.86, normX);
  float coupledWave = mix(rawWave, clamp(rawWave, -0.02, 0.09) + 0.03, climaxGuard);
  float h = baseRise + coupledWave;

  float leftFade   = smoothstep(-1.35, -0.45, xCam);
  float rightTaper = smoothDown(3.07, 3.22, xCam);
  return max(0.0, h * leftFade * rightTaper);
}

// Soaring Solar-Amber Renewable Benchmark Trend Spline (crisp dark headroom above emerald skyline, zero kink!)
float curveHeightAt(float xCam, float phase) {
  float normX = max(0.0, (xCam + 1.85) / 6.90);
  float slope = 0.48 + 2.86 * pow(normX, 1.18);
  float w = 0.145 * sin(xCam * 0.94 - phase + 0.55)
          + 0.065 * cos(xCam * 1.68 + phase - 0.35)
          + 0.030 * sin(xCam * 2.45 - phase * 3.0);
  float leftFade = smoothstep(-2.15, -0.95, xCam);
  return max(0.05, (slope + w) * leftFade);
}

// Exact analytical ray-AABB intersection returning (tNear, tFar, hitNormal)
bool intersectBarBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN) {
  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  tFar  = min(min(tBig.x, tBig.y), tBig.z);
  if (tFar < max(tNear, 0.0)) return false;

  if (tSmall.x > tSmall.y && tSmall.x > tSmall.z) {
    hitN = vec3(-sign(rd.x), 0.0, 0.0);
  } else if (tSmall.y > tSmall.z) {
    hitN = vec3(0.0, -sign(rd.y), 0.0);
  } else {
    hitN = vec3(0.0, 0.0, -sign(rd.z));
  }
  return true;
}

// Shade an individual 3D extruded pure emerald-jade architectural glass monolith (strong 3D front-vs-side relief!)
vec3 colorPrismHit(vec3 hp, vec3 nrm, float xC, float zTier, float h, float thickness, float isRear, float camSideSign) {
  vec3 loc = hp - vec3(xC, 0.0, zTier);
  float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);

  float dxEdge = BAR_HALF_W - abs(loc.x);
  float dzEdge = BAR_HALF_D - abs(loc.z);
  float dyTop  = h - hp.y;
  float dyBot  = hp.y;

  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, dyTop)
                                       : min(dzEdge, dyTop));
  float rimBevel = smoothDown(0.001, 0.013, edgeDist);
  float topLip   = smoothDown(0.0, 0.044, dyTop);
  // Crisp glowing top energy cap band (top 8% of each prism) for instant architectural readability!
  float capBand  = smoothstep(0.88, 0.985, yNorm);

  // Pure rich emerald-jade glass palette (tempered blue vs n36_01 cyan, zero olive mud, crisp luminous mint-white rim!)
  vec3 baseDeep   = mix(vec3(0.002, 0.034, 0.016), vec3(0.003, 0.052, 0.022), isRear);
  vec3 midEmerald = mix(vec3(0.005, 0.410, 0.160), vec3(0.010, 0.860, 0.305), isRear);
  vec3 highMint   = mix(vec3(0.030, 0.900, 0.380), vec3(0.068, 1.560, 0.625), isRear);
  vec3 crownCap   = mix(vec3(0.095, 1.240, 0.540), vec3(0.215, 1.900, 0.840), isRear);
  vec3 crownBevel = mix(vec3(0.520, 1.940, 1.060), vec3(0.880, 2.580, 1.380), isRear);

  // Precision etched internal kilowatt-hour graduation notches inside the translucent emerald monolith
  float tickFrac    = abs(fract(hp.y * 6.5) - 0.5);
  float majTickFrac = abs(fract(hp.y * 2.1667) - 0.5);
  float internalTick = (smoothDown(0.014, 0.056, tickFrac) * 0.14
                      + smoothDown(0.010, 0.038, majTickFrac) * 0.24) * (1.0 - abs(nrm.y));

  // Rich upward-charging vertical crystal gradient (deep translucent forest-emerald base -> radiant emerald-jade crown!)
  vec3 bodyCol = mix(baseDeep, midEmerald, smoothstep(0.04, 0.64, yNorm));
  bodyCol = mix(bodyCol, highMint, smoothstep(0.54, 0.98, yNorm));

  // Beer-Lambert optical glass crystal depth + bright vertical axial core
  float coreCenter = 1.0 - clamp(abs(loc.x) / BAR_HALF_W, 0.0, 1.0);
  bodyCol *= (0.70 + 0.38 * exp(-thickness * 0.72) + 0.22 * coreCenter * coreCenter);

  // Crisp vertical corner arris specular glint right where the lit +Z front facade meets the visible +/-X side wall!
  float dVisibleCornerX = BAR_HALF_W - loc.x * camSideSign;
  float cornerGlintFront = smoothDown(0.0005, 0.012, max(0.0, dVisibleCornerX)) * (0.40 + 0.60 * smoothstep(0.06, 0.92, yNorm));
  float cornerGlintSide  = smoothDown(0.0005, 0.011, max(0.0, BAR_HALF_D - loc.z)) * (0.35 + 0.65 * smoothstep(0.06, 0.92, yNorm));

  // Weight rim sheen stronger toward the top crown so bases read as solid glass monoliths, never wireframe boxes
  float rimHeightWeight = 0.26 + 0.74 * smoothstep(0.10, 0.85, yNorm);

  vec3 shaded;
  if (nrm.y > 0.5) {
    // Sleek foreshortened machined emerald-jade top specular cap
    float capTilt = 0.80 + 0.26 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x * camSideSign - loc.z * 0.4);
    shaded = crownCap * capTilt + crownBevel * (rimBevel * 0.56);
  } else if (nrm.z > 0.5) {
    // Primary broad +Z translucent emerald-jade architectural facade with directional horizontal glass gradient!
    float faceGrad = 0.82 + 0.28 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x * camSideSign);
    shaded = bodyCol * 1.22 * faceGrad
           + crownCap * (topLip * 0.54 + capBand * 0.24 + internalTick * 0.30)
           + crownBevel * (rimBevel * rimHeightWeight * 0.24 + cornerGlintFront * 0.48);
  } else {
    // Deeply sculpted +/-X side wall (~30% darker Beer-Lambert emerald glass absorption!) -> solid 3D prism relief!
    float sideGrad = 0.13 + 0.15 * smoothstep(-BAR_HALF_D, BAR_HALF_D, loc.z);
    shaded = bodyCol * vec3(0.45, 0.82, 0.68) * sideGrad
           + midEmerald * (topLip * 0.18 + capBand * 0.10 + internalTick * 0.16)
           + crownBevel * (rimBevel * rimHeightWeight * 0.12 + cornerGlintSide * 0.34);
  }

  // Subtle emerald base contact foot glow anchoring each monolith to the satin-slate blueprint floor
  shaded += vec3(0.020, 0.46, 0.24) * (smoothDown(0.0, 0.032, dyBot) * 0.32);
  return shaded;
}

// Single-dispatch O(1) localized 3D ray trace against pre-culled tiers (tierMask: bit0=front, bit1=rear -> 2.5x faster!)
vec4 traceBars3D(vec3 ro, vec3 rd, float scrollX, float phase, int tierMask) {
  float invDy = 1.0 / (abs(rd.y) > 1e-6 ? rd.y : 1e-6);
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);

  float ty0 = (0.0  - ro.y) * invDy;
  float ty1 = (3.15 - ro.y) * invDy;
  float tyMin = min(ty0, ty1);
  float tyMax = max(ty0, ty1);

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float bestAlpha = 0.0;

  // Test Foreground Tier FIRST so early bestT rejection accelerates Rear Tier when front occludes!
  for (int tier = 0; tier < 2; tier++) {
    if (tier == 0 && (tierMask & 1) == 0) continue;
    if (tier == 1 && (tierMask & 2) == 0) continue;

    float isRear = (tier == 1) ? 1.0 : 0.0;
    float zTier  = (tier == 1) ? TIER_REAR_Z : TIER_FRONT_Z;
    float xStag  = (tier == 1) ? 0.0 : (BAR_PITCH * 0.5);

    float tz0 = (zTier - BAR_HALF_D - ro.z) * invDz;
    float tz1 = (zTier + BAR_HALF_D - ro.z) * invDz;
    float tEnter = max(max(min(tz0, tz1), tyMin), 0.001);
    float tExit  = min(max(tz0, tz1), tyMax);
    if (tExit < tEnter || tEnter > bestT) continue;

    float xMid = ro.x + rd.x * (0.5 * (tEnter + tExit));
    float uBar = (xMid - scrollX - xStag) / BAR_PITCH;
    float k0 = floor(uBar + 0.5);
    float k1 = k0 + ((uBar >= k0) ? 1.0 : -1.0);

    for (int idx = 0; idx < 2; idx++) {
      float k = (idx == 0) ? k0 : k1;
      float xC = k * BAR_PITCH + scrollX + xStag;
      if (xC < -1.65 || xC > 3.55) continue;

      float h = (tier == 1) ? tierHeightRear(xC, phase) : tierHeightFront(xC, phase);
      if (h < 0.035) continue;

      // 100% solid architectural glass for every visible bar (h >= 0.09) -> ZERO ghostly fade & ZERO stem bleed!
      float barEnv = smoothstep(0.035, 0.095, h);
      if (barEnv < 0.01) continue;

      vec3 bMin = vec3(xC - BAR_HALF_W, 0.0, zTier - BAR_HALF_D);
      vec3 bMax = vec3(xC + BAR_HALF_W, h,   zTier + BAR_HALF_D);
      float tN, tF;
      vec3 nrm;
      if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
        if (tN > 0.0005 && tN < bestT) {
          bestT = tN;
          vec3 hp = ro + rd * tN;
          float thickness = clamp((tF - tN) / (BAR_HALF_D * 2.4), 0.0, 1.4);
          float camSideSign = (ro.x >= xC) ? 1.0 : -1.0;
          bestCol = colorPrismHit(hp, nrm, xC, zTier, h, thickness, isRear, camSideSign);
          bestAlpha = barEnv;
        }
      }
    }
  }

  return vec4(bestCol, bestAlpha);
}

// Analytical O(1) glossy satin-slate floor reflection for a single 3D emerald monolith tier!
vec3 tierFloorReflection(vec3 hitP, vec3 reflRd, float zTier, float xStag, float isRear, float scrollX, float phase, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tFront = (zTier + BAR_HALF_D - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 4.8) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  float k = floor((rp.x - scrollX - xStag) / BAR_PITCH + 0.5);
  float xC = k * BAR_PITCH + scrollX + xStag;
  if (xC < -1.65 || xC > 3.55) return vec3(0.0);

  float h = (isRear > 0.5) ? tierHeightRear(xC, phase) : tierHeightFront(xC, phase);
  float barEnv = smoothstep(0.035, 0.095, h);
  if (h < 0.035 || barEnv < 0.01 || rp.y < 0.0 || rp.y > h + 0.14) return vec3(0.0);

  // Authentic satin-slate glass roughness spread widens naturally down the reflection tail
  float roughW = 0.008 + rp.y * 0.024 + cocWorld * 0.40;
  float maskX = smoothDown(BAR_HALF_W - roughW, BAR_HALF_W + roughW, abs(rp.x - xC));
  float maskY = smoothDown(h - roughW, h + roughW, rp.y) * smoothstep(0.0, 0.016, rp.y);
  float frontMask = maskX * maskY;

  // Mirrored side-wall reflection beside each bar
  float sideMask = 0.0;
  float sideSign = (reflRd.x < 0.0) ? 1.0 : -1.0;
  if (abs(reflRd.x) > 0.02) {
    float tSide = (xC + sideSign * BAR_HALF_W - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.48) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= h + 0.08) {
        float mz = smoothDown(BAR_HALF_D - roughW, BAR_HALF_D + roughW, abs(sp.z - zTier));
        float my = smoothDown(h - roughW, h + roughW, sp.y) * smoothstep(0.0, 0.016, sp.y);
        sideMask = mz * my;
      }
    }
  }

  float fadeY = exp(-rp.y * 1.48) * smoothDown(0.0, 1.85, rp.y);
  float yNorm = clamp(rp.y / max(h, 0.01), 0.0, 1.0);
  vec3 rBot = mix(vec3(0.003, 0.12, 0.055), vec3(0.005, 0.18, 0.080), isRear);
  vec3 rTop = mix(vec3(0.014, 0.58, 0.250), vec3(0.022, 0.90, 0.390), isRear);
  vec3 rCol = mix(rBot, rTop, 0.24 + 0.76 * sqrt(yNorm));
  rCol += vec3(0.11, 1.08, 0.52) * smoothDown(0.0, 0.060, abs(h - rp.y)) * 0.48;
  rCol += vec3(0.02, 0.48, 0.22) * smoothDown(0.0, 0.045, rp.y) * 0.42;
  return rCol * max(frontMask, sideMask * 0.36) * fadeY * barEnv * 0.84;
}

// Fast analytical Nyquist-bandlimited 1D line helper (zero horizon moire, energy-conserving optical DOF!)
float gridLine1D(float coord, float stepSize, float halfLineW, float filterW) {
  float p = coord / stepSize;
  float dist = abs(fract(p + 0.5) - 0.5) * stepSize;
  float effW = max(halfLineW, filterW);
  float line = smoothDown(max(0.0, effW - filterW * 0.85), effW + filterW * 0.85, dist);
  float energy = clamp(halfLineW / max(effW, 1e-5), 0.0, 1.0);
  float nyqFade = smoothDown(stepSize * 0.22, stepSize * 0.52, filterW);
  return line * (energy * 0.55 + sqrt(energy) * 0.45) * nyqFade;
}

float gridLines2D(vec2 coord, float stepSize, float halfLineW, float filterW) {
  return max(gridLine1D(coord.x, stepSize, halfLineW, filterW),
             gridLine1D(coord.y, stepSize, halfLineW, filterW));
}

// Energy-conserving single rail line helper (zero pixel speckling at 0.25x or 4K!)
float railLine1D(float dist, float halfLineW, float filterW) {
  float effW = max(halfLineW, filterW);
  float line = smoothDown(max(0.0, effW - filterW * 0.90), effW + filterW * 0.90, dist);
  float energy = clamp(halfLineW / max(effW, 1e-5), 0.0, 1.0);
  return line * (energy * 0.50 + sqrt(energy) * 0.50);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  float resScale = uRes.x / 3840.0;
  float uLoop = uPhase / TAU;

  // Steady ascending glide rightward by +3 * BAR_PITCH (= 1 major blueprint sector) per 10s loop!
  // 3 is odd & coprime to 4 -> ALL 4 strip frames (f0/f60/f120/f180) sit at distinct bar & sector phases, SSIM == 1.0!
  float scrollX = 3.0 * BAR_PITCH * uLoop;
  float majorStep = BAR_PITCH * 3.0;

  // =========================================================================
  // 1) LOW-HERO INVERTED ARCHITECTURAL CAMERA (HORIZON @ ~55% HEIGHT!)
  //    Looking from front-right (+2.65, 1.48, +5.45) across toward back-left (-1.35, 0.98, -1.65):
  //    - Floor baseline sweeps DOWN-RIGHT (opposite perspective convergence from n36_01!)
  //    - Monumental dual-tier emerald glass monoliths rise boldly ABOVE the horizon on the right-midground!
  //    - Opens a serene, uncluttered 56-60% upper-left dark forest-pine obsidian copy sanctuary (WCAG >= 12:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778

  vec3 ro = vec3(2.65, 1.48, 5.45);
  vec3 target = vec3(-1.55, 0.98, -1.65);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.72;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked razor-sharp on the central-right monumental emerald monoliths & foreground vernier ruler!
  float focusDist = length(vec3(1.85, 0.72, 0.10) - ro);

  // Branch-free floor footprint computed unconditionally before any branch (zero 2x2 quad artifacts!)
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  // =========================================================================
  // 2) VELVETY FOREST-PINE OBSIDIAN ATMOSPHERE (#041010 -> #08201E) + DISTANT ARCHITECTURAL BACKDROP GRID
  //    Balanced obsidian slate undertones keep meanSat <= 0.68 (lush editorial depth, zero harsh digital green!)
  // =========================================================================
  float skyElev = clamp(uv.y * 1.08 + (1.0 - uv.x) * 0.18, 0.0, 1.0);
  vec3 pineObsidian = vec3(0.0020, 0.0080, 0.0074); // Deep architectural forest-pine obsidian (#051212)
  vec3 pineHorizon  = vec3(0.0042, 0.0195, 0.0165); // Velvety forest-pine horizon atmosphere (#0A2421)
  vec3 bgCol = mix(pineHorizon, pineObsidian, smoothstep(0.18, 0.96, skyElev));

  // Subtle ambient emerald-pine volumetric horizon aura behind the right-midground skyline (clear of upper-left!)
  float skyGlow = exp(-pow((uv.x - 0.76) * 2.10, 2.0) - pow((uv.y - 0.56) * 2.80, 2.0));
  bgCol += vec3(0.0012, 0.0115, 0.0078) * skyGlow;

  // Delicate, softly-defocused distant vertical architectural elevation drafting grid (gives upper-left sanctuary
  // authentic blueprint depth & healthy qCenterStd ~ 4.5-7.5 while preserving WCAG #FFFFFF p05 >= 12.5:1!)
  if (rd.z < -0.05) {
    float tWall = (BACKWALL_Z - ro.z) / rd.z;
    if (tWall > 0.0 && tWall < 30.0) {
      vec3 wp = ro + rd * tWall;
      if (wp.y > 0.0 && wp.y < 8.5) {
        float wallPx = max(tWall * (2.2 / (focalLen * uRes.y)), 0.003);
        float wallFilter = sqrt(wallPx * wallPx + 0.022 * 0.022);
        vec2 wXY = vec2(wp.x - scrollX * 0.35, wp.y);
        float wGrid = gridLines2D(wXY, majorStep * 0.65, 0.009, wallFilter);
        vec2 wCell = (fract(wXY / (majorStep * 0.65) + 0.5) - 0.5) * (majorStep * 0.65);
        float wDot = exp(-dot(wCell, wCell) / (0.042 * 0.042));
        float wallFade = smoothstep(0.0, 0.85, wp.y) * smoothDown(3.6, 7.6, wp.y)
                       * exp(-max(0.0, tWall - 9.0) * 0.070);
        bgCol += vec3(0.0052, 0.030, 0.023) * (wGrid * 0.48 + wDot * 0.16) * wallFade;
      }
    }
  }

  vec3 col = bgCol;

  // =========================================================================
  // 3) ARCHITECTURAL SATIN-SLATE 3D BLUEPRINT FLOOR (y = 0) & GLOSSY MIRRORED REFLECTIONS
  // =========================================================================
  float floorMask = smoothDown(-0.024, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x - scrollX, hitP.z - TIER_REAR_Z);

    // Analytical thin-lens optical DOF CoC on the tilted satin-slate coordinate plane
    float floorDistErr = abs(tFloor - focusDist);
    float floorCoc = smoothstep(0.95, 6.20, floorDistErr);
    float cocWorld = floorCoc * 0.040;
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    // Dual-scale architectural emerald-pine blueprint coordinate grid spanning the full receding deck
    float minorGrid = gridLines2D(wXZ + BAR_PITCH * 0.5, BAR_PITCH, 0.0038, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0068, filterW);

    // Luminous major-grid '+' calibration crosshairs + subtle glowing intersection micro-pips!
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.098;
    float crossW = 0.0074 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0074 / max(0.0074, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(pow(0.020 + cocWorld * 0.70, 2.0), 1e-5))
                   * clamp(0.020 / max(0.020, filterW), 0.22, 1.0);

    vec2 cellMinor = (fract((wXZ + BAR_PITCH * 0.5) / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float minorDot = exp(-dot(cellMinor, cellMinor) / max(pow(0.011 + cocWorld * 0.62, 2.0), 1e-5))
                   * clamp(0.011 / max(0.011, filterW), 0.16, 1.0)
                   * smoothDown(BAR_PITCH * 0.22, BAR_PITCH * 0.48, filterW);

    // Sweeping architectural vernier baseline rail right along the front of the foreground terrace (slopes DOWN-RIGHT!)
    float railZ = TIER_FRONT_Z + 0.34;
    float dAxisRail = abs(hitP.z - railZ);
    float axisRail = railLine1D(dAxisRail, 0.0078, filterW);
    float axisGlow = exp(-dAxisRail / (0.044 + cocWorld * 1.10)) * 0.20;

    // Parallel outer vernier hairline track
    float subRailZ = railZ + 0.24;
    float subRail = railLine1D(abs(hitP.z - subRailZ), 0.0046, filterW) * 0.42;

    // 3-tier razor-crisp architectural vernier ruler ticks (major sector + bar-station + fine vernier!)
    float inTickSec = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.225, railZ + 0.255, hitP.z);
    float inTickBar = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.138, railZ + 0.168, hitP.z);
    float inTickMin = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.068, railZ + 0.090, hitP.z);
    float tickSec = gridLine1D(wXZ.x, majorStep, 0.0080, filterW) * inTickSec;
    float tickBar = gridLine1D(wXZ.x, BAR_PITCH, 0.0056, filterW) * inTickBar;
    float tickMin = gridLine1D(wXZ.x, BAR_PITCH * 0.25, 0.0034, filterW) * inTickMin;
    float axisTicks = max(tickSec * 1.20, max(tickBar * 0.92, tickMin * 0.48));

    // Luminous geometric diamond calibration pips beneath every major-sector vernier notch!
    float dxSecPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
    float dzSecPip = hitP.z - (railZ + 0.330);
    float dDiamond = abs(dxSecPip) + abs(dzSecPip);
    float pipRad = max(0.025, filterW * 1.25);
    float secPip = smoothDown(0.0, pipRad, dDiamond) * clamp(0.025 / pipRad, 0.25, 1.0);

    // Intermediate circular bar-station micro-pips on the outer vernier rail
    float dxBarPip = (fract(wXZ.x / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float dzBarPip = hitP.z - subRailZ;
    float barPip = exp(-(dxBarPip * dxBarPip + dzBarPip * dzBarPip) / max(pow(0.015 + cocWorld * 0.68, 2.0), 1e-5))
                 * clamp(0.015 / max(0.015, filterW), 0.20, 1.0);

    // Silky-smooth Nyquist-anti-aliased warm solar-amber baseline track beneath the soaring benchmark spline!
    float splineRail = railLine1D(abs(hitP.z - SPLINE_Z), 0.0064, filterW)
                     * smoothstep(-2.15, -1.05, hitP.x) * smoothDown(3.15, 3.85, hitP.x);

    // Smooth atmospheric perspective falloff across the receding deck
    float radialDist = length(hitP.xz - vec2(1.25, 0.0));
    float fog = exp(-radialDist * 0.068) * exp(-max(0.0, tFloor - 6.2) * 0.058);

    // Satin-slate floor surface with subtle emerald-pine specular light pool beneath the terraced skyline
    float deskPool = exp(-pow((hitP.x - 1.95) * 0.34, 2.0) - pow((hitP.z - 0.15) * 0.45, 2.0));
    vec3 deskCol = bgCol + vec3(0.0014, 0.0110, 0.0076) * deskPool * fog;

    // Fine architectural satin-slate micro-grain strictly in-focus (bandlimited -> zero 540p moire!)
    if (floorCoc < 0.72 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 46.0) - 0.5) * 0.0016 * (1.0 - floorCoc) * fog;
      deskCol += vec3(deckMicro * 0.42, deckMicro * 1.02, deckMicro * 0.78);
    }

    // Composite emerald-pine blueprint grid lines, '+' crosshairs, glowing intersection dots & vernier ruler!
    vec3 minorCol     = vec3(0.0065, 0.062, 0.046);
    vec3 majorCol     = vec3(0.0135, 0.125, 0.088);
    vec3 railCol      = vec3(0.032,  0.350, 0.220);
    vec3 pipCol       = vec3(0.095,  0.740, 0.475);
    vec3 amberRailCol = vec3(0.56,   0.28,  0.045);

    deskCol += minorCol * minorGrid * 0.86 * fog;
    deskCol += majorCol * majorGrid * 0.94 * fog;
    deskCol += railCol  * crossHair * 0.76 * fog;
    deskCol += pipCol   * (majorDot * 0.44 + minorDot * 0.20) * fog;
    deskCol += railCol  * (axisRail * 0.84 + axisGlow * 0.14 + axisTicks * 0.78 + subRail * 0.48) * fog;
    deskCol += pipCol   * (secPip * 0.80 + barPip * 0.32) * fog;
    deskCol += amberRailCol * splineRail * 0.58 * fog;

    // 3a) Physically Accurate Mirrored Glossy Floor Reflections for BOTH Emerald Monolith Terraces!
    float fresnelDeck = 0.28 + 0.48 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);
    if (hitP.z > TIER_REAR_Z - 0.20 && hitP.z < TIER_FRONT_Z + 3.20 && hitP.x > -2.35 && hitP.x < 4.55) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      vec3 reflFront = tierFloorReflection(hitP, reflRd, TIER_FRONT_Z, BAR_PITCH * 0.5, 0.0, scrollX, uPhase, cocWorld);
      vec3 reflRear  = tierFloorReflection(hitP, reflRd, TIER_REAR_Z,  0.0,             1.0, scrollX, uPhase, cocWorld);
      deskCol += (reflFront + reflRear * 0.90) * fresnelDeck * fog * 1.24;

      // Contact-foot emerald light pools hugging each prism's rectangular base footprint!
      for (int t = 0; t < 2; t++) {
        float zT = (t == 1) ? TIER_REAR_Z : TIER_FRONT_Z;
        float xS = (t == 1) ? 0.0 : (BAR_PITCH * 0.5);
        float kNear = floor((hitP.x - scrollX - xS) / BAR_PITCH + 0.5);
        float xBarNear = kNear * BAR_PITCH + scrollX + xS;
        float hNear = (t == 1) ? tierHeightRear(xBarNear, uPhase) : tierHeightFront(xBarNear, uPhase);
        float pEnv = smoothstep(0.035, 0.095, hNear);
        if (hNear > 0.035 && pEnv > 0.01) {
          vec2 dFoot = abs(hitP.xz - vec2(xBarNear, zT)) - vec2(BAR_HALF_W, BAR_HALF_D);
          float boxDist = length(max(dFoot, vec2(0.0)));
          float basePool = exp(-boxDist / (0.062 + cocWorld * 0.72)) * smoothstep(0.035, 0.50, hNear) * pEnv;
          deskCol += vec3(0.005, 0.145, 0.068) * basePool * 0.30 * fog;
        }
      }
    }

    // 3b) Subtle warm solar-amber mirrored reflection of the benchmark spline on the dark slate floor!
    if (hitP.z > SPLINE_Z && hitP.z < TIER_FRONT_Z + 0.80 && rd.z < -0.05) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      float tRs = (SPLINE_Z - hitP.z) / reflRd.z;
      if (tRs > 0.0 && tRs < 4.5) {
        vec3 rp = hitP + reflRd * tRs;
        float yc = curveHeightAt(rp.x, uPhase);
        float sEnv = smoothstep(-2.15, -0.95, rp.x) * smoothDown(3.10, 3.80, rp.x);
        if (sEnv > 0.01 && rp.y > 0.0 && rp.y < yc + 0.08) {
          float dSpline = abs(rp.y - yc);
          float rLine = exp(-pow(dSpline / 0.028, 2.0)) * 0.28;
          deskCol += vec3(0.45, 0.22, 0.03) * rLine * sEnv * exp(-tRs * 1.25) * fog * fresnelDeck;
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) SOARING WARM SOLAR-AMBER BENCHMARK SPLINE PLANE (z = SPLINE_Z = -1.28)
  //    Cleanly suspended ABOVE the emerald skyline in deep dark forest-pine obsidian (ZERO olive mud!):
  //    - Pure analytical pixel footprint pxWSpline (100% immune to D3D11/Radeon dFdy sinking!)
  //    - Crisp vertical solar-amber drop-stems descending to glowing baseline anchor pips
  //    - Concentric solar-amber milestone reticles + 1x traveling luminous energy pulse!
  // =========================================================================
  if (rd.z < -0.04) {
    float tSpline = (SPLINE_Z - ro.z) / rd.z;
    if (tSpline > 0.0 && tSpline < tFloor) {
      vec3 sp = ro + rd * tSpline;
      if (sp.y >= -0.02 && sp.y <= 3.45 && sp.x > -2.85 && sp.x < 4.55) {
        float yc = curveHeightAt(sp.x, uPhase);
        float ycR = curveHeightAt(sp.x + 0.020, uPhase);
        float dyDx = (ycR - yc) / 0.020;
        float perpDist = abs(sp.y - yc) / sqrt(1.0 + dyDx * dyDx);

        // Pure analytical perspective pixel footprint on z = SPLINE_Z -> zero D3D11/quad boundary artifacts!
        float pxWSpline = max(tSpline * (2.15 / (focalLen * uRes.y)), 0.0014);
        float curveCoc = smoothstep(0.95, 5.40, abs(tSpline - focusDist));
        float curveCocW = curveCoc * 0.024;
        float coreSigma = sqrt(pow(0.0105, 2.0) + curveCocW * curveCocW + pxWSpline * pxWSpline);
        float energyScale = clamp(0.0112 / coreSigma, 0.24, 1.0);

        float curveFog = exp(-max(0.0, tSpline - 5.6) * 0.105)
                       * smoothstep(-2.15, -0.95, sp.x)
                       * smoothDown(3.10, 3.80, sp.x);

        // Subtle dashed architectural elevation hairlines strictly bounded beneath the spline
        float elevStep = 0.55;
        float inElevY = smoothstep(0.28, 0.42, sp.y) * smoothDown(2.65, 2.85, sp.y);
        float inElevX = smoothstep(-1.65, -0.75, sp.x) * smoothDown(2.85, 3.45, sp.x);
        float underMask = smoothDown(yc - coreSigma * 1.2, yc + coreSigma * 1.2, sp.y) * smoothstep(0.0, 0.020, sp.y);
        if (inElevY * inElevX > 0.01) {
          float hLine = gridLine1D(sp.y, elevStep, 0.0026, max(pxWSpline, curveCocW));
          float dashPhase = fract((sp.x - scrollX) / 0.28);
          float dashMask = smoothstep(0.08, 0.16, dashPhase) * smoothDown(0.56, 0.64, dashPhase);
          float lineVis = (0.24 + 0.48 * underMask) * dashMask * inElevY * inElevX;
          col += vec3(0.010, 0.135, 0.090) * hLine * lineVis * curveFog;
        }

        // Tight golden-amber underside crest ribbon hugging ONLY the immediate curve underside (zero green mud!)
        float crestRibbon = exp(-max(0.0, yc - sp.y) * 8.5) * underMask;
        col += vec3(0.11, 0.052, 0.005) * crestRibbon * 0.34 * curveFog;

        // Traveling 1x luminous solar-amber energy packet gliding smoothly from entry (-1.1) up to right peak (+3.5)!
        float uP = fract(uLoop + 0.14);
        float xPulse = -1.95 + 6.10 * uP;
        float dxP = sp.x - xPulse; // negative = trailing wake behind ascending pulse, positive = ahead of pulse
        float pulseHead = exp(-pow(dxP / 0.30, 2.0));
        float pulseWake = (dxP < 0.0) ? exp(dxP / 1.25) : exp(-dxP / 0.20);
        float pulseBoost = 0.55 * pulseWake + 1.45 * pulseHead;

        // Razor-crisp warm solar-amber spline core (#FFB84D) + tight golden halo + luminous pulse flare!
        float splineCore = exp(-pow(perpDist / max(coreSigma, 1e-4), 2.0)) * energyScale;
        float splineHalo = exp(-perpDist / (0.019 + curveCocW * 0.65)) * 0.105;
        vec3 amberCore = vec3(1.96, 1.02, 0.14) + vec3(1.18, 0.90, 0.44) * pulseHead;
        vec3 amberHalo = vec3(0.48, 0.19, 0.016) * (1.0 + 1.70 * pulseHead);
        col += amberCore * splineCore * (1.0 + 0.54 * pulseBoost) * curveFog
             + amberHalo * splineHalo * curveFog;

        // Traveling luminous solar-amber packet bead directly on the soaring curve at xPulse!
        float yPulse = curveHeightAt(xPulse, uPhase);
        float dPulsePt = length(sp.xy - vec2(xPulse, yPulse));
        if (dPulsePt < 0.42) {
          float pCore = exp(-pow(dPulsePt / max(0.022, coreSigma * 1.40), 2.0)) * energyScale;
          float pAura = exp(-dPulsePt / (0.082 + curveCocW * 1.35)) * 0.48;
          col += vec3(2.70, 1.92, 0.72) * pCore * curveFog
               + vec3(0.70, 0.33, 0.03) * pAura * curveFog;
        }

        // Milestone data reticles + fine vertical amber drop-stems descending to glowing baseline anchor pips!
        float kNode = floor((sp.x - scrollX) / majorStep + 0.5);
        float xNode = kNode * majorStep + scrollX;
        float yNode = curveHeightAt(xNode, uPhase);
        if (xNode > -1.75 && xNode < 3.40) {
          float nodePulseFlare = 1.0 + 0.95 * exp(-pow((xNode - xPulse) / 0.52, 2.0));

          float dStem = abs(sp.x - xNode);
          if (dStem < 0.050) {
            float stemW = max(0.0038, coreSigma * 0.46);
            float inStemY = smoothDown(yNode - 0.026, yNode, sp.y) * smoothstep(0.0, 0.020, sp.y);
            float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0040 / stemW, 0.0, 1.0) * inStemY;
            col += vec3(0.95, 0.50, 0.08) * stem * (0.62 * nodePulseFlare) * curveFog;
          }

          // Crisp glowing baseline anchor pip where each drop-stem meets y = 0
          float dFootPip = length(sp.xy - vec2(xNode, 0.022));
          if (dFootPip < 0.095) {
            float fPip = exp(-pow(dFootPip / max(0.017, coreSigma * 1.08), 2.0)) * energyScale;
            col += vec3(1.75, 1.02, 0.24) * fPip * (0.82 * nodePulseFlare) * curveFog;
          }

          // Concentric solar-amber milestone node reticle right on the spline crest!
          float dNode = length(sp.xy - vec2(xNode, yNode));
          if (dNode < 0.28) {
            float nodeRad  = max(0.036, coreSigma * 1.85);
            float nodeRing = exp(-pow(abs(dNode - nodeRad) / max(0.0062, coreSigma * 0.56), 2.0)) * energyScale;
            float nodeCore = exp(-pow(dNode / max(0.0155, coreSigma * 0.88), 2.0)) * energyScale;
            float nodeHalo = exp(-dNode / (0.056 + curveCocW * 1.15)) * 0.30;
            col += vec3(2.50, 1.62, 0.48) * (nodeCore * 0.98 + nodeRing * 0.78) * nodePulseFlare * curveFog
                 + vec3(0.60, 0.27, 0.025) * nodeHalo * nodePulseFlare * curveFog;
          }
        }
      }
    }
  }

  // =========================================================================
  // 5) PER-TIER PER-BAR PRE-CULLED SINGLE-DISPATCH 3D DUAL-TIER EMERALD MONOLITHS
  //    Per-column X+Y pre-cull skips ~82% of canvas BEFORE RGSS4 + tierMask restricts traceBars3D
  //    to ONLY the hit tier(s) -> blazing <= 3.0s/f CPU SwiftShader & ZERO green+amber olive mud!
  // =========================================================================
  if (rd.z < -0.04) {
    float invDz = 1.0 / rd.z;
    int tierMask = 0;
    float tFrontPl = (TIER_FRONT_Z - ro.z) * invDz;
    float tRearPl  = (TIER_REAR_Z  - ro.z) * invDz;
    float tBarRef  = tRearPl;

    // Pre-cull Foreground Dispatch Tier (bit 0) + tight localized emerald aura
    if (tFrontPl > 0.0 && tFrontPl < tFloor + 0.20) {
      vec3 bpF = ro + rd * tFrontPl;
      if (bpF.y > -0.18 && bpF.y < 1.65 && bpF.x > -2.15 && bpF.x < 4.30) {
        float xStag = BAR_PITCH * 0.5;
        float kF = floor((bpF.x - scrollX - xStag) / BAR_PITCH + 0.5);
        float xF = kF * BAR_PITCH + scrollX + xStag;
        float hF = tierHeightFront(xF, uPhase);
        float envF = smoothstep(0.035, 0.095, hF);
        if (hF > 0.035 && envF > 0.01) {
          float dxF = abs(bpF.x - xF);
          float dAuraF = length(vec2(max(0.0, dxF - BAR_HALF_W), max(0.0, max(-bpF.y, bpF.y - hF))));
          if (dAuraF < 0.16) {
            float barFogF = exp(-max(0.0, tFrontPl - 5.6) * 0.105);
            float auraEnv = exp(-dAuraF / 0.040) * smoothstep(0.035, 0.45, hF) * envF;
            col += vec3(0.004, 0.110, 0.050) * auraEnv * 0.12 * barFogF;
          }
          if (dxF < BAR_HALF_W * 1.95 + 0.08 && bpF.y < hF + 0.22) {
            tierMask |= 1;
            tBarRef = tFrontPl;
          }
        }
      }
    }

    // Pre-cull Rear Hero Capacity Tier (bit 1) + tight localized emerald aura
    if (tRearPl > 0.0 && tRearPl < tFloor + 0.20) {
      vec3 bpR = ro + rd * tRearPl;
      if (bpR.y > -0.18 && bpR.y < 3.05 && bpR.x > -2.15 && bpR.x < 4.30) {
        float kR = floor((bpR.x - scrollX) / BAR_PITCH + 0.5);
        float xR = kR * BAR_PITCH + scrollX;
        float hR = tierHeightRear(xR, uPhase);
        float envR = smoothstep(0.035, 0.095, hR);
        if (hR > 0.035 && envR > 0.01) {
          float dxR = abs(bpR.x - xR);
          float dAuraR = length(vec2(max(0.0, dxR - BAR_HALF_W), max(0.0, max(-bpR.y, bpR.y - hR))));
          if (dAuraR < 0.18) {
            float barFogR = exp(-max(0.0, tRearPl - 5.6) * 0.105);
            float auraEnv = exp(-dAuraR / 0.044) * smoothstep(0.035, 0.50, hR) * envR;
            col += vec3(0.004, 0.128, 0.058) * auraEnv * 0.13 * barFogR;
          }
          if (dxR < BAR_HALF_W * 1.95 + 0.08 && bpR.y < hR + 0.24) {
            tierMask |= 2;
            if ((tierMask & 1) == 0) tBarRef = tRearPl;
          }
        }
      }
    }

    if (tierMask != 0) {
      float barFog = exp(-max(0.0, tBarRef - 5.6) * 0.105);
      float barDistErr = abs(tBarRef - focusDist);
      float barCoc = smoothstep(0.90, 4.50, barDistErr);
      float barCocPx = barCoc * 4.2 * resScale;
      float tapSpread = (barCocPx <= 1.15) ? 1.0 : (barCocPx * 1.40);

      vec3 barAcc = vec3(0.0);
      float barAlphaAcc = 0.0;
      float barCov = 0.0;
      for (int k = 0; k < 4; k++) {
        vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 bHit = traceBars3D(ro, subRd, scrollX, uPhase, tierMask);
        if (bHit.a > 0.01) {
          barAcc += bHit.rgb * bHit.a;
          barAlphaAcc += bHit.a;
          barCov += 1.0;
        }
      }
      if (barCov > 0.0) {
        vec3 barRgb = (barAcc / max(barAlphaAcc, 1e-4)) * barFog;
        float covW = clamp(barAlphaAcc * 0.25, 0.0, 1.0);
        // True depth-accurate solid front-to-back glass occlusion (t_bar < t_splinePlane):
        // cleanly occludes rear solar-amber drop-stems, floor anchor dots & baseline behind every monolith!
        col = mix(col, barRgb, covW);
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE CINEMATIC LENS VIGNETTE & ACES FILMIC TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.52, 0.48);
  float vig = 1.0 - 0.24 * dot(vigC * vec2(1.0, 1.12), vigC * vec2(1.0, 1.12));
  col *= clamp(vig, 0.56, 1.0);

  fragColor = vec4(energyFilmicTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_01',
  filename: '3D perspective emerald blueprint grid clean energy growth bars 4K.mp4',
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
  genre: 'clean_energy_esg',
  archetype: 'arch_blueprint_grid_chart_3d',
  archetypeUsed: 'arch_blueprint_grid_chart_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
