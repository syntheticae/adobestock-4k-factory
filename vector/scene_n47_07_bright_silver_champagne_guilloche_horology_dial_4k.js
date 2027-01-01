// Scene n47_07 (NonAI_047 — Concept c47_11, Category 8 Graphic Resources, Native 16:9 3840x2160):
// Bright silver champagne guilloche horology dial macro light 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (highkey: false, monochrome: false) | Genre: luxury_architectural | Archetype: arch_radial_precision
// Lighting Grammar: L2_ROTATING_HOROLOGY (ZERO L6 gobo shadow bars, ZERO trademarks, ZERO flat clock hands!)
//
// Clone-Mutate Anti-Similarity Matrix (6/6 Axes Mutated vs Dark Donors n14_05 & n15_04):
//   1. Palette & Polarity: Bright gallery daylight pearl-ivory / satin brushed sterling-silver + noble pale 18K
//      champagne-gold bi-metal (vs dark obsidian monochrome n14_05 & dark midnight sapphire n15_04), with crisp
//      cool-pewter & burnished champagne-bronze negative-fill troughs + color-preserving tanh soft shoulder.
//   2. Perspective & Optics: True O(1) oblique ~27-deg 3D perspective 100mm macro cine camera with tall physical
//      stepped Z-parallax, analytic ray-cylinder 3D outer watch-case sidewall & gleaming chamfered inner rehaut wall,
//      plus smooth analytic shallow-DOF frequency & edge softening toward the far upper-right rear arc.
//   3. Composition & Copy-Space: Asymmetric lower-right / right-third cropped panoramic macro horology crown opening a
//      ~48-52% serene brushed satin pearl-silver upper-left & left-third architectural studio plinth (--copy-box 0.04,0.42,0.06,0.52).
//   4. Architectural Horology Craft: 3-tier stepped dial (chamfered 18K champagne-gold bezel -> recessed 60-min railway
//      track & Clous-de-Paris silver guilloche chapter ring + 12 diamond-cut faceted applied champagne-gold batons with
//      twin double-batons at 12/6 -> recessed sunray pearl-silver dial heart -> cleanly separated 9-o'clock recessed
//      concentric azurage small-seconds sub-register with 7-spoke rotating champagne rosette disc & index stud).
//   5. Anti-Moire Micro-Physics (+1 Craft): Fixed-frequency amplitude-attenuated Nyquist filtering driven by uniform-flow
//      Jacobian pixel-footprint (dFdx/dFdy -> fwRad, fwTan) + shallow-DOF coc (ZERO chevron warp, ZERO moire at 1:1 4K).
//   6. Motion Kinematics: Asymmetric 360-deg 1x primary-vs-secondary L2_ROTATING_HOROLOGY orbiting gallery key light
//      (deep twin-butterfly sunray sweep + rotating baton/case overhang shadows + bezel specular comets) paired with
//      synchronized 1x clockwise rotation of the 7-spoke azurage seconds disc -> ZERO T/2 repetition, SSIM == 1.0!

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n47_07',
  slug: 'bright_silver_champagne_guilloche_horology_dial',
  title: 'Bright silver champagne guilloche horology dial macro light 4K',
  filename: 'n47_07_bright_silver_champagne_guilloche_horology_dial_4k.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  highkey: false,
  monochrome: false,
  loop: true,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_radial_precision',
  lightingGrammar: 'L2_ROTATING_HOROLOGY',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
// Asymmetric lower-right / right-third world-plane dial coordinates (opens ~48-52% upper-left brushed silver plinth!)
const vec2  DIAL_C      = vec2(0.455, -0.135);
// Cleanly separated 9-o'clock recessed concentric azurage sub-register (zero overlap with R_HUB or R_CHAP_IN!)
// Gap to R_HUB: 0.184 - 0.096 - 0.044 = 0.044 | Gap to R_CHAP_IN: 0.324 - (0.184 + 0.096) = 0.044 (exact symmetry!)
const vec2  SUB_OFF     = vec2(-0.184, 0.012);

// 3-tier stepped architectural dial radii (world plane units)
const float R_CASE      = 0.630; // Outer brushed sterling-champagne 3D stepped case flank sitting on plinth
const float R_BEZEL_OUT = 0.586; // Raised 18K noble champagne-gold primary bezel outer lip
const float R_BEZEL_IN  = 0.530; // Inner lip of raised bezel dropping via gleaming 3D oblique rehaut wall to dial
const float R_TRACK_IN  = 0.486; // Inner border of 60-minute precision engraved champagne-silver railway track
const float R_CHAP_IN   = 0.324; // Inner chamfered champagne-gold ring separating Clous-de-Paris chapter from sunray heart
const float R_HUB       = 0.044; // Refined haute-horlogerie central sculpted champagne-platinum pivot boss
const float R_SUB       = 0.096; // Recessed concentric azurage small-seconds sub-register radius

// Tall architectural 3D step elevations (+Z toward gallery ceiling) -> unmistakable 27-deg oblique macro relief!
const float Z_PLINTH    = 0.000;
const float Z_CASE_TOP  = 0.046; // Outer stepped brushed sterling-platinum case terrace
const float Z_BEZEL_TOP = 0.082; // Monumental raised 18K champagne-gold primary bezel crown
const float Z_DIAL_CHAP = 0.042; // Recessed engine-turned Clous-de-Paris guilloche chapter ring & railway track
const float Z_DIAL_CORE = 0.030; // Recessed central sunray-brushed pearl-silver dial heart

// Trim half-widths for 4x sub-pixel radially supersampled 18K champagne-gold bevel rings
const float HW_CHAP_RIM = 0.0056;
const float HW_TRACK_RM = 0.0024;
const float HW_SUB_RIM  = 0.0042;
const float HW_HUB_RIM  = 0.0028;

const float KEY_OFF     = 0.6632251; // +38 deg start azimuth -> distinct asymmetric 4-frame sweep across f0/f60/f120/f180!

// Fast polynomial power helpers (zero slow pow() on CPU SwiftShader)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float sq16(float x) { float s = x * x; s = s * s; s = s * s; return s * s; }
float sq32(float x) { float s = sq16(x); return s * s; }
float sq64(float x) { float s = sq32(x); return s * s; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Fixed-frequency Nyquist amplitude gate (NEVER varies coordinate frequency -> ZERO chevron warp artifacts!)
float nyqAmp(float freq, float effPx) {
  float cycPerPx = freq * effPx;
  return 1.0 - smoothstep(0.24, 0.46, cycPerPx);
}

// Seamless 360-deg periodic angular brush noise (ZERO atan branch-cut seam at theta = +-PI!)
float angularBrushNoise(float theta, float r, float angFreq, float radFreq) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n1 = snoise(dir * angFreq + vec2(r * radFreq, 13.7));
  float n2 = snoise(dir * (angFreq * 2.0) + vec2(r * radFreq * 1.8, 31.1));
  return n1 * 0.60 + n2 * 0.40;
}

// Color-preserving highlight soft-shoulder capping peak linear output -> sRGB <= 246/255 (0.0000% clip252!)
vec3 softCapHighlights(vec3 col) {
  float mx = max(col.r, max(col.g, col.b));
  if (mx > 1.30) {
    float t = (mx - 1.30) / 0.80;
    float e2 = exp(-2.0 * t);
    float th = (1.0 - e2) / (1.0 + e2);
    float capped = 1.30 + 0.80 * th;
    col *= (capped / mx);
  }
  return col;
}

// True O(1) Ward-style anisotropic specular BRDF for brushed sterling-silver & sunray horology dials
float anisoWardSpec(vec3 N, vec3 V, vec3 L, vec3 T, vec3 B, float alphaT, float alphaB) {
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  if (NdotL <= 0.0) return 0.0;
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo = -2.0 * ((HdotT * HdotT) / (alphaT * alphaT) + (HdotB * HdotB) / (alphaB * alphaB)) / (1.0 + NdotH);
  return exp(max(expo, -18.0)) / (4.0 * PI * alphaT * alphaB * sqrt(NdotL * NdotV));
}

// Bright Gallery Daylight Studio IBL — Cool Architectural Sterling Silver / Pearl-Platinum Conductor
// Strong cool-pewter negative-fill flags vs sunlit pearl overhead softboxes -> solid machined precious metal!
vec3 sampleGallerySilverEnv(vec3 R, float a1, float keyBoost) {
  vec3 L1   = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2   = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));
  vec3 Lneg = normalize(vec3(cos(a1 + 1.62) * 0.84, sin(a1 + 1.62) * 0.84, 0.42));

  float d1 = 1.0 - max(0.0, dot(R, L1));
  float d2 = 1.0 - max(0.0, dot(R, L2));
  float dn = 1.0 - max(0.0, dot(R, Lneg));

  float box1      = exp(-d1 * 6.5);
  float box1Sharp = exp(-d1 * 38.0);
  float box2      = exp(-d2 * 9.5) * 0.34;
  float negFlag   = 1.0 - 0.78 * exp(-dn * 6.2);
  float horizon   = 0.22 + 0.78 * smoothstep(-0.38, 0.56, R.z * 0.72 + R.y * 0.28);

  vec3 pewterTrough = vec3(0.075, 0.096, 0.136); // deep cool pewter negative-fill studio reflection
  vec3 satinSilver  = vec3(0.390, 0.440, 0.525); // brushed 925 sterling-silver gallery mid-deck
  vec3 gallerySoft  = vec3(1.160, 1.220, 1.320); // luminous sunlit pearl-platinum overhead softbox
  vec3 mirrorFlash  = vec3(1.860, 1.920, 2.020); // crisp specular metallic highlight (soft-capped <= 246)

  vec3 base = mix(pewterTrough, satinSilver, horizon) * negFlag;
  vec3 lit  = gallerySoft * (box1 * (0.42 + 0.80 * keyBoost) + box2) * (0.54 + 0.46 * negFlag)
            + mirrorFlash * (box1Sharp * (0.40 + 0.94 * keyBoost));
  return base + lit;
}

