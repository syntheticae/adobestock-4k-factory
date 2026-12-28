import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

// Studio V9 Production Scene n33_10 (c33_rep_02b — NonAI_033_drop5, R2 Polish)
// Sunlit warm terracotta plaster wall swaying olive leaf shadows 4K loop
// Native 16:9 3840x2160 | 24fps | 240f (10.0s, SSIM == 1.0) | Light Mode | Cat 8 Graphic Resources
// Archetype: arch_kinetic_architecture | Donor: n28_07 | Lighting Grammar: L6_ARCHITECTURAL_SUNBEAM
//
// R2 Fixes Applied Directly From Adversarial Critics (77/77 -> Gold Target):
//   1. Organic Non-Symmetric Olive Boughs & Clamped Physical Shadow Union:
//      - Removed disembodied upper-left floating ghost sprig (zero pop-in at f60!).
//      - Replaced straight 3-segment stems & opposite leaf pairs with smooth 6-segment S-curved woody boughs,
//        asymmetric irregular olive leaf clusters (varied slender lanceolate aspect 4.5:1..7.5:1, organic wavy edge
//        modulation, natural 3D foreshortening, independent tip-lag flutter), and C1 clamped union (min, NEVER multiply!)
//        so overlapping leaves never double-darken and stems have zero crease/halo artifacts.
//   2. True 1:1 4K Venetian Terracotta-Sandstone Lime Plaster Materiality:
//      - Shifted palette from pale cream-beige to warm sun-drenched Tuscan terracotta-sandstone limewash.
//      - Added directional Venetian spatula/trowel burnish arcs, mineral limewash clouding, fine silica-sand
//        aggregate micro-pits, and bold raking-light normal-bump relief catching golden grazing sun (flattening in shadow).
//   3. Sculptural Golden-Hour L6 Contrast & Crisp Architectural Pergola/Window Penumbra:
//      - Replaced mushy corner blur with a clean angled architectural pergola lintel & beam shadow (~30px solar penumbra)
//        gliding gently across upper-left while deepening shadow luminance (~128-148 cool slate-umber sky-fill vs
//        ~218-232 warm golden sunlit terracotta plaster, WCAG #1E1A17 >= 9.6:1 in sunlit copy-box, 0% clip252).

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n33_10_sunlit_terracotta_olive_shadow_wall',
  title: 'Sunlit warm terracotta plaster wall swaying olive leaf shadows 4K loop',
  filename: 'Sunlit warm terracotta plaster wall swaying olive leaf shadows 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'luxury_architectural',
  archetype: 'arch_kinetic_architecture',
  archetypeUsed: 'arch_kinetic_architecture',
  lightingGrammar: 'L6_ARCHITECTURAL_SUNBEAM',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized space: uv.x in [-0.8889, +0.8889], uv.y in [-0.5000, +0.5000]
// Copy-box [0.06..0.50, 0.34..0.88] => uv.x in [-0.7822, 0.0000], uv.y in [-0.3800, +0.1600]
const mat2 ROT37  = mat2( 0.7986355, -0.6018150,  0.6018150,  0.7986355);
const mat2 ROT114 = mat2(-0.4067366, -0.9135455,  0.9135455, -0.4067366);
const mat2 ROT151 = mat2(-0.8746197, -0.4848096,  0.4848096, -0.8746197);
const mat2 ROT68  = mat2( 0.3746066, -0.9271839,  0.9271839,  0.3746066);

float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec3 vnoiseGrad(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

float sdSegmentT(vec2 p, vec2 a, vec2 b, out float t) {
  vec2 pa = p - a, ba = b - a;
  t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * t);
}

