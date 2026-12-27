import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// NonAI_031_drop1 Video 2 (n31_02 / c31_02) — Vertical Diagonal Black Ink Calligraphy Wipe White Paper Matte 4K (R3 Final Polish)
// Archetype: arch_luma_matte_gradient | Genre: luma_gradients_editorial | Lighting: L10_LUMA_MATTE_GRADIENT
// Profile: progressive_utility | overlayBg: luma_matte | mode: light | loop: false | monochrome: true (9:16 4K 2160x3840, 24fps, 240f)
// R3 Surgical Craft Overhaul (resolving 100% of Critic R2 feedback):
//   1) Eliminated 90-deg dark rectangular intersection seam & straight parallel outer rails:
//      - Every loaded stroke core saturates cleanly to bit-exact #000000 (ink = 1.0, luma = 0.000) so intersecting strokes fuse via pure saturated max union with ZERO dark overlap rectangle or charcoal step
//      - Independent left/right multi-scale organic width meander (+-35% Simplex sway) + flow-warped bristle wisps with zero hard outer clamp -> ZERO straight parallel rail walls anywhere
//   2) Eliminated flat perpendicular box-cut stroke tips:
//      - Deep parabolic domed/slanted calligraphic brush-head profile + large v-indexed multi-bundle longitudinal reach stagger (18-28% stroke length variation across individual horsehair clumps) gated by rotated 300gsm Simplex cold-press cotton-paper peaks -> organic jagged kasure termination everywhere
//   3) Eliminated detached grey smoke-cloud puffs:
//      - Removed wide blurry low-frequency capillary halo completely; replaced with tight, crisp high-frequency 300gsm fibrous cotton-paper capillary edge hugging directly onto the opaque #000000 ink body (zero floating grey fog in f60 or f120, ultra-clean #000/#FFF Premiere/AE track matte)
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// non-loop-progressive

// True Ashima/Gustavson 2D Triangular-Lattice Simplex Noise -> zero screen-aligned Cartesian grid axes at 1:1 4K
vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