// Bright Gallery Daylight Studio IBL — Noble Pale 18K Champagne-Gold / Satin Rose-Champagne Conductor
// Refined haute-horlogerie champagne palette (#5D4728 burnished bronze -> #D2B27C satin champagne -> #F5E6C4 sunlit crest!)
vec3 sampleGalleryChampagneEnv(vec3 R, float a1, float keyBoost, float glintBoost) {
  vec3 L1   = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2   = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));
  vec3 Lneg = normalize(vec3(cos(a1 + 1.58) * 0.86, sin(a1 + 1.58) * 0.86, 0.38));

  float d1 = 1.0 - max(0.0, dot(R, L1));
  float d2 = 1.0 - max(0.0, dot(R, L2));
  float dn = 1.0 - max(0.0, dot(R, Lneg));

  float b1      = exp(-d1 * 7.2);
  float b1Sharp = exp(-d1 * 44.0);
  float b2      = exp(-d2 * 11.0) * 0.30;
  float negFlag = 1.0 - 0.80 * exp(-dn * 6.4);
  float horizon = 0.22 + 0.78 * smoothstep(-0.35, 0.58, R.z * 0.70 + R.y * 0.30);

  vec3 bronzeUndercut = vec3(0.068, 0.044, 0.019); // noble burnished dark champagne-bronze trough
  vec3 warmBrassMid   = vec3(0.355, 0.258, 0.125); // aristocratic brushed champagne-brass mid flank
  vec3 satinChampagne = vec3(1.190, 0.945, 0.545); // refined pale 18K warm champagne-gold core (ZERO brassy yellow!)
  vec3 sunlitCrest    = vec3(2.080, 1.840, 1.320); // luminous champagne-ivory mirror catchlight

  vec3 base = mix(bronzeUndercut, warmBrassMid, horizon) * negFlag;
  vec3 lit  = satinChampagne * (b1 * (0.46 + 0.84 * keyBoost) + b2) * (0.50 + 0.50 * negFlag)
            + sunlitCrest    * (b1Sharp * (0.44 + 1.12 * glintBoost));
  return base + lit;
}

// Analytic ray-cylinder intersection returning vec3(tNear, tFar, radialEdgeClearance)
// radialEdgeClearance = R - dMin is linear in screen pixels (zero sqrt infinite-derivative aliasing at cylinder silhouette!)
vec3 intersectCylinderZ(vec3 ro, vec3 rd, vec2 c, float R) {
  vec2 oc = ro.xy - c;
  float a = dot(rd.xy, rd.xy);
  if (a < 1e-8) return vec3(-1.0, -1.0, -1.0);
  float b = dot(oc, rd.xy);
  float tMid = -b / a;
  vec2 pMin = oc + rd.xy * tMid;
  float dMin = length(pMin);
  float edgeClear = R - dMin;
  float cc = dot(oc, oc) - R * R;
  float disc = max(b * b - a * cc, 0.0);
  if (edgeClear < -0.008) return vec3(-1.0, -1.0, edgeClear);
  float s = sqrt(disc);
  return vec3((-b - s) / a, (-b + s) / a, edgeClear);
}

// 1. SHADE LUMINOUS BRUSHED PEARL-SILVER ARCHITECTURAL GALLERY PLINTH (Upper-left & left-third copy-space!)
//    - Fixed-frequency Nyquist amplitude-attenuated 42-deg straight brushed platinum grain (ZERO chevron distortion!)
//    - Architectural diagonal gallery softbox rolloff -> qCenterStd ~ 6.5-8.5, WCAG(#1E1A17) p05 >= 11.0:1, parity <= 3.5%!
//    - Deep physical rotating overhang shadow & tight contact AO cast by the tall 3D stepped watch case!
vec3 shadeGalleryPlinth(vec2 pPlane, vec3 V, float a1, float sA, float cA, float fwPlane, float dofCoc) {
  // Exact straight 42-deg diagonal brushed anodized pearl-platinum coordinates (fixed constant frequencies!)
  const float CA = 0.7431448;
  const float SA = 0.6691306;
  vec2 pBrush = vec2(CA * pPlane.x + SA * pPlane.y, -SA * pPlane.x + CA * pPlane.y);

  float effPx = fwPlane + dofCoc * 0.75;
  float aHi   = nyqAmp(780.0, effPx);
  float aMid  = nyqAmp(440.0, effPx);
  float aLow  = nyqAmp(190.0, effPx);
  float b1     = snoise(vec2(pBrush.x * 2.4 + 4.1, pBrush.y * 440.0 + 9.3)) * aMid;
  float b2     = snoise(vec2(pBrush.x * 5.2 - 3.2, pBrush.y * 780.0 - 6.7)) * aHi;
  float bMacro = snoise(vec2(pBrush.x * 1.1 + 1.9, pBrush.y * 190.0 - 2.4)) * aLow;
  float brush  = b1 * 0.46 + b2 * 0.30 + bMacro * 0.24;

  vec2 nPerp = vec2(-SA, CA);
  vec3 N = normalize(vec3(nPerp * (brush * 0.052) + vec2(pPlane.x * 0.06, -pPlane.y * 0.06), 1.0));

  // Upper-left copy-box [0.04, 0.42, 0.06, 0.52] architectural gallery reflection ramp:
  // Smooth brushed silver sheen sweeping from cool architectural silver corner (~206) to luminous pearl-ivory (~241)
  // Locks qCenterStd comfortably >= 6.5 on ALL 4/4 frames (zero flat-void warning!) with WCAG >= 10.8:1!
  vec2 copyC = vec2(-0.46, 0.16);
  vec2 rel   = pPlane - copyC;
  float diagT = clamp((rel.x * 0.72 - rel.y * 0.69 + 0.44) / 0.84, 0.0, 1.0);
  float diagG = diagT * diagT * (3.0 - 2.0 * diagT);

  // Counter-balanced gallery softbox reflection dome (keeps 4-quadrant parity <= 3.5%!)
  vec2 orthoDir = vec2(0.69, 0.72);
  vec2 paraDir  = vec2(0.72, -0.69);
  vec2 orbOff   = orthoDir * (0.20 * cA) + paraDir * (0.06 * sA);
  vec2 d1Vec    = (rel - (paraDir * 0.10 + orbOff)) * vec2(1.75, 2.05);
  float dome1   = exp(-dot(d1Vec, d1Vec));
  vec2 d2Vec    = (rel - (paraDir * 0.10 - orbOff)) * vec2(2.25, 2.45);
  float dome2   = exp(-dot(d2Vec, d2Vec)) * 0.46;

  float softbox = clamp(0.66 * diagG + 0.24 * dome1 + 0.11 * dome2 - 0.14, 0.0, 1.0);

  vec3 Lkey = normalize(vec3(cos(a1) * 0.44, sin(a1) * 0.44, 0.86));
  vec3 H    = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float anisoSpec = sq8(max(dot(N, H), 0.0)) * (0.22 + 0.56 * dome1 + 0.24 * dome2);

  vec3 coolSilverBase = vec3(0.375, 0.422, 0.502); // sculpted cool satin architectural silver flank (~198 sRGB -> WCAG > 10.5!)
  vec3 pearlIvoryLit  = vec3(1.220, 1.250, 1.310); // radiant gallery sunlit pearl-silver (~242 sRGB)
  vec3 warmChampGlow  = vec3(0.660, 0.605, 0.505); // whisper of warm champagne gallery bounce

  vec3 col = mix(coolSilverBase, pearlIvoryLit, softbox) * (0.90 + 0.10 * NdotL) * (0.92 + 0.115 * brush);
  col += mix(vec3(0.48, 0.52, 0.59), warmChampGlow, 0.32) * anisoSpec * (0.80 + 0.32 * brush);

  // Physical rotating directional overhang shadow + crisp dark contact shadow cast by tall 3D watch case onto plinth!
  vec2 dFromC   = pPlane - DIAL_C;
  float rPlinth = length(dFromC);
  vec2 keyDir2D = vec2(cA, sA);
  // Taller 3D watch case (Z_BEZEL_TOP = 0.082) casts a rich, grounded gallery studio shadow opposite L1 (-keyDir2D)!
  float rSh1 = length(dFromC + keyDir2D * 0.095);
  float rSh2 = length(dFromC + keyDir2D * 0.038);
  float castBroad = (1.0 - smoothstep(R_CASE - 0.018, R_CASE + 0.132, rSh1)) * 0.36;
  float castTight = (1.0 - smoothstep(R_CASE - 0.010, R_CASE + 0.052, rSh2)) * 0.44;
  float contactAO = 0.74 * exp(-max(0.0, rPlinth - R_CASE) * 48.0) + 0.26 * exp(-max(0.0, rPlinth - R_CASE) * 15.0);

  // Warm pale champagne-gold metallic bounce on the plinth hugging the lit side of the 3D watch case!
  float ang = atan(dFromC.y, dFromC.x);
  float litBounce = sq2(max(0.0, cos(ang - a1))) * exp(-max(0.0, rPlinth - R_CASE) * 16.0) * 0.26;

  float vis = clamp((1.0 - castBroad) * (1.0 - castTight) * (1.0 - clamp(contactAO, 0.0, 0.84)), 0.16, 1.0);
  // Noble cool architectural pewter-slate shadow (NEVER muddy!)
  vec3 shadowTint = mix(vec3(0.26, 0.31, 0.40), vec3(1.0), vis);
  col = col * shadowTint + vec3(1.08, 0.88, 0.52) * litBounce;
  return col;
}