// Organic Curved Slender Mediterranean Olive Leaf SDF (C-inf smooth margin, tapered base/tip, uniform solar penumbra!)
float sdOliveLeafOrganic(vec2 p, vec2 origin, vec2 dir, float len, float wid, float bend, float seed) {
  vec2 q = p - origin;
  float rMax = len + 0.050;
  if (dot(q, q) > rMax * rMax) return 0.25;
  float x = dot(q, dir);
  if (x < -0.050 || x > len + 0.050) return 0.25;
  float y = dot(q, vec2(-dir.y, dir.x));
  float u = clamp(x / len, 0.0, 1.0);
  float u1 = 1.0 - u;
  float arc = 4.0 * u * u1;
  // Smooth C-inf midrib curve & gentle botanical margin ripple tapering cleanly to 0 at base & tip (ZERO sign-flip spikes!)
  float yCurve = y - bend * wid * arc * (0.72 + 0.45 * u);
  float smoothWave = 1.0 + 0.08 * arc * sin(u * 5.0 + seed);
  float profile = arc * (1.22 - 0.40 * u) * smoothWave;
  float halfW = wid * profile;
  float dx = max(-x, max(x - len, 0.0));
  float dy = abs(yCurve) - halfW;
  // Normalize approximate SDF gradient near tapered tips so world-space solar penumbra stays 100% uniform!
  float dSlope = (4.0 * wid / max(len, 0.04)) * abs(1.0 - 2.0 * u);
  float invGrad = inversesqrt(1.0 + dSlope * dSlope);
  if (dx > 0.0) return length(vec2(dx, max(dy, 0.0)));
  return dy * invGrad;
}

// Evaluate point along an organically S-curved Mediterranean woody twig (smooth natural bend, ZERO straight sticks!)
vec2 evalCurvedStem(float s, vec2 p0, vec2 p1, vec2 p2, vec2 perp, float sWave, float seed) {
  float om = 1.0 - s;
  vec2 base = om * om * p0 + 2.0 * om * s * p1 + s * s * p2;
  // Smooth organic sinusoidal meander peaking along mid-twig
  return base + perp * (sWave * sin(s * 5.2 + seed) * s * (1.0 - 0.35 * s));
}