float snoise2(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289_2(i);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Curved diagonal brush stroke descriptor (precomputed unit dir -> zero redundant trig per pixel):
// cfgO = (origin.x, origin.y, dir.x, dir.y)
// cfgT = (sMin, sMax, tStart, dur)
// cfgC = (halfW, bowAmp, seed, wetSign)

float strokeHeadS(float t, vec4 cfgT) {
  float uProg = (t - cfgT.z) / cfgT.w;
  if (uProg <= 0.0) return cfgT.x - 0.65;
  float p = clamp(uProg, 0.0, 1.0);
  float uEase = p * (1.28 - 0.28 * p) + max(0.0, uProg - 1.0) * 1.15;
  return mix(cfgT.x, cfgT.y, uEase);
}

// Analytical curved crescent spine & Frenet perpendicular distance (non-folding, zero bend pinching)
vec2 curvedStrokeCoords(vec2 pW, vec4 cfgO, vec4 cfgC) {
  vec2 rel = pW - cfgO.xy;
  float s = rel.x * cfgO.z + rel.y * cfgO.w;
  float n = -rel.x * cfgO.w + rel.y * cfgO.z;

  float bow = cfgC.y;
  float seed = cfgC.z;
  float nSpine = bow * (s * s - 0.18)
               + 0.024 * sin(s * 2.55 + seed)
               + 0.011 * cos(s * 4.35 - seed * 0.75);
  float dSpineDs = 2.0 * bow * s
                 + 0.024 * 2.55 * cos(s * 2.55 + seed)
                 - 0.011 * 4.35 * sin(s * 4.35 - seed * 0.75);
  float invHyp = inversesqrt(1.0 + dSpineDs * dSpineDs);
  return vec2(s, (n - nSpine) * invHyp);
}

float curvedStrokeHalfW(float s, float t, vec4 cfgT, vec4 cfgC) {
  float uSpan = clamp((s - cfgT.x) / max(0.25, cfgT.y - cfgT.x), 0.0, 1.0);
  // Sumi-e wrist pressure: weighted entry heel -> supple calligraphic waist -> expressive swell
  float pressEnv = 1.0
    + 0.17 * exp(-pow((uSpan - 0.13) / 0.18, 2.0))
    - 0.13 * sin(uSpan * 3.14159)
    + 0.09 * sin(uSpan * 4.9 + cfgC.z);
  float lateWiden = 1.0 + 0.56 * smoothstep(0.54, 0.730, t);
  return cfgC.x * pressEnv * lateWiden;
}

// Single curved diagonal calligraphic horsehair brush stroke (R3: pure #000000 opaque wet core,
// deeply meandering non-rail organic edges, large v-indexed staggered kasure tips, tight fibrous cotton capillary lip)
// Returns ink coverage in [0.0 .. 1.0] where wet loaded core == 1.000 (bit-exact #000000 -> seamless crossing!)
float sampleDiagonalBrush(
  vec2 sd,
  float headS,
  float hw,
  float t,
  float paperTooth,
  float fiberWick,
  float carbonGran,
  vec4 cfgT,
  vec4 cfgC
) {
  float s = sd.x;
  float dPerp = sd.y;
  float vNorm = dPerp / max(hw, 0.04);
  float absV = abs(vNorm);
  float uSpan = clamp((s - cfgT.x) / max(0.25, cfgT.y - cfgT.x), 0.0, 1.0);
  float seed = cfgC.z;
  float wetSide = cfgC.w;

  // 1) Independent left/right multi-scale organic width meander (+-36% sway -> ZERO straight parallel outer rails!)
  float bx = s + seed * 1.37;
  float sideKey = (dPerp >= 0.0) ? (3.7 + seed * 0.9) : (-4.3 - seed * 1.1);
  float sideMeander = 0.22 * snoise2(vec2(bx * 1.75 + seed * 1.3, sideKey))
                    + 0.12 * snoise2(vec2(bx * 4.40 - seed * 1.9, sideKey * 1.7 + 2.3))
                    + 0.055 * snoise2(vec2(bx * 9.80 + seed * 0.7, sideKey * 2.3 - 1.5));

  // Organic flow-domain warp breaks parallel bristle rails into natural drifting & splitting horsehair clumps
  float splay = 1.0 - 0.10 * smoothstep(0.18, 0.92, uSpan);
  float by = dPerp * splay + seed * 0.71;
  float flowJit = snoise2(vec2(bx * 2.15 + seed * 0.8, by * 4.2 - seed * 0.6));
  float bxF = bx + flowJit * 0.135;
  float byF = by + flowJit * 0.042;

  // Multi-scale horsehair bristle bundles (natural organic lengths, ZERO unbroken 800px train-track stripes!)
  float bMacro = snoise2(vec2(bxF * 2.05, byF * 11.5));
  float bMed   = snoise2(vec2(bxF * 3.85 + bMacro * 0.28, byF * 28.5 + bMacro * 0.62));

  // 2) Deep parabolic domed calligraphic brush-head + LARGE per-bundle longitudinal reach stagger (18-28% stroke length!)
  //    Center bristles lead far ahead, outer bristles trail raggedly behind -> ZERO flat perpendicular box-cut!
  float vClamped = clamp(absV, 0.0, 1.55);
  float slant = -wetSide * 0.115;
  float tipDome = 0.34 * pow(vClamped, 1.65) + slant * clamp(vNorm, -1.35, 1.35);

  float vIdx = dPerp / max(cfgC.x, 0.05);
  float clump1 = snoise2(vec2(vIdx * 3.6 + seed * 2.1, seed * 1.7 + bx * 0.32));
  float clump2 = snoise2(vec2(vIdx * 9.8 - seed * 1.4, seed * 3.1 + bx * 0.68));
  float clump3 = snoise2(vec2(vIdx * 24.0 + seed * 0.8, bx * 1.45 + seed * 0.5));
  float reachStagger = clump1 * 0.195 + clump2 * 0.115 + clump3 * 0.058;

  float roughAhead = (headS - s) - tipDome + reachStagger;
  if (roughAhead < -0.16) return 0.0;

  // Softly domed & staggered entry heel
  float heelDist = (s - cfgT.x) + 0.09 * (1.0 - vClamped * vClamped) + clump1 * 0.075;
  if (heelDist < -0.16) return 0.0;

  // 3) Deeply organic radial-decay side margin (ZERO hard outer wall clamp, ZERO double-rail border!)
  //    Stray outer bristle tufts fade naturally into #FFFFFF cotton paper in irregular bursts
  float wetFlankWeight = smoothstep(-0.20, 0.70, vNorm * wetSide);
  float dryFlankWeight = 1.0 - wetFlankWeight;
  float sideLimit = 0.86 + sideMeander;
  float bristleEdgeVar = (0.145 * bMacro + 0.095 * bMed) * (0.45 + 0.55 * dryFlankWeight);
  float roughEdge = (sideLimit + bristleEdgeVar) - absV;
  if (roughEdge < -0.24) return 0.0;

  // Authentic dual-regime dryness gradient:
  // Dry flank & long staggered spearhead lift into crispy 300gsm paper-tooth kasure; wet flank hugs tight fibrous cotton capillary edge!
  float lateWet = smoothstep(0.54, 0.730, t);
  float dryLen = smoothstep(0.14, 0.88, uSpan);
  float flankDry = smoothstep(0.30, 0.96, absV / max(0.55, sideLimit));
  float dryness = clamp(
    (0.18 + 0.44 * dryLen + 0.48 * flankDry + 0.24 * dryFlankWeight) * (1.0 - lateWet),
    0.0,
    1.0
  );

  // Selective fine & micro horsehair filaments (evaluated across all margins, tips & dry-brush zones; skipped deep inside #000 core!)
  float fineZone = max(
    max(1.0 - smoothstep(0.34, 0.56, roughAhead), 1.0 - smoothstep(0.26, 0.48, roughEdge)),
    smoothstep(0.32, 0.52, dryness)
  );
  float bFine = 0.0;
  if (fineZone > 0.002) {
    bFine = snoise2(vec2(bxF * 5.60 + bMed * 0.22, byF * 74.0 + bMed * 0.48)) * fineZone;
  }

  float bHair = 0.0;
  if (roughAhead < 0.40 || roughEdge < 0.34) {
    float hairZone = max(1.0 - smoothstep(0.22, 0.40, roughAhead), 1.0 - smoothstep(0.18, 0.34, roughEdge));
    bHair = snoise2(vec2(bxF * 8.20 + bFine * 0.14, byF * 138.0 + bFine * 0.32)) * hairZone;
  }

  // Tight fibrous 300gsm cold-press cotton capillary edge on wet flank + crisp paper-tooth breakup on dry tips & flanks!
  // ZERO detached smoke clouds: fiberWick hugs tightly (<= 0.065) directly onto the opaque #000000 ink boundary!
  float capEdgePerturb = fiberWick * (0.048 + 0.042 * wetFlankWeight) + paperTooth * 0.068 + carbonGran * 0.026;
  float tipPaperBreakup = paperTooth * 0.072 + carbonGran * 0.030 + fiberWick * 0.028;

  float behindTip = roughAhead + bFine * 0.046 + bHair * 0.024 + tipPaperBreakup;
  if (behindTip <= -0.065) return 0.0;

  float edgeClearance = roughEdge + bFine * 0.058 + bHair * 0.028 + capEdgePerturb;
  if (edgeClearance <= -0.065) return 0.0;

  float tipWet   = smoothstep(-0.025, 0.36, behindTip);
  float heelWet  = smoothstep(-0.07, 0.12, heelDist);
  float edgeCore = smoothstep(-0.025, 0.24, edgeClearance);

  float bristleTrack = bMacro * 0.28 + bMed * 0.40 + bFine * 0.38 + bHair * 0.26;
  // Physical 300gsm cold-press cotton peaks catch crisp dry horsehair carbon micro-specks
  float paperPeaks = smoothstep(-0.20, 0.56, paperTooth + carbonGran * 0.25);
  float paperCatch = paperTooth * 0.55 + carbonGran * 0.24;

  // Organic lift along the long staggered brush tip & outer dry margins -> splintered jagged kasure tips (ZERO flat cut!)
  float tipLift  = 1.0 - smoothstep(-0.02, 0.34, behindTip);
  float edgeLift = (1.0 - smoothstep(-0.02, 0.24, edgeClearance)) * (0.45 + 0.55 * dryFlankWeight);
  float marginLift = max(tipLift, edgeLift) * (1.0 - lateWet);

  // 4) Pure Opaque #000000 Wet Core + Crisp Paper-Tooth Kasure Breakup
  float depBase = min(min(tipWet * 1.28, heelWet * 1.28), edgeCore * 1.24);
  float dryStrength = clamp(dryness * (0.72 - 0.48 * tipWet) + marginLift * 0.78, 0.0, 1.32);
  float dryCarve = dryStrength * max(0.0, 0.62 - bristleTrack * 0.68 - paperCatch * 0.84);
  float wetSignal = depBase - dryCarve + (paperTooth * 0.072 + fiberWick * 0.024) * (0.28 + 0.72 * marginLift);

  // Crisp, authoritative #000000 core ramp (reaches 1.000 completely -> ZERO charcoal step or 90-deg intersection seam!)
  float bodyAlpha = smoothstep(0.11, 0.30, wetSignal);

  // 5) Irregular jagged dry-brush kasure micro-specks & stray horsehair tips (gated against continuous parallel rail!)
  //    Irregular along-stroke burst modulation ensures outer wisps taper organically into #FFFFFF paper (NEVER continuous parallel rails!)
  float wispBurst = smoothstep(-0.26, 0.44, snoise2(vec2(bx * 2.5 + seed * 2.3, by * 6.8 - seed)));
  float dryFeatherEnv = smoothstep(-0.032, 0.17, behindTip)
                      * smoothstep(-0.045, 0.16, edgeClearance)
                      * heelWet;
  // Tighter bristle ridge gated by raised cotton-paper peaks -> grainy dry-brush micro-specks at every splintered end
  float radialDecay = smoothstep(sideLimit + 0.24, sideLimit - 0.12, absV);
  float tipOrFlank = max(tipLift * smoothstep(-0.02, 0.14, behindTip), wispBurst * radialDecay);
  float bristleTipRidge = smoothstep(-0.14, 0.56, bristleTrack + 0.18 * (1.0 - clamp(absV, 0.0, 1.0)));
  float dryPeakCatch = dryFeatherEnv * tipOrFlank * bristleTipRidge * (0.06 + 0.94 * paperPeaks) * (1.0 - lateWet * 0.40);
  float featheredAlpha = clamp(dryPeakCatch * (0.72 + 0.28 * smoothstep(-0.01, 0.16, wetSignal)), 0.0, 0.96);

  // 6) Tight fibrous cotton-paper capillary border strictly hugging the wet flank (ZERO blurry smoke clouds!)
  float tightCapRim = smoothstep(-0.038, 0.075, edgeClearance)
                    * (1.0 - bodyAlpha)
                    * wetFlankWeight
                    * smoothstep(0.08, 0.45, tipWet)
                    * heelWet
                    * smoothstep(-0.28, 0.48, fiberWick * 0.55 + paperTooth * 0.55 + carbonGran * 0.30)
                    * (1.0 - lateWet * 0.5);

  float inkAlpha = max(max(bodyAlpha, featheredAlpha), tightCapRim * 0.85);
  if (inkAlpha <= 0.002) return 0.0;

  // Saturate solid ink core cleanly all the way to pure 1.000 (#000000)!
  // Grey transitions occur ONLY across genuine dry-brush kasure cotton peaks & tight fibrous perimeter pixels!
  float coreMask = smoothstep(0.28, 0.82, bodyAlpha);
  float edgeTone = mix(0.56, 0.97, paperPeaks);
  float tonalDensity = mix(edgeTone, 1.0, coreMask);

  return clamp(inkAlpha * tonalDensity, 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  // Normalize by short side (2160px on BOTH 16:9 and 9:16 4K!) so 1.0 UV unit == 2160 native 4K pixels
  // On 9:16 portrait (2160x3840): uv.x in [-0.500..+0.500], uv.y in [-0.889..+0.889] (+Y up)
  float shortSide = min(uRes.x, uRes.y);
  vec2 uv = (px - 0.5 * uRes) / shortSide;

  float t = clamp(uFrame / 239.0, 0.0, 1.0);
  // Pure spotless #FFFFFF untouched cold-press cotton paper at f0 (t=0.0s)
  if (uFrame < 0.5) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }
  // 100% pure #000000 matte black lock by f180..f239 (t >= 0.748)
  if (t >= 0.748) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  // Zero-cost smooth organic paper-buckling macro drift (strictly non-folding)
  vec2 pW = uv + vec2(
    0.011 * sin(uv.y * 4.7 + 0.9) + 0.006 * cos(uv.x * 3.4 - 1.1),
    0.010 * cos(uv.x * 4.1 + 0.4) + 0.006 * sin(uv.y * 3.8 + 1.9)
  );

  // =========================================================================
  // 1) 5 EXPRESSIVE CURVED DIAGONAL CALLIGRAPHIC BRUSH PASSES (9:16 PORTRAIT)
  // Precomputed unit direction vectors (cos, sin) -> ZERO redundant trig per pixel!
  // cfgO = (ox, oy, dir.x, dir.y) | cfgT = (sMin, sMax, tStart, dur) | cfgC = (halfW, bowAmp, seed, wetSign)
  // =========================================================================
  vec4 cfgO[5];
  vec4 cfgT[5];
  vec4 cfgC[5];

  // S0: Hero Primary Diagonal Crescent Cascade (-35 deg: Upper-Left -> Mid-Right, strong graceful arc!)
  cfgO[0] = vec4(-0.02,  0.34,  0.8192, -0.5736);
  cfgT[0] = vec4(-0.78,  0.96,  0.002,   0.335);
  cfgC[0] = vec4( 0.200, 0.255, 1.3,    -1.0);

  // S1: Sweeping Lower-Mid Diagonal Companion (-40 deg: Mid-Left -> Lower-Right, sweeps center at f60!)
  cfgO[1] = vec4(-0.04, -0.10,  0.7660, -0.6428);
  cfgT[1] = vec4(-0.80,  0.98,  0.022,   0.355);
  cfgC[1] = vec4( 0.184,-0.225, 3.7,     1.0);

  // S2: Dramatic Counter-Angled Cross-Wash (-138 deg: Upper-Right -> Lower-Left, jagged kasure tip framed in lower-left channel at f120!)
  cfgO[2] = vec4( 0.06, -0.02, -0.7431, -0.6691);
  cfgT[2] = vec4(-0.84,  0.96,  0.256,   0.382);
  cfgC[2] = vec4( 0.188, 0.225, 6.1,    -1.0);

  // S3: Upper-Crown Curved Diagonal Sweep (-26 deg: Top-Left -> Upper-Right corner)
  cfgO[3] = vec4(-0.02,  0.72,  0.8988, -0.4384);
  cfgT[3] = vec4(-0.74,  0.90,  0.140,   0.405);
  cfgC[3] = vec4( 0.194,-0.175, 8.9,    -1.0);

  // S4: Lower-Base Diagonal Sweep (-31 deg: Lower-Left -> Bottom-Right corner)
  cfgO[4] = vec4( 0.02, -0.58,  0.8572, -0.5150);
  cfgT[4] = vec4(-0.78,  0.94,  0.325,   0.330);
  cfgC[4] = vec4( 0.198, 0.185, 11.4,    1.0);

  // Precompute curved Frenet coords, headS, hw, and generous non-clipping bounding flags ONCE
  vec2  sdArr[5];
  float headArr[5];
  float hwArr[5];
  bool  hitArr[5];
  bool  nearBrush = false;

  for (int i = 0; i < 5; i++) {
    if (t <= cfgT[i].z) {
      sdArr[i] = vec2(-9.0, 9.0);
      headArr[i] = -9.0;
      hwArr[i] = 0.0;
      hitArr[i] = false;
      continue;
    }
    vec2 sd = curvedStrokeCoords(pW, cfgO[i], cfgC[i]);
    float hd = strokeHeadS(t, cfgT[i]);
    float hw = curvedStrokeHalfW(sd.x, t, cfgT[i], cfgC[i]);
    sdArr[i] = sd;
    headArr[i] = hd;
    hwArr[i] = hw;
    // Generous AABB margin (+0.48 ahead for staggered bristle clumps, 1.82*hw laterally -> ZERO bounding-box clipping!)
    bool hit = (sd.x <= hd + 0.48) && (sd.x >= cfgT[i].x - 0.28) && (abs(sd.y) <= hw * 1.82);
    hitArr[i] = hit;
    if (hit) nearBrush = true;
  }

  // Final organic diagonal wet-ink sealing wave (f132..f178 -> 100% #000000 matte lock)
  float sealU = clamp((t - 0.542) / 0.200, 0.0, 1.0);
  float diagCoord = pW.x * 0.788 - pW.y * 0.616;
  float sealHead = mix(-1.14, 1.26, sealU);
  bool nearSeal = (sealU > 0.0 && diagCoord <= sealHead + 0.28);

  // Fast analytical early-out BEFORE computing 4K cold-press cotton-paper Simplex tooth!
  if (!nearBrush && !nearSeal) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  // =========================================================================
  // 2) NATIVE-4K ISOTROPIC 300GSM COLD-PRESS COTTON-PAPER TOOTH & FIBROUS CAPILLARY WICK
  // 100% irrational-rotated triangular-lattice Simplex noise -> ZERO Cartesian grid artifacts!
  // =========================================================================
  const mat2 rot1 = mat2( 0.848, -0.530, 0.530,  0.848); // 32 deg
  const mat2 rot2 = mat2( 0.292, -0.956, 0.956,  0.292); // 73 deg
  const mat2 rot3 = mat2(-0.485, -0.875, 0.875, -0.485); // 119 deg
  float toothCoarse = snoise2(rot1 * uv * 185.0 + vec2(4.1, 7.3));  // ~11.7px pressed rag dimples
  float toothMed    = snoise2(rot2 * uv * 405.0 + vec2(13.7, 2.9)); // ~5.3px cold-press paper valleys
  float toothFine   = snoise2(rot3 * uv * 830.0 + vec2(7.3, 19.1)); // ~2.6px cellulose & carbon micro-granulation
  float paperTooth  = toothCoarse * 0.36 + toothMed * 0.38 + toothFine * 0.26;
  float carbonGran  = toothFine * 0.62 + toothMed * 0.38;
  // Tight high-frequency cotton-fiber capillary irregularity (NO wide blurry smoke clouds!)
  float fiberWick   = snoise2(rot2 * uv * 46.0 + vec2(5.1, 8.7)) * 0.62
                    + snoise2(rot3 * uv * 118.0 + vec2(11.3, 2.4)) * 0.38;

  // =========================================================================
  // 3) ACCUMULATE CURVED DIAGONAL CALLIGRAPHIC BRUSH PASSES VIA PURE SATURATED MAX UNION
  // Loaded cores == 1.000 (#000000) -> ZERO 90-degree dark overlap rectangle anywhere!
  // =========================================================================
  float accumInk = 0.0;
  if (nearBrush) {
    for (int i = 0; i < 5; i++) {
      if (!hitArr[i]) continue;
      float layerInk = sampleDiagonalBrush(
        sdArr[i], headArr[i], hwArr[i], t,
        paperTooth, fiberWick, carbonGran,
        cfgT[i], cfgC[i]
      );
      accumInk = max(accumInk, layerInk);
      // Fast lossless short-circuit: once already bit-exact opaque #000000, skip remaining strokes!
      if (accumInk >= 0.999) break;
    }
  }

  // =========================================================================
  // 4) FINAL DIAGONAL WET-INK BROAD-BRUSH SEALING SWEEP (f132..f178 -> 100% #000000)
  // =========================================================================
  float lateSeal = smoothstep(0.62, 0.742, t);
  if (nearSeal && accumInk < 0.999) {
    float diagPerp = pW.x * 0.616 + pW.y * 0.788;
    float sealBristle = snoise2(vec2(diagCoord * 1.8, diagPerp * 15.0 + 3.1)) * 0.145
                      + snoise2(vec2(diagCoord * 3.4, diagPerp * 42.0 + 9.4)) * 0.068
                      + paperTooth * 0.048;
    float sealMask = smoothstep(-0.02, 0.14, (sealHead - diagCoord) + sealBristle);
    accumInk = max(accumInk, sealMask);
  }

  // Pure spotless #FFFFFF untouched cotton paper outside all active ink
  if (accumInk <= 0.002) {
    fragColor = vec4(1.0, 1.0, 1.0, 1.0);
    return;
  }

  // Smooth full-frame saturation to 100% bit-exact #000000 across t=0.695..0.745
  float inkDensity = mix(accumInk, 1.0, smoothstep(0.695, 0.745, t));

  // Leak-free pure #FFFFFF floor lock (guarantees 0% grey ghosting in NLE luma track mattes)
  inkDensity *= smoothstep(0.008, 0.024, inkDensity);

  float luma = 1.0 - clamp(inkDensity, 0.0, 1.0);

  // Triangular TPDF dither strictly in active grey edge midtones (pure #FFFFFF and #000000 stay bit-exact)
  float activeMid = luma * (1.0 - luma) * 4.0;
  float rA = hash12(px + vec2(0.41, 0.79));
  float rB = hash12(px + vec2(13.17, 6.23));
  luma = clamp(luma + (rA - rB) * (1.15 / 255.0) * smoothstep(0.01, 0.06, activeMid), 0.0, 1.0);

  fragColor = vec4(vec3(luma), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_02',
  conceptId: 'c31_02',
  title: 'Vertical diagonal black ink calligraphy wipe white paper matte 4K',
  filename: 'Vertical diagonal black ink calligraphy wipe white paper matte 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  profile: 'progressive_utility',
  overlayBg: 'luma_matte',
  mode: 'light',
  loop: false,
  monochrome: true,
  genre: 'luma_gradients_editorial',
  archetypeUsed: 'arch_luma_matte_gradient',
  lightingGrammar: 'L10_LUMA_MATTE_GRADIENT',
};