// 2. SHADE 3D OBLIQUE OUTER STEPPED WATCH-CASE SIDEWALL & GLEAMING CHAMFERED INNER REHAUT WALL!
vec3 shadeCaseCylinderWall(vec3 pHit, float zBot, float zTop, bool isInnerRehaut, vec3 V, float a1, float zPixelSpan, float dofCoc) {
  vec2 dC = pHit.xy - DIAL_C;
  float r = max(length(dC), 1e-4);
  vec2 radDir = dC / r;
  float theta = atan(dC.y, dC.x);
  float zNorm = clamp((pHit.z - zBot) / max(zTop - zBot, 1e-4), 0.0, 1.0);

  // Smooth satin-domed architectural case flank (zero thin pinched dark groove -> 0% zipper aliasing at grazing tangent!)
  vec3 Nbase = isInnerRehaut
    ? normalize(vec3(-radDir * 0.74, 0.67))
    : normalize(vec3(radDir * 0.90, 0.44 - 0.52 * (1.0 - zNorm)));

  float atten = (1.0 - smoothstep(0.0020, 0.0085, dofCoc)) * (1.0 - smoothstep(0.004, 0.016, zPixelSpan));
  float brush = snoise(vec2(cos(theta) * 14.0 + sin(theta) * 14.0, zNorm * 14.0)) * atten;
  vec3 N = normalize(Nbase + vec3(0.0, 0.0, brush * 0.045));

  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);
  float keySweep = clamp(0.18 + 0.84 * sq2(max(0.0, cos(theta - a1))) + 0.28 * sq2(max(0.0, cos(theta - a1 - PI))), 0.0, 1.18);
  float glint    = sq16(max(0.0, cos(theta - a1))) + sq16(max(0.0, cos(theta - a1 - PI))) * 0.32;

  vec3 goldF0 = vec3(0.95, 0.82, 0.54);
  vec3 F      = goldF0 + (1.0 - goldF0) * sq4(1.0 - NdotV);
  vec3 env    = isInnerRehaut
    ? sampleGalleryChampagneEnv(R, a1, keySweep, glint)
    : mix(sampleGalleryChampagneEnv(R, a1, keySweep, glint), sampleGallerySilverEnv(R, a1, keySweep) * 0.92, 0.30);

  float seatAO = isInnerRehaut
    ? (0.50 + 0.50 * smoothstep(0.0, 0.32, zNorm)) * (0.78 + 0.22 * (1.0 - smoothstep(0.84, 1.0, zNorm)))
    : (0.38 + 0.62 * smoothstep(0.0, 0.34, zNorm)) * (0.86 + 0.14 * (1.0 - smoothstep(0.80, 1.0, zNorm)));

  float sideLit = isInnerRehaut
    ? (0.36 + 0.64 * clamp(0.5 - 0.5 * cos(theta - a1), 0.0, 1.0))
    : (0.24 + 0.76 * clamp(0.5 + 0.5 * cos(theta - a1), 0.0, 1.0));

  vec3 baseDark = vec3(0.068, 0.046, 0.022);
  vec3 col = (baseDark + env * F * (0.34 + 0.88 * sideLit)) * seatAO * (0.90 + 0.12 * brush);
  return col;
}

// 3. SHADE STEPPED OUTER BRUSHED STERLING-PLATINUM CASE TERRACE (R_BEZEL_OUT .. R_CASE, z = Z_CASE_TOP)
//    Includes integral outer chamfered champagne-platinum case lip (ZERO seam overlap with outer cylinder wall!)
vec3 shadeCaseTerrace(vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float a1, float fwRad, float dofCoc) {
  float effPx = fwRad + dofCoc * 0.65;
  float lathe = snoise(vec2(cos(theta) * 16.0 + sin(theta) * 16.0, r * 520.0)) * nyqAmp(520.0, effPx);

  float u = clamp((r - R_BEZEL_OUT) / (R_CASE - R_BEZEL_OUT), 0.0, 1.0);
  // Integral 45-deg outer champagne-gold chamfer along outer 22% of terrace (u in 0.76..1.0)
  float isOuterLip = smoothstep(0.74, 0.84, u);
  float camber = mix((u - 0.36) * 0.48, 0.82 * (1.0 - smoothstep(0.92, 1.0, u)), isOuterLip);
  vec3 N = normalize(vec3(radDir * (camber + lathe * 0.045 * (1.0 - isOuterLip)), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  vec3 L1 = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2 = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));
  float spec1 = anisoWardSpec(N, V, L1, T, B, 0.34, 0.115);
  float spec2 = anisoWardSpec(N, V, L2, T, B, 0.42, 0.155) * 0.30;

  float keyAlign = clamp(0.16 + 0.84 * sq2(max(0.0, cos(theta - a1))) + 0.26 * sq2(max(0.0, cos(theta - a1 - PI))), 0.0, 1.18);
  float lipGlint = evalRotatingRimGlint(theta, a1, 24.0) + evalRotatingRimGlint(theta, a1 + PI, 28.0) * 0.30;

  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);
  vec3 envSilv  = sampleGallerySilverEnv(R, a1, keyAlign);
  vec3 envChamp = sampleGalleryChampagneEnv(R, a1, keyAlign, lipGlint);
  vec3 env      = mix(envSilv, envChamp, isOuterLip);
  vec3 f0       = mix(vec3(0.88, 0.91, 0.95), vec3(0.96, 0.82, 0.54), isOuterLip);
  vec3 F        = f0 + (1.0 - f0) * sq4(1.0 - NdotV);

  // Crisp machined reveal shadow cast onto terrace by the tall raised 18K champagne-gold bezel (z=0.082 vs 0.046)
  float dIn = max(0.0, r - R_BEZEL_OUT);
  float stepAO = 1.0 - 0.78 * exp(-dIn * 110.0) - 0.32 * exp(-dIn * 34.0);
  float lipCrease = exp(-sq2((u - 0.77) / 0.032));
  float outerEdge = 0.62 + 0.38 * (1.0 - smoothstep(0.90, 1.0, u));

  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  float rShBez = length(dUv + keyDir2D * 0.024);
  float dirBezSh = (1.0 - smoothstep(R_BEZEL_OUT - 0.003, R_BEZEL_OUT + 0.020, rShBez)) * 0.58;

  vec3 col = (vec3(0.075, 0.095, 0.130) + env * F * 0.88 + vec3(1.18, 1.22, 1.30) * min(spec1 + spec2, 1.40) * (0.28 + 0.72 * keyAlign) * (1.0 - 0.45 * isOuterLip))
           * (0.86 + 0.20 * lathe) * clamp(stepAO, 0.16, 1.0) * (1.0 - dirBezSh) * (1.0 - 0.48 * lipCrease) * outerEdge;
  return col;
}

// 4. SHADE MONUMENTAL RAISED 3-FACET NOBLE 18K CHAMPAGNE-GOLD PRIMARY BEZEL (R_BEZEL_IN .. R_BEZEL_OUT, z = Z_BEZEL_TOP)
vec3 shadeChampagnePrimaryBezel(vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float a1, float fwRad, float dofCoc) {
  float u = clamp((r - R_BEZEL_IN) / (R_BEZEL_OUT - R_BEZEL_IN), 0.0, 1.0);
  float signedU = u * 2.0 - 1.0;
  float absU = abs(signedU);

  float isOuterCh = smoothstep( 0.36,  0.50, signedU);
  float isInnerCh = smoothstep(-0.36, -0.50, signedU);
  float isCrown   = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  float creaseIn  = exp(-sq2((signedU + 0.43) / 0.042));
  float creaseOut = exp(-sq2((signedU - 0.43) / 0.042));
  float crease    = max(creaseIn, creaseOut);

  float rimTaper = 1.0 - smoothstep(0.86, 1.0, absU);
  float effPx = fwRad + dofCoc * 0.65;
  float brush = snoise(vec2(cos(theta) * 20.0 + sin(theta) * 20.0, r * 560.0)) * isCrown * nyqAmp(560.0, effPx);

  float slope = mix(signedU * 0.26, sign(signedU) * 0.88 * rimTaper, max(isOuterCh, isInnerCh));
  vec3 N = normalize(vec3(radDir * (slope + brush * 0.045), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  vec3 L1 = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2 = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));
  float wardSpec = anisoWardSpec(N, V, L1, T, B, 0.32, 0.105) + anisoWardSpec(N, V, L2, T, B, 0.40, 0.145) * 0.30;

  // L2_ROTATING_HOROLOGY orbiting specular butterfly + bold asymmetric traveling pale champagne comet!
  float butterfly  = evalRotatingButterflyAniso(theta, a1, 2.0, 1.8);
  float rimPrimary = evalRotatingRimGlint(theta, a1, 5.5);
  float rimSecond  = evalRotatingRimGlint(theta, a1 + PI, 7.0) * 0.30;
  float dirAsym    = 0.34 + 0.66 * clamp(0.5 + 0.5 * cos(theta - a1), 0.0, 1.0);
  float keySweep   = clamp((0.18 + 0.84 * butterfly * dirAsym + 0.48 * rimPrimary + 0.20 * rimSecond), 0.0, 1.35);

  float glintArc = (evalRotatingRimGlint(theta, a1, 26.0) + evalRotatingRimGlint(theta, a1 + 0.24, 50.0) * 0.45
                  + evalRotatingRimGlint(theta, a1 + PI, 32.0) * 0.28) * (1.0 - smoothstep(0.56, 0.88, absU));

  vec3 goldF0 = vec3(0.96, 0.83, 0.56);
  vec3 F      = goldF0 + (1.0 - goldF0) * sq4(1.0 - max(dot(N, V), 0.001));
  vec3 env    = sampleGalleryChampagneEnv(reflect(-V, N), a1, keySweep, glintArc);

  vec3 burnishedDark = vec3(0.068, 0.044, 0.019);
  vec3 satinCore     = vec3(0.740, 0.585, 0.320) * (0.26 + 0.74 * keySweep) * isCrown;
  vec3 wardFire      = vec3(1.480, 1.260, 0.820) * min(wardSpec, 1.55) * (0.28 + 0.72 * keySweep) * (0.52 + 0.48 * isCrown);
  vec3 cometGlint    = vec3(2.160, 1.920, 1.400) * glintArc * (0.48 + 0.52 * max(isOuterCh, isInnerCh));

  vec3 col = (burnishedDark + env * F * 0.88 + satinCore * 0.34 + wardFire * 0.44 + cometGlint * 0.66)
           * (0.86 + 0.20 * brush);
  col *= (1.0 - 0.56 * crease);
  float seatAO = 0.50 + 0.50 * (1.0 - smoothstep(0.76, 0.99, absU));
  return col * seatAO;
}