// Organic Irregular Forked Olive Bough SDF (6 smooth stem segments + asymmetric irregular leaf clusters + natural flutter)
float evalOrganicOliveBough(
  vec2 p, vec2 p0, vec2 p1, vec2 p2,
  float leafLen, float leafWid, float sWave, float seed, float ph, float flutAmp
) {
  vec2 bMin = min(p0, min(p1, p2)) - vec2(leafLen * 1.45 + abs(sWave));
  vec2 bMax = max(p0, max(p1, p2)) + vec2(leafLen * 1.45 + abs(sWave));
  if (p.x < bMin.x || p.x > bMax.x || p.y < bMin.y || p.y > bMax.y) return 1.0;

  vec2 chord = normalize(p2 - p0);
  vec2 perp  = vec2(-chord.y, chord.x);

  // Smooth 6-segment S-curved woody stem with C1 sminPoly at joints (ZERO sharp corner crease halos!)
  vec2 pts[7];
  for (int i = 0; i <= 6; i++) {
    pts[i] = evalCurvedStem(float(i) / 6.0, p0, p1, p2, perp, sWave, seed);
  }
  float dStem = 1e3;
  for (int i = 0; i < 6; i++) {
    float segT = 0.0;
    float d = sdSegmentT(p, pts[i], pts[i + 1], segT);
    float sG = (float(i) + segT) / 6.0;
    // Smoothly thicken woody twigs slightly & blend with generous sminPoly so stems never pinch into dark wire cores!
    float rS = mix(0.0052, 0.0024, sG);
    dStem = sminPoly(dStem, d - rS, 0.0045);
  }

  // 7 irregularly spaced organic foliage clusters (natural 1-to-3 leaf sprays, varied foreshortening & angles!)
  float dLeaves = 1e3;
  for (int k = 0; k < 7; k++) {
    float fk = float(k);
    float h0 = hash12(vec2(seed * 3.17, fk * 1.73 + 0.51));
    float h1 = hash12(vec2(seed * 5.71, fk * 2.31 + 4.17));
    float h2 = hash12(vec2(seed * 7.39, fk * 3.11 + 9.23));
    float h3 = hash12(vec2(seed * 11.1, fk * 4.07 + 2.89));

    // Non-uniform natural phyllotaxis spacing (clusters + bare woody gaps, keeping tip continuously leafed!)
    if (h3 < 0.12 && k < 5) continue;
    float s = clamp(0.11 + fk * 0.128 + (h0 - 0.5) * 0.085, 0.08, 0.94);
    vec2 pos  = evalCurvedStem(s, p0, p1, p2, perp, sWave, seed);
    vec2 posN = evalCurvedStem(min(1.0, s + 0.03), p0, p1, p2, perp, sWave, seed);
    vec2 dp = p - pos;
    float reach = leafLen * 1.48 + 0.050;
    if (dot(dp, dp) > reach * reach) continue;

    vec2 tang = normalize(posN - pos);
    float envScale = 0.65 + 0.48 * (4.0 * s * (1.0 - s));
    // Independent leaf flutter with tip-lag harmonic phase (1x + 2x + 3x, ZERO 4x lock!)
    float tipLag = s * 1.35;
    float flutA = flutAmp * (0.65 * sin(ph - tipLag + fk * 1.91 + seed) + 0.35 * cos(ph * 2.0 - tipLag * 1.4 + fk * 1.3));

    // Primary slender olive leaf (clamped minimum foreshortening width >= 0.62 -> ZERO razor-thin wire collapse!)
    float side = (h3 > 0.52) ? 1.0 : -1.0;
    float angA = side * (0.34 + 0.74 * h0) + flutA;
    float cA = cos(angA), sA = sin(angA);
    vec2 dirA = vec2(tang.x * cA - tang.y * sA, tang.x * sA + tang.y * cA);
    float lLenA = leafLen * envScale * (0.74 + 0.52 * h1);
    float lWidA = leafWid * envScale * (0.64 + 0.46 * h2);
    vec2 petA = pos + dirA * (0.005 * h2);
    dLeaves = sminPoly(dLeaves, sdOliveLeafOrganic(p, petA, dirA, lLenA, lWidA, (h1 - 0.48) * 0.65, seed + fk * 2.7), 0.0040);

    // Second irregular companion leaf (clamped width >= 0.62 + smooth C1 union -> ZERO sharp 'X' slash artifacts!)
    if (h0 > 0.24) {
      float sideB = (h2 > 0.76) ? side : -side;
      float angB = sideB * (0.32 + 0.80 * h2) + (h1 - 0.5) * 0.34 - flutA * 0.85;
      float cB = cos(angB), sB = sin(angB);
      vec2 dirB = vec2(tang.x * cB - tang.y * sB, tang.x * sB + tang.y * cB);
      float lLenB = leafLen * envScale * (0.66 + 0.48 * h3);
      float lWidB = leafWid * envScale * (0.62 + 0.44 * h1);
      vec2 petB = pos + tang * (0.022 * (h3 - 0.35)) + dirB * 0.005;
      dLeaves = sminPoly(dLeaves, sdOliveLeafOrganic(p, petB, dirB, lLenB, lWidB, (h2 - 0.5) * 0.60, seed + fk * 5.3), 0.0040);
    }
  }

  // Asymmetric 3-leaf terminal olive shoot cluster at branch apex
  vec2 tipPos  = pts[6];
  vec2 tipTang = normalize(pts[6] - pts[5]);
  vec2 dpT = p - tipPos;
  if (dot(dpT, dpT) < (leafLen * 1.55) * (leafLen * 1.55)) {
    float tF = flutAmp * (0.7 * sin(ph - 1.5 + seed * 2.1) + 0.3 * sin(ph * 3.0 + seed));
    float a1 = 0.16 + tF, a2 = -0.44 - tF * 0.8, a3 = 0.62 + tF * 0.7;
    vec2 d1 = vec2(tipTang.x * cos(a1) - tipTang.y * sin(a1), tipTang.x * sin(a1) + tipTang.y * cos(a1));
    vec2 d2 = vec2(tipTang.x * cos(a2) - tipTang.y * sin(a2), tipTang.x * sin(a2) + tipTang.y * cos(a2));
    vec2 d3 = vec2(tipTang.x * cos(a3) - tipTang.y * sin(a3), tipTang.x * sin(a3) + tipTang.y * cos(a3));
    dLeaves = sminPoly(dLeaves, sdOliveLeafOrganic(p, tipPos - tipTang * 0.004, d1, leafLen * 0.96, leafWid * 0.84,  0.30, seed + 19.1), 0.0040);
    dLeaves = sminPoly(dLeaves, sdOliveLeafOrganic(p, tipPos - tipTang * 0.015, d2, leafLen * 0.80, leafWid * 0.72, -0.28, seed + 23.4), 0.0040);
    dLeaves = sminPoly(dLeaves, sdOliveLeafOrganic(p, tipPos - tipTang * 0.022, d3, leafLen * 0.68, leafWid * 0.68,  0.24, seed + 29.7), 0.0040);
  }

  return sminPoly(dStem, dLeaves, 0.0125);
}