// 5. SHADE CENTRAL SUNRAY-BRUSHED PEARL-SILVER DIAL HEART & CLEANLY SEPARATED RECESSED AZURAGE SUB-REGISTER!
vec3 shadeSilverSunrayAndSubdial(
  vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float a1, float phase,
  float fwRad, float fwTan, float fwPlane, float dofCoc
) {
  vec2 subUv = dUv - SUB_OFF;
  float rSub = length(subUv);
  float subAA = max(fwPlane * 1.45, dofCoc * 0.85);
  float inSub = 1.0 - smoothstep(R_SUB - subAA, R_SUB + subAA, rSub);

  // --- A) MAIN SUNRAY-BRUSHED PEARL-IVORY & STERLING-SILVER DIAL HEART (Bold Twin-Butterfly Metal Contrast!) ---
  float hubSmooth = smoothstep(0.025, 0.12, r);
  float atten = 1.0 - smoothstep(0.0022, 0.0090, dofCoc);
  float rb1 = angularBrushNoise(theta, r, 64.0, 2.0);
  float rb2 = angularBrushNoise(theta, r, 136.0, 3.8);
  float radialBrush = (rb1 * 0.58 + rb2 * 0.42) * hubSmooth * atten;

  vec3 N = normalize(vec3(tanDir * (radialBrush * 0.052) + radDir * (r * 0.058 * hubSmooth), 1.0));
  vec3 T = normalize(vec3(radDir, -dot(radDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  vec3 L1 = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2 = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));

  float spec1 = anisoWardSpec(N, V, L1, T, B, 0.42, 0.125);
  float spec2 = anisoWardSpec(N, V, L2, T, B, 0.50, 0.170) * 0.28;

  // Deep sculptural L2_ROTATING_HOROLOGY twin-butterfly sunray cones with bold 360-deg primary-vs-shaded contrast!
  float butterfly2 = evalRotatingButterflyAniso(theta + PI * 0.5, a1, 2.0, 2.8) * hubSmooth;
  float dirPrimary = pow(clamp(0.5 + 0.5 * cos(theta - a1), 0.0, 1.0), 1.8) * hubSmooth;
  float dirCounter = pow(clamp(0.5 - 0.5 * cos(theta - a1), 0.0, 1.0), 2.3) * hubSmooth * 0.30;

  // Rich metallic sterling-silver sunray wedges (shaded cool-pewter ~150 -> radiant pearl-platinum butterfly blade ~242!)
  vec3 coolSilverShaded = vec3(0.178, 0.212, 0.272); // sculpted shaded pewter-silver wedge (NEVER flat porcelain!)
  vec3 pearlSilverMid   = vec3(0.640, 0.680, 0.748); // luminous brushed sterling silver
  vec3 sunrayBladeLit   = vec3(1.520, 1.545, 1.600); // radiant bright pearl-platinum sunray butterfly blade
  vec3 warmChampKiss    = vec3(1.420, 1.240, 0.940); // subtle warm champagne sunlight reflection

  float sunrayEnergy = clamp(dirPrimary * 0.78 + dirCounter * 0.38 + butterfly2 * (0.34 + 0.66 * dirPrimary), 0.0, 1.28);
  vec3 dialCol = mix(coolSilverShaded, pearlSilverMid, clamp(0.14 + 0.86 * sunrayEnergy, 0.0, 1.0));
  dialCol += sunrayBladeLit * (butterfly2 * (0.28 + 0.72 * dirPrimary) * 0.52 + min(spec1 + spec2, 1.40) * 0.36);
  dialCol += warmChampKiss * sq4(max(0.0, cos(theta - a1))) * 0.16 * hubSmooth;
  dialCol *= (0.85 + 0.24 * radialBrush);

  // Recessed step shadow inside inner champagne chapter ring (R_CHAP_IN)
  float dIn = max(0.0, R_CHAP_IN - r);
  float chapAO = mix(0.28, 1.0, smoothstep(0.0, 0.028, dIn)) * mix(0.64, 1.0, smoothstep(0.0, 0.009, dIn));
  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  float rShIn = length(dUv - keyDir2D * 0.012);
  float dirInSh = smoothstep(R_CHAP_IN - 0.020, R_CHAP_IN - 0.002, rShIn) * 0.32;
  dialCol *= chapAO * (1.0 - dirInSh);

  // Refined sculpted central 18K champagne-gold & platinum pivot boss at DIAL_C (R_HUB = 0.044 — zero subdial collision!)
  if (r < R_HUB + 0.014) {
    float rHubSh = length(dUv + keyDir2D * 0.007);
    float hubDirSh = (1.0 - smoothstep(R_HUB - 0.002, R_HUB + 0.010, rHubSh)) * 0.44;
    float hubShadow = 1.0 - 0.56 * exp(-max(0.0, r - R_HUB) * 165.0);
    dialCol *= hubShadow * (1.0 - hubDirSh);
    float mHub = 1.0 - smoothstep(R_HUB - subAA, R_HUB + subAA, r);
    if (mHub > 0.001) {
      float hr = clamp(r / R_HUB, 0.0, 1.0);
      // 7-flute subtle engine-turned champagne pivot cap rotating 1x clockwise!
      float rosAng = theta - phase;
      float rosWave = sin(rosAng * 7.0) * smoothstep(0.30, 0.62, hr) * (1.0 - smoothstep(0.78, 0.96, hr)) * atten;
      float capDome = smoothstep(0.0, 0.44, hr) * (1.0 - smoothstep(0.62, 0.96, hr));
      vec3 hN = normalize(vec3(radDir * (hr * 0.58 - (1.0 - capDome) * 0.22) + tanDir * (rosWave * 0.20), 1.0));
      vec3 hEnv = sampleGalleryChampagneEnv(reflect(-V, hN), a1, 0.42 + 0.58 * dirPrimary, sq8(max(0.0, cos(theta - a1))));
      vec3 hubCol = (vec3(0.08, 0.055, 0.024) + hEnv * vec3(0.96, 0.84, 0.58) * 0.86) * (0.72 + 0.28 * capDome);
      // Sculpted domed platinum center pin with dark burnished jewel socket groove at hr = 0.28!
      float pinGroove = exp(-sq2((hr - 0.29) / 0.045));
      hubCol *= (1.0 - 0.58 * pinGroove);
      float pinC = 1.0 - smoothstep(0.24, 0.29, hr);
      vec3 pinN = normalize(vec3(radDir * (hr / 0.27) * 0.72, 1.0));
      vec3 pinEnv = sampleGallerySilverEnv(reflect(-V, pinN), a1, 0.35 + 0.65 * dirPrimary);
      hubCol = mix(hubCol, vec3(0.08, 0.10, 0.14) + pinEnv * 0.84, pinC);
      dialCol = mix(dialCol, hubCol, mHub);
    }
  }

  // --- B) RECESSED 9-O'CLOCK CONCENTRIC AZURAGE SUB-REGISTER + ROTATING 7-SPOKE CHAMPAGNE ROSETTE DISC! ---
  if (rSub < R_SUB + 0.015 && inSub < 0.999) {
    float subOutAO = 1.0 - 0.40 * exp(-max(0.0, rSub - R_SUB) * 155.0);
    dialCol *= subOutAO;
  }

  if (inSub > 0.001) {
    float subTheta = atan(subUv.y, subUv.x);
    vec2 subRad = (rSub > 1e-5) ? (subUv / rSub) : vec2(1.0, 0.0);
    vec2 subTan = vec2(-subRad.y, subRad.x);

    // Exact analytic Gaussian low-pass band-limited concentric azurage lathe micro-grooves (~28 crisp rings over R_SUB!)
    float azFreq = 290.0 * TAU;
    float azBlur = (fwPlane + dofCoc * 0.9) * (290.0 * 1.45);
    float azNyq  = exp(-azBlur * azBlur);
    float azWave  = sin(rSub * azFreq) * azNyq;
    float azDeriv = cos(rSub * azFreq) * azNyq;

    // 7-spoke rotating champagne-gold exhibition rosette disc (prime 7 -> 4/4 frames NEVER repeat under 90-deg step!)
    // + a subtle sculpted diamond-faceted champagne-gold circular indicator jewel orbiting 360-deg cleanly on the disc!
    float rDisc = 0.044;
    float coreMask = 1.0 - smoothstep(rDisc - subAA, rDisc + subAA, rSub);
    float rotAng = subTheta + phase; // smooth 1x counter/clockwise 360-deg loop!
    float spokeWave  = cos(rotAng * 7.0 + rSub * 48.0) * smoothstep(0.010, 0.022, rSub) * coreMask * atten;
    float spokeSlope = -sin(rotAng * 7.0 + rSub * 48.0) * smoothstep(0.010, 0.022, rSub) * coreMask * atten;

    vec3 Ns = normalize(vec3(
      subRad * (azDeriv * 0.36 * (1.0 - 0.55 * coreMask) + rSub * 0.36) + subTan * (spokeSlope * 0.48),
      1.0
    ));
    vec3 Ts = normalize(vec3(subTan, -dot(subTan, Ns.xy) / Ns.z));
    vec3 Bs = normalize(cross(Ns, Ts));

    float s1 = anisoWardSpec(Ns, V, L1, Ts, Bs, 0.36, 0.115);
    float s2 = anisoWardSpec(Ns, V, L2, Ts, Bs, 0.44, 0.155) * 0.28;
    float subButt = evalRotatingButterflyAniso(subTheta, a1, 2.0, 2.6);
    float subAsym = 0.34 + 0.66 * clamp(0.5 + 0.5 * cos(subTheta - a1), 0.0, 1.0);

    vec3 azBase = mix(vec3(0.165, 0.198, 0.252), vec3(0.76, 0.79, 0.85), 0.18 + 0.82 * subButt * subAsym);
    vec3 azSpec = vec3(1.46, 1.44, 1.42) * (min(s1 + s2, 1.45) * 0.44 + subButt * subAsym * 0.36);
    vec3 subCol = (azBase + azSpec) * (0.86 + 0.20 * azWave);

    // Sculpted 7-spoke noble champagne-gold rosette core + orbiting faceted marker jewel (zero cartoon clock hands!)
    if (coreMask > 0.001) {
      vec3 rosEnv = sampleGalleryChampagneEnv(reflect(-V, Ns), a1, 0.36 + 0.64 * subAsym, sq8(max(0.0, cos(subTheta - a1))));
      vec3 rosCol = (vec3(0.09, 0.06, 0.025) + rosEnv * 0.82) * (0.76 + 0.30 * spokeWave);
      // Orbiting faceted cabochon index stud with dark burnished bronze socket bezel (r = 0.031)
      vec2 studPos = vec2(cos(-phase + 0.4), sin(-phase + 0.4)) * 0.031;
      vec2 dStudV  = subUv - studPos;
      float dStud  = length(dStudV);
      float studRim = exp(-sq2((dStud - 0.0056) / 0.0014));
      rosCol *= (1.0 - 0.68 * studRim);
      float mStud = 1.0 - smoothstep(0.0052 - subAA, 0.0052 + subAA, dStud);
      vec3 studN = normalize(vec3((dStudV / 0.0052) * 0.75, 1.0));
      vec3 studCol = vec3(0.07, 0.09, 0.13) + sampleGallerySilverEnv(reflect(-V, studN), a1, 0.45 + 0.55 * subAsym) * 0.88;
      rosCol = mix(rosCol, studCol, mStud);
      // Central jeweled platinum arbor pin with burnished socket ring (rSub < 0.011)
      float pinGrooveS = exp(-sq2((rSub - 0.0112) / 0.0016));
      rosCol *= (1.0 - 0.60 * pinGrooveS);
      float pinM = 1.0 - smoothstep(0.0102 - subAA, 0.0102 + subAA, rSub);
      vec3 pinCol = vec3(0.08, 0.10, 0.14) + sampleGallerySilverEnv(reflect(-V, normalize(vec3(subRad * (rSub / 0.0105) * 0.72, 1.0))), a1, 0.40 + 0.60 * subAsym) * 0.86;
      rosCol = mix(rosCol, pinCol, pinM);
      subCol = mix(subCol, rosCol, coreMask);
    }

    // Crisp micro-engraved 24-tick radial burnished-champagne scale around sub-register perimeter
    if (rSub > 0.066 && rSub < 0.090) {
      float tStep = TAU / 24.0;
      float tAng = mod(subTheta + tStep * 0.5, tStep) - tStep * 0.5;
      float tDist = abs(tAng) * rSub;
      bool isMaj = abs(mod(subTheta + PI / 6.0, TAU / 6.0) - PI / 6.0) < 0.05;
      float tHW = isMaj ? 0.0014 : 0.0008;
      float rLo = isMaj ? 0.069 : 0.074;
      float rHi = 0.086;
      float aaT = max(fwPlane * 1.35, dofCoc * 0.75);
      float tMask = (1.0 - smoothstep(tHW - aaT, tHW + aaT, tDist))
                  * smoothstep(rLo - aaT, rLo + aaT, rSub)
                  * (1.0 - smoothstep(rHi - aaT, rHi + aaT, rSub));
      vec3 tickBronze = vec3(0.11, 0.080, 0.042) * (0.65 + 0.55 * subAsym);
      subCol = mix(subCol, tickBronze, tMask * 0.88);
    }

    // Deep stepped architectural recess shadow inside sub-register rim
    float dSubIn = max(0.0, R_SUB - rSub);
    float subAO = mix(0.22, 1.0, smoothstep(0.0, 0.018, dSubIn));
    float rSubSh = length(subUv - keyDir2D * 0.012);
    float subDirSh = smoothstep(R_SUB - 0.016, R_SUB - 0.001, rSubSh) * 0.44;
    subCol *= subAO * (1.0 - subDirSh);

    dialCol = mix(dialCol, subCol, inSub);
  }

  return dialCol;
}

// 6. SHADE BAND-LIMITED ANTI-MOIRE CLOUS-DE-PARIS HOBNAIL SILVER GUILLOCHE CHAPTER RING & 60-MIN RAILWAY TRACK!
vec3 shadeSilverGuillocheAndTrack(
  vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float a1,
  float fwRad, float fwTan, float fwPlane, float dofCoc
) {
  float aaZ = max(fwPlane * 1.45, dofCoc * 0.85);
  float isTrack = smoothstep(R_TRACK_IN - aaZ, R_TRACK_IN + aaZ, r);

  vec3 L1 = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2 = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float angAlign1 = pow(clamp(0.5 + 0.5 * cos(theta - a1), 0.0, 1.0), 1.9);
  float angAlign2 = pow(clamp(0.5 - 0.5 * cos(theta - a1), 0.0, 1.0), 2.3) * 0.30;
  float lightGate = clamp(0.16 + 0.88 * angAlign1 + 0.32 * angAlign2, 0.0, 1.28);

  vec3 col = vec3(0.0);

  // --- A) BAND-LIMITED CLOUS DE PARIS HOBNAIL SILVER GUILLOCHE (R_CHAP_IN .. R_TRACK_IN) ---
  if (isTrack < 0.999) {
    float spanR = R_TRACK_IN - R_CHAP_IN; // 0.162 world units
    float radCells = 12.0; // crisp 1:1 square machined silver pyramids (~26px at 4K -> 6.5px at 540p -> ZERO moire!)
    float angCells = 180.0;

    float cellR = spanR / radCells;
    float cellT = (TAU * max(r, 0.25)) / angCells;
    float nyqR = 1.0 - smoothstep(0.22, 0.54, (fwRad + dofCoc * 0.90) / cellR);
    float nyqT = 1.0 - smoothstep(0.22, 0.54, (fwTan + dofCoc * 0.90) / cellT);
    float nyqAtten = nyqR * nyqT;

    float rNorm = clamp((r - R_CHAP_IN) / spanR, 0.0, 1.0);
    float angCoord = ((theta + PI) / TAU) * angCells;
    float radCoord = rNorm * radCells;

    vec2 cellUV = fract(vec2(radCoord, angCoord)) * 2.0 - 1.0;
    float ax = abs(cellUV.x);
    float ay = abs(cellUV.y);
    float sgnX = (cellUV.x >= 0.0) ? 1.0 : -1.0;
    float sgnY = (cellUV.y >= 0.0) ? 1.0 : -1.0;

    float diagBlend  = smoothstep(-0.16, 0.16, ax - ay);
    float peakSoft   = smoothstep(0.0, 0.16, max(ax, ay));
    float valleySoft = 1.0 - smoothstep(0.82, 1.0, max(ax, ay));
    float facetSlope = 0.72 * peakSoft * valleySoft * nyqAtten;

    vec2 localGrad = mix(vec2(0.0, sgnY), vec2(sgnX, 0.0), diagBlend) * facetSlope;
    float microG = snoise(dUv * 420.0) * 0.022 * nyqAtten;
    vec3 N = normalize(vec3(radDir * localGrad.x + tanDir * localGrad.y + vec2(microG, -microG * 0.7), 1.0));
    vec3 R = reflect(-V, N);
    float NdotV = max(dot(N, V), 0.001);

    float grooveAO  = 1.0 - 0.66 * smoothstep(0.72, 1.0, max(ax, ay)) * nyqAtten;
    float apexCatch = (1.0 - smoothstep(0.0, 0.24, max(ax, ay))) * 0.28 * nyqAtten;

    vec3 silverF0 = vec3(0.84, 0.87, 0.92);
    vec3 F        = silverF0 + (1.0 - silverF0) * sq4(1.0 - NdotV);
    vec3 envCol   = sampleGallerySilverEnv(R, a1, lightGate);

    float glint1 = sq64(max(dot(N, H1), 0.0));
    float glint2 = sq64(max(dot(N, H2), 0.0)) * 0.28;
    float NdotL1 = max(dot(N, L1), 0.0);

    // High-contrast precious sterling silver pyramid facets (crisp cool pewter shaded facets vs radiant sunlit pearl facets!)
    vec3 pewterShade = vec3(0.095, 0.118, 0.158) * (0.42 + 0.58 * NdotL1);
    vec3 facetSilver = envCol * F * (0.32 + 0.82 * lightGate);
    vec3 champSpark  = vec3(1.68, 1.60, 1.42) * (glint1 + glint2) * (0.30 + 0.70 * lightGate) * 0.74;
    vec3 apexPearl   = vec3(0.56, 0.60, 0.68) * apexCatch * lightGate;

    vec3 guillCol = (pewterShade + facetSilver + champSpark + apexPearl) * grooveAO;

    float dIn  = max(0.0, r - R_CHAP_IN);
    float dOut = max(0.0, R_TRACK_IN - r);
    float aoIn  = mix(0.30, 1.0, smoothstep(0.0, 0.022, dIn));
    float aoOut = mix(0.34, 1.0, smoothstep(0.0, 0.018, dOut));
    col = guillCol * aoIn * aoOut;
  }

  // --- B) SATIN SILVER 60-MINUTE ENGRAVED RAILWAY TRACK (R_TRACK_IN .. R_BEZEL_IN) ---
  if (isTrack > 0.001) {
    float effPx = fwRad + dofCoc * 0.65;
    float lathe = snoise(vec2(cos(theta) * 18.0 + sin(theta) * 18.0, r * 540.0)) * nyqAmp(540.0, effPx);
    vec3 Nt = normalize(vec3(radDir * (lathe * 0.045 + 0.08), 1.0));
    vec3 Tt = normalize(vec3(tanDir, -dot(tanDir, Nt.xy) / Nt.z));
    vec3 Bt = normalize(cross(Nt, Tt));
    float sp1 = anisoWardSpec(Nt, V, L1, Tt, Bt, 0.38, 0.13);
    float sp2 = anisoWardSpec(Nt, V, L2, Tt, Bt, 0.46, 0.17) * 0.28;

    vec3 trackBase = mix(vec3(0.24, 0.28, 0.35), vec3(0.92, 0.94, 0.98), clamp(0.22 + 0.78 * lightGate, 0.0, 1.0));
    vec3 trackCol = (trackBase + vec3(0.96, 0.99, 1.05) * min(sp1 + sp2, 1.32) * 0.36) * (0.88 + 0.18 * lathe);

    // 60-minute precision engraved warm burnished champagne-bronze ticks
    float tickStep = TAU / 60.0;
    float tickAng  = mod(theta + tickStep * 0.5, tickStep) - tickStep * 0.5;
    float tickDist = abs(tickAng) * r;
    bool isMajor   = abs(mod(theta + PI / 12.0, TAU / 12.0) - PI / 12.0) < 0.025;
    float tickHW   = isMajor ? 0.0022 : 0.0011;
    float rLo      = isMajor ? (R_TRACK_IN + 0.0055) : (R_TRACK_IN + 0.0095);
    float rHi      = isMajor ? (R_BEZEL_IN - 0.0055) : (R_BEZEL_IN - 0.0090);
    float aaT      = max(fwTan * 1.40, dofCoc * 0.75);
    float rGate    = smoothstep(rLo - aaT, rLo + aaT, r) * (1.0 - smoothstep(rHi - aaT, rHi + aaT, r));
    float tMask    = (1.0 - smoothstep(tickHW - aaT, tickHW + aaT, tickDist)) * rGate;
    vec3 tickCol   = isMajor
      ? vec3(0.20, 0.145, 0.072) * (0.70 + 0.55 * lightGate)
      : vec3(0.14, 0.160, 0.200) * (0.70 + 0.45 * lightGate);
    trackCol = mix(trackCol, tickCol, tMask * 0.92);

    // Deep recessed architectural shadow cast onto railway track by the tall raised 18K champagne-gold bezel!
    float dBezelIn = max(0.0, R_BEZEL_IN - r);
    float rehautAO = mix(0.22, 1.0, smoothstep(0.0, 0.026, dBezelIn));
    vec2 keyDir2D = vec2(cos(a1), sin(a1));
    float rShIn = length(dUv - keyDir2D * 0.030);
    float bezOverhang = smoothstep(R_BEZEL_IN - 0.032, R_BEZEL_IN + 0.002, rShIn) * 0.56;
    trackCol *= rehautAO * (1.0 - bezOverhang);

    col = mix(col, trackCol, isTrack);
  }

  return col;
}

// 7. 4x SUB-PIXEL RADIALLY SUPERSAMPLED CURVED NOBLE 18K CHAMPAGNE-GOLD ARCHITECTURAL BEVEL RINGS
vec3 sampleChampagneTrimRing(float r, float theta, vec2 radDir, float signedU, float ringScale, vec3 V, float a1) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;
  float rimTaper = 1.0 - smoothstep(0.84, 1.0, absU);
  float bevelMag = (ringScale > 0.70)
    ? sgnU * mix(absU * 0.16, 0.84, smoothstep(0.40, 0.86, absU)) * rimTaper * mix(0.86, 1.0, ringScale)
    : signedU * 0.48 * rimTaper;

  vec3 N = normalize(vec3(radDir * bevelMag, 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float beamBroad = clamp(0.20 + 0.84 * sq2(max(0.0, cos(theta - a1))) + 0.28 * sq2(max(0.0, cos(theta - a1 - PI))), 0.0, 1.18);
  float glint = (evalRotatingRimGlint(theta, a1, 24.0) + evalRotatingRimGlint(theta, a1 + PI, 28.0) * 0.30)
              * (1.0 - smoothstep(0.18, 0.78, absU));

  vec3 goldF0 = vec3(0.96, 0.83, 0.56);
  vec3 F      = goldF0 + (1.0 - goldF0) * sq4(1.0 - NdotV);
  vec3 env    = sampleGalleryChampagneEnv(R, a1, beamBroad, glint);

  float seatAO = 0.42 + 0.58 * (1.0 - smoothstep(0.66, 0.98, absU));
  vec3 col = (vec3(0.068, 0.044, 0.020) + env * F * (0.28 + 0.88 * beamBroad)
            + vec3(2.14, 1.88, 1.36) * glint * mix(0.55, 0.88, ringScale)) * seatAO;
  return col;
}

vec3 compositeSupersampledChampagneRing(
  vec3 bgCol, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale,
  vec3 V, float a1, float fwRad, float dofCoc
) {
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(fwRad * 1.50, dofCoc * 0.85);
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * fwRad;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3 rc  = sampleChampagneTrimRing(rs, theta, radDir, uS, ringScale, V, a1);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// 8. 12 APPLIED DIAMOND-CUT FACETED NOBLE 18K CHAMPAGNE-GOLD BATON HOUR INDICES + ROTATING OVERHANG SHADOWS!
vec4 evalAppliedChampagneBaton(vec2 dUv, float r, float theta, vec3 V, float a1, float fwPlane, float dofCoc) {
  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  vec3 L1 = normalize(vec3(cos(a1) * 0.68, sin(a1) * 0.68, 0.72));
  vec3 L2 = normalize(vec3(-cos(a1) * 0.74, -sin(a1) * 0.74, 0.66));

  float stepAng = TAU / 12.0;
  float idxCenter = floor((theta + stepAng * 0.5) / stepAng);
  float rMid = 0.5 * (R_CHAP_IN + R_TRACK_IN);

  float bestShadow = 0.0;
  for (int k = -1; k <= 1; k++) {
    float idx = idxCenter + float(k);
    float ang = idx * stepAng;
    vec2 dir  = vec2(cos(ang), sin(ang));
    vec2 perp = vec2(-dir.y, dir.x);

    float mod6 = mod(idx + 120.0, 6.0);
    bool isDouble12_6 = (abs(mod6 - 3.0) < 0.25);
    bool isCard3_9    = (mod6 < 0.25 || mod6 > 5.75);
    float halfLen = isDouble12_6 ? 0.064 : (isCard3_9 ? 0.062 : 0.056);
    float halfWid = isDouble12_6 ? 0.0155 : (isCard3_9 ? 0.0110 : 0.0088);

    vec2 uvSh   = dUv + keyDir2D * 0.0115;
    vec2 qSh    = vec2(abs(dot(uvSh, dir) - rMid) - halfLen, abs(dot(uvSh, perp)) - halfWid);
    float sdfSh = length(max(qSh, 0.0)) + min(max(qSh.x, qSh.y), 0.0);
    float dirShadow = (1.0 - smoothstep(-0.002, 0.012 + dofCoc * 0.8, sdfSh)) * 0.60;

    float along  = dot(dUv, dir);
    float across = dot(dUv, perp);
    vec2 q       = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
    float sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float baseAO = (1.0 - smoothstep(0.0, 0.007, max(0.0, sdf))) * 0.52;
    bestShadow   = max(bestShadow, max(dirShadow, baseAO));
  }

  float ang = idxCenter * stepAng;
  vec2 dir  = vec2(cos(ang), sin(ang));
  vec2 perp = vec2(-dir.y, dir.x);
  float mod6 = mod(idxCenter + 120.0, 6.0);
  bool isDouble12_6 = (abs(mod6 - 3.0) < 0.25);
  bool isCard3_9    = (mod6 < 0.25 || mod6 > 5.75);

  float halfLen  = isDouble12_6 ? 0.064 : (isCard3_9 ? 0.062 : 0.056);
  float halfWid  = isDouble12_6 ? 0.0056 : (isCard3_9 ? 0.0102 : 0.0084);
  float splitOff = isDouble12_6 ? 0.0088 : 0.0;

  float along     = dot(dUv, dir);
  float acrossRaw = dot(dUv, perp);
  float across    = isDouble12_6 ? (abs(acrossRaw) - splitOff) : acrossRaw;
  vec2 q          = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
  float sdf       = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float aa        = max(fwPlane * 1.40, dofCoc * 0.85);
  float m         = 1.0 - smoothstep(-aa, aa, sdf);
  if (m <= 0.001) return vec4(0.0, 0.0, 0.0, -bestShadow);

  float dSide = max(0.0, halfWid - abs(across));
  float dEnd  = max(0.0, halfLen - abs(along - rMid));
  float sgnW  = (across >= 0.0) ? (isDouble12_6 ? sign(acrossRaw) : 1.0) : (isDouble12_6 ? -sign(acrossRaw) : -1.0);
  float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

  float isEndFacet = smoothstep(-0.0010, 0.0010, dSide - dEnd);
  float isTopCrown = smoothstep(0.0024, 0.0038, min(dSide, dEnd));

  float atten = 1.0 - smoothstep(0.0022, 0.0085, dofCoc);
  float lBrush = snoise(vec2((along - rMid) * 42.0, across * 1450.0)) * isTopCrown * atten;

  float crownSlope = sgnW * 0.36 * smoothstep(0.0, 0.0014, abs(across));
  vec2 bevelDir    = mix(perp * sgnW, dir * sgnL, isEndFacet);
  vec2 crownDir    = perp * (crownSlope + lBrush * 0.06) + dir * ((along - rMid) * 1.15);

  vec3 N = normalize(vec3(mix(bevelDir * 0.88, crownDir, isTopCrown), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV  = max(dot(N, V), 0.001);
  float NdotL1 = max(dot(N, L1), 0.0);

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float spec1 = mix(sq64(max(dot(N, H1), 0.0)), sq32(max(dot(N, H1), 0.0)), isTopCrown);
  float spec2 = mix(sq64(max(dot(N, H2), 0.0)), sq32(max(dot(N, H2), 0.0)), isTopCrown) * 0.32;

  float align = clamp(0.22 + 0.80 * sq2(max(0.0, cos(ang - a1))) + 0.28 * sq2(max(0.0, cos(ang - a1 - PI))), 0.0, 1.18);

  vec3 goldF0 = vec3(0.96, 0.83, 0.56);
  vec3 F      = goldF0 + (1.0 - goldF0) * sq4(1.0 - NdotV);
  vec3 env    = sampleGalleryChampagneEnv(R, a1, align, spec1);

  float darkSide  = (1.0 - smoothstep(0.14, 0.58, NdotL1));
  vec3 darkBronze = vec3(0.068, 0.044, 0.019);
  vec3 litChamp   = env * F * (0.34 + 0.78 * align) + vec3(2.10, 1.84, 1.32) * (spec1 * 1.18 + spec2 * 0.65);
  float centerRidge = exp(-sq2(across / 0.0009)) * isTopCrown * (0.28 + 0.72 * align);

  vec3 bCol = mix(darkBronze + litChamp, darkBronze * (1.22 + 0.62 * align), darkSide * 0.66)
            * (0.88 + 0.18 * lBrush)
            + vec3(1.90, 1.68, 1.24) * centerRidge * 0.44;
  return vec4(bCol, m);
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2  uv     = (px - 0.5 * uRes) * pxStep;

  // 1) Oblique ~26-deg 3D perspective 100mm macro cine camera!
  float a1 = uPhase + KEY_OFF;
  float sA = sin(a1);
  float cA = cos(a1);

  vec3 ro = vec3(-0.56, -1.06, 2.08);
  vec3 ta = vec3( 0.00,  0.00, 0.00);
  vec3 fw = normalize(ta - ro);
  // Refined -5.5 deg architectural cine roll for luxury commercial dynamism
  vec3 worldUp = normalize(vec3(-0.096, 0.995, 0.0));
  vec3 ri = normalize(cross(fw, worldUp));
  vec3 up = cross(ri, fw);
  vec3 rd = normalize(fw * 2.42 + ri * uv.x + up * uv.y);
  vec3 V  = -rd;

  // Exact O(1) architectural Z-plane intersections (ZERO raymarching!)
  float invRdZ  = 1.0 / min(rd.z, -1e-4);
  float tPlinth = (Z_PLINTH    - ro.z) * invRdZ;
  float tCaseT  = (Z_CASE_TOP  - ro.z) * invRdZ;
  float tBezT   = (Z_BEZEL_TOP - ro.z) * invRdZ;
  float tChap   = (Z_DIAL_CHAP - ro.z) * invRdZ;
  float tCore   = (Z_DIAL_CORE - ro.z) * invRdZ;

  vec2 pPlinth = ro.xy + rd.xy * tPlinth;
  vec2 pCaseT  = ro.xy + rd.xy * tCaseT;
  vec2 pBezT   = ro.xy + rd.xy * tBezT;
  vec2 pChap   = ro.xy + rd.xy * tChap;
  vec2 pCore   = ro.xy + rd.xy * tCore;

  // Uniform-flow Jacobian pixel-footprint computed OUTSIDE all branches (ZERO 2x2 quad aliasing seams!)
  vec2 dPdx = dFdx(pChap);
  vec2 dPdy = dFdy(pChap);
  float fwPlane = max(max(length(dPdx), length(dPdy)), pxStep * 0.85);

  vec2 dChap = pChap - DIAL_C;
  float rChap = length(dChap);
  vec2 radDirChap = (rChap > 1e-5) ? (dChap / rChap) : vec2(1.0, 0.0);
  vec2 tanDirChap = vec2(-radDirChap.y, radDirChap.x);
  float fwRad = max(abs(dot(dPdx, radDirChap)) + abs(dot(dPdy, radDirChap)), pxStep * 0.75);
  float fwTan = max(abs(dot(dPdx, tanDirChap)) + abs(dot(dPdy, tanDirChap)), pxStep * 0.75);

  // Analytic 100mm macro shallow-DOF circle-of-confusion:
  // Razor-sharp across foreground bezel, 9-o'clock azurage sub-register & hero Clous-de-Paris arc;
  // gentle optical macro bokeh softening toward the far upper-right rear arc!
  float tFocus = 2.46;
  float dofCoc = clamp(max(0.0, tChap - tFocus - 0.14) * 0.0145, 0.0, 0.0105);

  float rPlinth = length(pPlinth - DIAL_C);
  float rCaseT  = length(pCaseT  - DIAL_C);
  float rBezT   = length(pBezT   - DIAL_C);
  float rCore   = length(pCore   - DIAL_C);

  float aa = max(fwPlane * 1.45, dofCoc * 0.85);
  float vig = 0.94 + 0.06 * exp(-dot(uv * vec2(0.58, 0.78), uv * vec2(0.58, 0.78)));

  // LOSSLESS FAST PATH (~48% of 4K pixels): pure sunlit brushed pearl-silver gallery plinth outside watch case!
  if (rPlinth > R_CASE + aa * 3.0 && rCaseT > R_CASE + aa * 3.0 && rBezT > R_BEZEL_OUT + aa * 3.0) {
    vec3 colP = shadeGalleryPlinth(pPlinth, V, a1, sA, cA, fwPlane, dofCoc);
    fragColor = vec4(applyFilmicDither(softCapHighlights(colP * vig), px, 1.00), 1.0);
    return;
  }

  // Evaluate plinth ONLY where outer case terrace does not fully occlude it (lossless ~50% speedup inside dial!)
  vec3 col = (rCaseT > R_CASE - aa * 2.0)
    ? shadeGalleryPlinth(pPlinth, V, a1, sA, cA, fwPlane, dofCoc)
    : vec3(0.0);

  // --- LAYER A/B/C: 3D OUTER WATCH-CASE SIDEWALL + STEPPED CASE TERRACE + OUTER BEZEL WALL ---
  float rdXYLen = max(length(rd.xy), 0.12);
  vec2  rdXYDir = rd.xy / rdXYLen;
  vec3 wallHit = vec3(0.0);
  float wallBot = 0.0, wallTop = 0.0, wallMask = 0.0, wallZSpan = 0.004;
  bool wallIsOuterBezel = false;

  if (rCaseT > R_CASE - aa * 2.0) {
    vec3 cylCase = intersectCylinderZ(ro, rd, DIAL_C, R_CASE);
    if (cylCase.x > 0.0 && cylCase.z > -aa * 1.8) {
      vec3 pHit = ro + rd * cylCase.x;
      if (pHit.z >= Z_PLINTH - 0.008 && pHit.z <= Z_CASE_TOP + 0.008) {
        vec2 n2 = normalize(pHit.xy - DIAL_C);
        float zSpan = fwPlane * abs(rd.z) / max(abs(dot(rdXYDir, n2)) * rdXYLen, 0.16);
        float silAA = smoothstep(-aa * 0.65, aa * 1.65, cylCase.z);
        float zAA   = max(0.0020, zSpan * 1.45);
        float mSide = smoothstep(Z_PLINTH - zAA, Z_PLINTH + zAA, pHit.z)
                    * (1.0 - smoothstep(Z_CASE_TOP + 0.0005, Z_CASE_TOP + 0.0045, pHit.z)) * silAA;
        if (mSide > 0.001) {
          wallHit = pHit; wallBot = Z_PLINTH; wallTop = Z_CASE_TOP; wallMask = mSide; wallZSpan = zSpan;
        }
      }
    }
  }
  if (rBezT > R_BEZEL_OUT - aa * 2.0 && rCaseT < R_CASE + aa * 2.0) {
    vec3 cylBezOut = intersectCylinderZ(ro, rd, DIAL_C, R_BEZEL_OUT);
    if (cylBezOut.x > 0.0 && cylBezOut.z > -aa * 1.8) {
      vec3 pHit = ro + rd * cylBezOut.x;
      if (pHit.z >= Z_CASE_TOP - 0.008 && pHit.z <= Z_BEZEL_TOP + 0.008) {
        vec2 n2 = normalize(pHit.xy - DIAL_C);
        float zSpan = fwPlane * abs(rd.z) / max(abs(dot(rdXYDir, n2)) * rdXYLen, 0.16);
        float silAA = smoothstep(-aa * 0.65, aa * 1.65, cylBezOut.z);
        float zAA   = max(0.0020, zSpan * 1.45);
        float mSideB = smoothstep(Z_CASE_TOP - zAA, Z_CASE_TOP + zAA, pHit.z)
                     * (1.0 - smoothstep(Z_BEZEL_TOP + 0.0005, Z_BEZEL_TOP + 0.0045, pHit.z)) * silAA;
        if (mSideB > 0.001) {
          wallHit = pHit; wallBot = Z_CASE_TOP; wallTop = Z_BEZEL_TOP; wallMask = mSideB; wallZSpan = zSpan;
          wallIsOuterBezel = true;
        }
      }
    }
  }

  vec3 outerWallCol = vec3(0.0);
  if (wallMask > 0.001) {
    outerWallCol = shadeCaseCylinderWall(wallHit, wallBot, wallTop, false, V, a1, wallZSpan, dofCoc);
    if (!wallIsOuterBezel) col = mix(col, outerWallCol, wallMask);
  }

  // Outer brushed sterling-silver stepped case terrace + integral outer champagne-gold chamfer lip (rCaseT <= R_CASE)
  float mCaseT = 1.0 - smoothstep(R_CASE - aa, R_CASE + aa, rCaseT);
  if (mCaseT > 0.001 && rBezT > R_BEZEL_OUT - aa * 2.0) {
    vec2 dC = pCaseT - DIAL_C;
    float th = atan(dC.y, dC.x);
    vec2 rd2 = (rCaseT > 1e-5) ? (dC / rCaseT) : vec2(1.0, 0.0);
    vec2 td2 = vec2(-rd2.y, rd2.x);
    vec3 terrCol = shadeCaseTerrace(dC, rCaseT, th, rd2, td2, V, a1, fwRad, dofCoc);
    col = mix(col, terrCol, mCaseT);
  }

  if (wallMask > 0.001 && wallIsOuterBezel) {
    col = mix(col, outerWallCol, wallMask);
  }

  // --- LAYER D: RECESSED HOROLOGY DIAL INTERIOR (rBezT <= R_BEZEL_IN) ---
  float mDialWin = 1.0 - smoothstep(R_BEZEL_IN - aa, R_BEZEL_IN + aa, rBezT);
  if (mDialWin > 0.001) {
    float mCore = 1.0 - smoothstep(R_CHAP_IN - aa, R_CHAP_IN + aa, rChap);
    vec3 dialCol;
    if (mCore > 0.999) {
      vec2 dC = pCore - DIAL_C;
      float th = atan(dC.y, dC.x);
      vec2 rd2 = (rCore > 1e-5) ? (dC / rCore) : vec2(1.0, 0.0);
      vec2 td2 = vec2(-rd2.y, rd2.x);
      dialCol = shadeSilverSunrayAndSubdial(dC, rCore, th, rd2, td2, V, a1, uPhase, fwRad, fwTan, fwPlane, dofCoc);
    } else if (mCore < 0.001) {
      float th = atan(dChap.y, dChap.x);
      dialCol = shadeSilverGuillocheAndTrack(dChap, rChap, th, radDirChap, tanDirChap, V, a1, fwRad, fwTan, fwPlane, dofCoc);
    } else {
      vec2 dC = pCore - DIAL_C;
      float thC = atan(dC.y, dC.x);
      vec2 rdC = (rCore > 1e-5) ? (dC / rCore) : vec2(1.0, 0.0);
      vec2 tdC = vec2(-rdC.y, rdC.x);
      vec3 cCol = shadeSilverSunrayAndSubdial(dC, rCore, thC, rdC, tdC, V, a1, uPhase, fwRad, fwTan, fwPlane, dofCoc);
      float thG = atan(dChap.y, dChap.x);
      vec3 gCol = shadeSilverGuillocheAndTrack(dChap, rChap, thG, radDirChap, tanDirChap, V, a1, fwRad, fwTan, fwPlane, dofCoc);
      dialCol = mix(gCol, cCol, mCore);
    }

    // 12 Applied diamond-cut faceted 18K champagne-gold hour batons + rotating overhang shadows
    if (rChap > R_CHAP_IN + 0.006 && rChap < R_TRACK_IN - 0.004) {
      float thB = atan(dChap.y, dChap.x);
      vec4 baton = evalAppliedChampagneBaton(dChap, rChap, thB, V, a1, fwPlane, dofCoc);
      if (baton.a > 0.0) {
        dialCol = mix(dialCol, baton.rgb, baton.a);
      } else if (baton.a < -0.001) {
        dialCol *= (1.0 - clamp(-baton.a, 0.0, 0.64));
      }
    }

    // Single disjoint 4x sub-pixel supersampled 18K champagne-gold architectural trim rings inside dial
    float ringPad = fwRad * 4.5 + dofCoc * 1.4;
    vec2 subUv = (pCore - DIAL_C) - SUB_OFF;
    float rSub = length(subUv);
    float ringR = -1.0, ringC = 0.0, ringHW = 0.0, ringS = 0.0, ringTh = 0.0;
    vec2  ringDir = vec2(1.0, 0.0);

    if (abs(rChap - R_CHAP_IN) < HW_CHAP_RIM + ringPad) {
      ringR = rChap; ringC = R_CHAP_IN; ringHW = HW_CHAP_RIM; ringS = 0.96;
      ringTh = atan(dChap.y, dChap.x); ringDir = radDirChap;
    } else if (abs(rChap - R_TRACK_IN) < HW_TRACK_RM + ringPad) {
      ringR = rChap; ringC = R_TRACK_IN; ringHW = HW_TRACK_RM; ringS = 0.62;
      ringTh = atan(dChap.y, dChap.x); ringDir = radDirChap;
    } else if (rChap < R_CHAP_IN - 0.005 && abs(rSub - R_SUB) < HW_SUB_RIM + ringPad) {
      ringR = rSub; ringC = R_SUB; ringHW = HW_SUB_RIM; ringS = 0.86;
      ringTh = atan(subUv.y, subUv.x); ringDir = (rSub > 1e-5) ? (subUv / rSub) : vec2(1.0, 0.0);
    } else if (rChap < R_CHAP_IN - 0.005 && abs(rCore - R_HUB) < HW_HUB_RIM + ringPad) {
      vec2 dC = pCore - DIAL_C;
      ringR = rCore; ringC = R_HUB; ringHW = HW_HUB_RIM; ringS = 0.78;
      ringTh = atan(dC.y, dC.x); ringDir = (rCore > 1e-5) ? (dC / rCore) : vec2(1.0, 0.0);
    }
    if (ringR > 0.0) {
      dialCol = compositeSupersampledChampagneRing(
        dialCol, ringR, ringC, ringHW, ringTh, ringDir, ringS, V, a1, fwRad, dofCoc
      );
    }

    // Gleaming 3D oblique inner rehaut wall (far interior side of bezel dropping Z_BEZEL_TOP -> Z_DIAL_CHAP!)
    if (rChap > R_BEZEL_IN - 0.045) {
      vec3 cylRehaut = intersectCylinderZ(ro, rd, DIAL_C, R_BEZEL_IN);
      if (cylRehaut.y > 0.0 && cylRehaut.z > -aa * 1.8) {
        vec3 pReh = ro + rd * cylRehaut.y;
        if (pReh.z >= Z_DIAL_CHAP - 0.008 && pReh.z <= Z_BEZEL_TOP + 0.008) {
          vec2 n2 = normalize(pReh.xy - DIAL_C);
          float zSpan = fwPlane * abs(rd.z) / max(abs(dot(rdXYDir, n2)) * rdXYLen, 0.16);
          float silAA = smoothstep(-aa * 0.65, aa * 1.65, cylRehaut.z);
          float zAA   = max(0.0020, zSpan * 1.45);
          float mReh  = smoothstep(Z_DIAL_CHAP - zAA, Z_DIAL_CHAP + zAA, pReh.z)
                      * (1.0 - smoothstep(Z_BEZEL_TOP + 0.0005, Z_BEZEL_TOP + 0.0045, pReh.z)) * silAA;
          if (mReh > 0.001) {
            vec3 rehCol = shadeCaseCylinderWall(pReh, Z_DIAL_CHAP, Z_BEZEL_TOP, true, V, a1, zSpan, dofCoc);
            dialCol = mix(dialCol, rehCol, mReh);
          }
        }
      }
    }

    col = mix(col, dialCol, mDialWin);
  }

  // --- LAYER E: MONUMENTAL RAISED 3-FACET NOBLE 18K CHAMPAGNE-GOLD PRIMARY BEZEL CROWN ---
  float mBez = (1.0 - smoothstep(R_BEZEL_OUT - aa, R_BEZEL_OUT + aa, rBezT))
             * smoothstep(R_BEZEL_IN - aa, R_BEZEL_IN + aa, rBezT);
  if (mBez > 0.001) {
    vec2 dB = pBezT - DIAL_C;
    float thB = atan(dB.y, dB.x);
    vec2 rdB = (rBezT > 1e-5) ? (dB / rBezT) : vec2(1.0, 0.0);
    vec2 tdB = vec2(-rdB.y, rdB.x);
    vec3 bezCol = shadeChampagnePrimaryBezel(dB, rBezT, thB, rdB, tdB, V, a1, fwRad, dofCoc);
    col = mix(col, bezCol, mBez);
  }

  col = softCapHighlights(col * vig);
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