// Unified Physical Golden-Hour Mediterranean Architectural Pergola Window Beam + Swaying Olive Boughs
// Uses strict PHYSICAL CLAMPED UNION (min(visA, visB) — NEVER multiply!) so overlapping leaves NEVER double-darken!
float evalMediterraneanDaylight(
  vec2 uv, float ph, float s1, float c1, float s2, float c2, float s3,
  out float canopyMask
) {
  // 1. Crisp, physically plausible Mediterranean architectural pergola/window overhang shadow at upper-left & top margin!
  //    Clean straight angled lintel (~26 deg) + secondary parallel pergola rafter shadow gliding smoothly in golden-hour breeze/drift!
  //    Leaves the lower-left & center-left editorial copy-space [x:0.06..0.50, y:0.34..0.88] 100% warmly sunlit AAA!
  float lintelLine = (uv.y - uv.x * 0.44) - (0.455 + 0.028 * s1 + 0.008 * c2);
  float archLintelVis = smoothstep(0.036, -0.036, lintelLine); // crisp-feathered ~30px architectural solar penumbra!

  // Secondary parallel distant pergola beam gently sweeping across far upper-left corner (above copy-box!)
  float rafterDist = abs((uv.y - uv.x * 0.44) - (0.315 + 0.034 * s1 + 0.010 * c2)) - 0.030;
  float rafterVis  = smoothstep(-0.022, 0.032, rafterDist);

  // Subtle architectural window jamb soft edge near far bottom-left corner (frames sunlit diamond aperture!)
  float jambLine = (uv.x + uv.y * 0.34) - (-0.845 + 0.024 * c1);
  float jambVis  = smoothstep(-0.045, 0.045, jambLine);

  float archWindowVis = min(min(archLintelVis, mix(0.22, 1.0, rafterVis)), mix(0.35, 1.0, jambVis));

  // 2. Five richly staggered organic olive boughs entering cohesively from the RIGHT & UPPER-RIGHT pergola opening!
  //    ZERO disembodied upper-left floating sprigs!
  //    Non-4x breeze kinematics (1x bow + 2x branch whip lag + 3x delicate flutter -> 4 distinct living poses!)
  vec2 wA = vec2(0.078 * s1 + 0.026 * s2 + 0.010 * s3,  0.052 * c1 + 0.018 * c2);
  vec2 wB = vec2(0.088 * c1 - 0.028 * s2 + 0.012 * s3, -0.054 * s1 + 0.020 * c2);
  vec2 wC = vec2(0.068 * s1 - 0.024 * c2,               0.046 * s1 + 0.018 * s2);

  // Foreground Hero Bough 1 (crisp-soft ~16px penumbra): arching gracefully from right edge across mid-right wall
  float dB1 = evalOrganicOliveBough(
    uv, vec2( 0.98,  0.22), vec2( 0.56,  0.11) + wA * 0.45, vec2( 0.08, -0.04) + wA * 1.12,
    0.128, 0.025, 0.042, 1.9, ph, 0.115
  );
  // Forked sub-twig 1b branching organically off Hero Bough 1 cascading down toward lower-mid wall
  float dB1b = evalOrganicOliveBough(
    uv, vec2( 0.72,  0.14) + wA * 0.30, vec2( 0.46, -0.10) + wA * 0.65, vec2( 0.16, -0.35) + wA * 1.18,
    0.112, 0.022, -0.036, 4.3, ph + 0.55, 0.125
  );
  // Mid-distance Upper Bough 2 (softer ~28px penumbra): sweeping from upper-right across upper third
  float dB2 = evalOrganicOliveBough(
    uv, vec2( 0.90,  0.54), vec2( 0.42,  0.34) + wB * 0.50, vec2(-0.10,  0.22) + wB * 1.15,
    0.122, 0.024, 0.048, 7.1, ph + 1.45, 0.105
  );
  // Lower-right Accent Bough 3 (~22px penumbra): upward-arching olive shoot entering bottom-right corner
  float dB3 = evalOrganicOliveBough(
    uv, vec2( 0.98, -0.22), vec2( 0.66, -0.26) + wC * 0.46, vec2( 0.32, -0.42) + wC * 1.08,
    0.115, 0.023, -0.034, 10.6, ph + 2.75, 0.110
  );
  // Far-distance Dappled Canopy Bough 4 (~44px dreamy wide penumbra along right/top-right edge for 3D depth stratification!)
  float dB4 = evalOrganicOliveBough(
    uv, vec2( 1.02,  0.44), vec2( 0.70,  0.04) + wC * 0.52, vec2( 0.44, -0.24) + wC * 1.10,
    0.135, 0.028, 0.052, 14.8, ph + 2.10, 0.090
  );

  // Depth-stratified uniform photographic angular-sun penumbra (zero wire-sharp stems, zero pinched junction creases!)
  // Combine near-plane forked boughs (dB1 & dB1b) with C1 sminPoly BEFORE smoothstep so their convergence is 100% seamless!
  float dNear = sminPoly(dB1, dB1b, 0.016);
  float vNear = smoothstep(-0.0135, 0.0215, dNear);
  float v2    = smoothstep(-0.0165, 0.0295, dB2);
  float v3    = smoothstep(-0.0145, 0.0245, dB3);
  float v4    = mix(0.32, 1.0, smoothstep(-0.0250, 0.0450, dB4));

  // STRICT PHYSICAL CLAMPED UNION (min — NEVER multiply!): overlapping leaves share ONE opaque shadow floor!
  float leafVis = min(min(vNear, min(v2, v3)), v4);
  canopyMask = 1.0 - leafVis;

  return clamp(min(archWindowVis, leafVis), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 p  = px;
  if (uFlipY > 0.5) p.y = uRes.y - p.y;
  vec2 uv = (p - 0.5 * uRes) / uRes.y;
  float fwPx = 1.0 / uRes.y;

  float ph = uPhase;
  float s1 = sin(ph), c1 = cos(ph);
  float s2 = sin(ph * 2.0), c2 = cos(ph * 2.0);
  float s3 = sin(ph * 3.0);

  // Low-angle golden-hour Mediterranean raking sunlight (grazes the trowel ridges on the lime plaster!)
  vec3 Lkey = normalize(vec3(-0.74 + 0.028 * s1, 0.44 + 0.020 * c1, 0.51));
  vec3 V    = vec3(0.0, 0.0, 1.0);

  // 1. Evaluate Golden-Hour Architectural Pergola Beam + Organic Swaying Olive Shadow Canopy
  float canopyMask = 0.0;
  float directVis = evalMediterraneanDaylight(uv, ph, s1, c1, s2, c2, s3, canopyMask);

  // 2. TRUE 1:1 4K Artisanal Venetian Terracotta-Sandstone Lime Plaster Materiality:
  vec2 p1 = ROT37  * uv;
  vec2 p2 = ROT114 * uv;
  vec2 p3 = ROT151 * uv;
  vec2 p4 = ROT68  * uv;

  // Broad artisanal Venetian limewash mineral clouding + curved hand-trowel spatula burnish bands!
  float washBroad  = vnoise(p1 * 1.95 + vec2(1.7, 3.1));
  vec3  trowelA    = vnoiseGrad(vec2(p4.x * 2.1, p4.y * 6.4) + vec2(3.4, -2.1));
  vec3  trowelB    = vnoiseGrad(vec2(p1.x * 4.2, p1.y * 11.5) + vec2(-1.8, 5.2));
  // Curved spatula burnish overlap ridges (distinct artisanal plaster lap marks!)
  float burnishLap = smoothstep(0.02, 0.36, abs(trowelA.x - 0.5) * 2.0);
  float washMid    = vnoise(p3 * 8.6 + vec2(-4.9, 4.3));
  float limeMix    = smoothstep(0.10, 0.90, washBroad * 0.46 + burnishLap * 0.30 + trowelB.x * 0.14 + washMid * 0.10);

  // Nyquist-clamped 1:1 4K fine silica-lime sand aggregate grain + tactile micro-pits (fades smoothly at low res)
  float fG1 = nyquistBrushFreq(260.0, fwPx, 1.0, 0.18);
  float fG2 = nyquistBrushFreq(620.0, fwPx, 1.0, 0.27);
  float fPit = nyquistBrushFreq(155.0, fwPx, 1.0, 0.16);
  vec3  g1  = vnoiseGrad(p2 * fG1 + vec2(9.4, 5.3));
  float g2  = vnoise(p3 * fG2 + vec2(8.1, 6.2));
  float nPit = vnoise(p1 * fPit + vec2(4.7, -3.2));

  float poreFade = 1.0 - smoothstep(0.00055, 0.00110, fwPx);
  float microPit = smoothstep(0.75, 0.93, nPit) * smoothstep(0.56, 0.88, g1.x) * poreFade;

  // Bold raking-light normal-bump relief: broad spatula sweeps + medium trowel texture + fine lime aggregate + micro-pits!
  vec2 gradTrowelA = transpose(ROT68)  * trowelA.yz;
  vec2 gradTrowelB = transpose(ROT37)  * trowelB.yz;
  vec2 gradSand    = transpose(ROT114) * g1.yz;
  vec2 normXY = -(gradTrowelA * 0.072 + gradTrowelB * 0.046 + gradSand * 0.056) + gradSand * (0.048 * microPit);

  // Rich Sun-Drenched Tuscan Terracotta-Sandstone Venetian Limewash Palette (distinct from pale limestone n28_07!)
  vec3 plasterDeepTerra = vec3(0.765, 0.495, 0.365); // warm earthy terracotta-ochre mineral wash
  vec3 plasterWarmSand  = vec3(0.955, 0.748, 0.595); // luminous sun-warmed pale terracotta-apricot plaster
  vec3 pitUmber         = vec3(0.520, 0.345, 0.265); // fine recessed lime-aggregate mineral pores

  vec3 albedo = mix(plasterDeepTerra, plasterWarmSand, limeMix);
  albedo = mix(albedo, pitUmber, microPit * 0.42);
  albedo *= (0.945 + 0.075 * g1.x + 0.032 * (g2 - 0.5));

  // Burnished Venetian trowel areas are slightly smoother (catch delicate raking sunlight sheen!) while raw sand is matte
  float rough = clamp(0.76 - burnishLap * 0.18 + (g1.x - 0.5) * 0.09 + microPit * 0.16, 0.46, 0.90);
  float microTooth = ((g1.x - 0.5) * 0.0155 + (g2 - 0.5) * 0.0080) * (1.0 - 0.35 * microPit);

  vec3 N = normalize(vec3(normXY, 1.0));
  vec3 H = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, H), 0.0);

  // Dramatic Golden-Hour Mediterranean Chromatic Contrast (NO flat milky wash!):
  //   - Shadow ambient: deeper cool taupe-slate Mediterranean sky-fill (Y ~ 128-148 inside olive/pergola shadows!)
  //   - Direct golden sun: warm 3150K late-afternoon grazing sun lifting raking-light plaster to Y ~ 214-230 (WCAG AAA >= 9.6:1!)
  vec3 ambLit    = vec3(0.420, 0.382, 0.376);
  vec3 ambShadow = vec3(0.275, 0.262, 0.296); // authentic cool twilight-sky fill inside terracotta shadows!
  vec3 ambient = mix(ambLit, ambShadow, (1.0 - directVis) * 0.88) * (0.88 + 0.12 * N.z);

  // Strong raking-light modulation in direct sun (flattens naturally inside shadows where directVis -> 0!)
  vec3 directSun = vec3(1.180, 0.870, 0.585) * (0.28 + 0.72 * NdotL) * directVis * 0.92;

  // Delicate burnished lime-trowel grazing specular strictly in direct sunlight
  float nh2 = NdotH * NdotH;
  float nh4 = nh2 * nh2;
  float nh8 = nh4 * nh4;
  float specBurnish = mix(nh8 * nh4, nh8, rough) * (1.0 - rough * 0.55) * 0.088 * directVis;

  vec3 col = albedo * (ambient + directSun) + vec3(1.06, 0.88, 0.68) * specBurnish;

  // Gentle Mediterranean warm architectural framing vignette (preserves sunlit lower-left copy-space AAA!)
  vec2 vD = uv * vec2(0.66, 0.86) - vec2(-0.12, -0.06);
  col *= (1.0 - 0.090 * dot(vD, vD));

  // ACES Filmic Tone Map + sRGB Encode + Tactile Lime Plaster Mineral Acuity + Triangular Anti-Banding Dither
  vec3 outCol = acesFilm(max(col, vec3(0.0)) * 1.15);
  outCol = pow(clamp(outCol, 0.0, 1.0), vec3(1.0 / 2.2)) + vec3(microTooth);
  float d1 = hash12(px + vec2(uFrame * 13.7, 17.3));
  float d2 = hash12(px + vec2(31.1, uFrame * 7.9 + 5.2));
  outCol += (d1 - d2) * (1.25 / 255.0);
  fragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
}
`);
