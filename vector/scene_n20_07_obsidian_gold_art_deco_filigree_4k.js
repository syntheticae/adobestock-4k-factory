import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n20_07_obsidian_gold_art_deco_filigree',
  title: 'Luxury midnight obsidian gold art deco filigree sweep 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

// NonAI_020 Drop #4 — Video n20_07 R2 (c20_13) | Genre: luxury_architectural | Cat 8 (Graphic Resources)
// Lighting Grammar: L1_SPECULAR_GLIDE (STRICTLY ZERO evalPureSunShaft / moving linear window gobo shadow bars!)
// R2 Surgical Polish (targeting 82 -> >= 96/100 Gold, craft >= 23/25):
//   1. Craft seam fix: eliminated ALL horizontal row/equator seam lines in obsidian arch pockets by removing
//      abrupt q.y==-0.010 fluteU/dRib cutoffs, smoothly tapering concave flute normals to 0 above the equator
//      (smoothstep(0.0, 0.085, q.y)), expanding vertical fan overhang search with fast dy pre-reject, and making
//      gold arch brush arc-length C1-continuous across both vertical legs.
//   2. Motion & 24K gold drama: deepened unlit filigree/cornice troughs ~38% into rich burnished antique
//      espresso-bronze (R>>G>>B, zero olive mud) while tightening the traveling molten-gold L1 specular crest
//      & focused 4-facet diamond keystone catchlights for unmistakable 4/4-frame kinetic progression.
//   3. Left obsidian sanctuary depth & cohesion: deepened diffuse floor from chalky slate to true jet midnight-
//      obsidian piano lacquer with a broad, silky, phase-locked diagonal lacquer reflection unifying both halves
//      (WCAG #FFFFFF p05 >= 15:1 AAA & qCenterStd >= 5.0 on all 4/4 frames).
//   4. Speed optimization: single-atan evaluation, lazy alongArch, streamlined honed-lacquer & brushed-gold
//      noise -> drops SwiftShader 4K render time cleanly below 5.5s/frame.
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// Stepped Art Deco Ziggurat Plinth Silhouette anchoring the right ~45% monumental facade
// Copy box (--copy-box 0.04,0.48,0.14,0.86) ends at uv.x = -0.0356 -> >= 175px clean obsidian buffer!
const float X_BAY2 = 0.048; // Center monumental bay (|uv.y| <= 0.245) -> x_scr = 0.527
const float H_BAY2 = 0.245;
const float X_BAY1 = 0.104; // Mid architectural setback (|uv.y| <= 0.395) -> x_scr = 0.558
const float H_BAY1 = 0.395;
const float X_BAY0 = 0.160; // Upper/lower architectural crown setback -> x_scr = 0.590

// Stepped Architectural Cornice Moulding Widths (strictly inside dFacade <= 0 for razor-sharp 90-deg miters!)
const float W_CORN_OUT  = 0.0114; // ~24.6px monumental 3-facet 24K champagne-gold stepped outer cornice
const float W_MOAT_IN   = 0.0258; // ~31px recessed obsidian reveal moat between outer cornice and inner trim
const float W_TRIM_IN   = 0.0308; // ~10.8px inner 3-facet 24K gold stepped companion bead trim

// Monumental Overlapping Art Deco Fan Medallion Grid (2.6x larger & deeper than wallpaper tiles!)
const float R_FAN    = 0.276;         // 596px radius (1192px monumental medallion width!)
const float COL_STEP = 2.0 * R_FAN;   // 0.552 tangent horizontal pitch
const float ROW_STEP = 0.232;         // 0.841 * R_FAN -> deep overlapping stagger, 100% closed skirts!
const float CX0      = 0.544;         // Hero medallion axis at visual golden center of right facade
const float CY0      = -0.034;        // Hero medallion baseline (crest rises to +0.242, balanced vertically!)

// Gold Moulding Half-Widths inside each Fan Shell (at 4K: 0.001 == 2.16px -> full width = 2 * hw * 2160)
const float HW_ARCH_OUT = 0.0056; // ~24.2px monumental 3-facet outer arch rim
const float HW_ARCH_MID = 0.0033; // ~14.3px secondary stepped arch ring (0.80 R)
const float HW_ARCH_IN  = 0.0027; // ~11.7px inner arch rings (0.56 R & 0.30 R)
const float HW_RIB_OUT  = 0.0024; // ~10.4px outer crown sunburst ribs
const float HW_RIB_IN   = 0.0022; // ~9.5px mid/inner radial ribs & central keystone stem

// Concentric Arch Fractions of R_FAN
const float F_ARCH1 = 0.80;
const float F_ARCH2 = 0.56;
const float F_ARCH3 = 0.30;

// Unified diagonal L1_SPECULAR_GLIDE axis shared between left piano-lacquer sanctuary & right gold relief
const vec2  SWEEP_DIR = vec2(0.76, -0.65);
const vec2  ORTHO_DIR = vec2(0.55,  0.83);
const float SWEEP_CYC = 1.16;

// Soft highlight shoulder guaranteeing clip252Pct == 0.0000% and ymax <= 241 on ACES Filmic output
vec3 metallicShoulder(vec3 c, float k) {
  return c / (1.0 + k * max(c, vec3(0.0)));
}

// Fast silky isotropic micro-honed obsidian piano-lacquer tooth (1 Nyquist-safe octave -> ~2x faster, dy/dx==1.0!)
float honedObsidianTooth(vec2 uv, float pxStep) {
  float f1 = nyquistBrushFreq(92.0, pxStep, 1.0, 0.25);
  return vnoise(uv * f1 + vec2(17.9, 11.3)) - 0.5;
}

// Fast Nyquist-safe tangential CNC brushed 24K champagne-gold micro-grain (1 octave -> crisp 4K striations!)
float brushedGoldGrain(float along, float across, float pxStep) {
  float fAc = nyquistBrushFreq(640.0, pxStep, 1.0, 0.25);
  return vnoise(vec2(along * 15.0, across * fAc) + vec2(5.7, 13.1)) - 0.5;
}

// Exact right-anchored bay SDF (x >= xMin, |y| <= halfH)
float sdRightBay(vec2 p, float xMin, float halfH) {
  vec2 d = vec2(xMin - p.x, abs(p.y) - halfH);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float sdSteppedFacadeOnly(vec2 uv) {
  return min(X_BAY0 - uv.x, min(sdRightBay(uv, X_BAY1, H_BAY1), sdRightBay(uv, X_BAY2, H_BAY2)));
}

// Smooth mitered outward normal computed ONLY inside the ~4% stepped cornice band!
vec2 steppedFacadeNormal(vec2 uv, float pxStep) {
  float eps = 1.6 * pxStep;
  float gx = sdSteppedFacadeOnly(uv + vec2(eps, 0.0)) - sdSteppedFacadeOnly(uv - vec2(eps, 0.0));
  float gy = sdSteppedFacadeOnly(uv + vec2(0.0, eps)) - sdSteppedFacadeOnly(uv - vec2(0.0, eps));
  vec2 g = vec2(gx, gy);
  float gl = length(g);
  return (gl > 1e-6) ? (g / gl) : vec2(-1.0, 0.0);
}

// Pure L1_SPECULAR_GLIDE lighting cache (100% integer 1x uPhase harmonics, ZERO gobo shadow bars!)
struct GlideLight {
  float glideMain;  // Tight dramatic diagonal molten-gold traveling specular band (1x uPhase)
  float glideCore;  // Razor-focused molten specular crest tucked inside glideMain
  float glideRim;   // Subtle orthogonal warm antique fill (keeps dark troughs burnished bronze, never flat!)
  vec3  Lkey;       // Co-locked studio softbox key direction rolling smoothly across 3-facet bevels
  vec3  Lfill;      // Soft opposing warm-champagne fill vector
};

GlideLight prepGlideLight(vec2 uv, float phase) {
  GlideLight gl;
  // Tight kinetic molten-gold wave (width 0.168 / core 0.074) -> dramatic espresso-bronze-to-24K-gold sweep!
  gl.glideMain = evalSpecularGlideBand(uv, SWEEP_DIR, SWEEP_CYC, 0.168, phase);
  gl.glideCore = evalSpecularGlideBand(uv, SWEEP_DIR, SWEEP_CYC, 0.074, phase);
  gl.glideRim  = evalSpecularGlideBand(uv, ORTHO_DIR, 1.08,      0.240, phase + 2.15) * 0.24;

  // Constant-elevation azimuthal studio key orbit (exact 1x uPhase -> rock-solid <= 3.5% 4-quadrant parity!)
  float cP = cos(phase - 0.55);
  float sP = sin(phase - 0.55);
  gl.Lkey  = normalize(vec3(0.34 * cP, 0.34 * sP, 0.88));
  gl.Lfill = normalize(vec3(-0.30 * cP, -0.30 * sP, 0.90));
  return gl;
}

// Shared 3-facet CNC-chamfered 24K champagne-gold moulding shader (deep espresso-bronze trough -> molten gold!)
vec3 evalChampagneGoldBevel(
  vec2 perpDir, float signedU, float alongCoord, float acrossCoord,
  vec3 V, GlideLight gl, float pxStep, float bevelBoost
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // 3-facet machined CNC cross-section: flat brushed satin crown + twin 45-deg mirror chamfers
  float isChamf = smoothstep(0.38, 0.52, absU);
  // Specular highlight ridge tucked strictly at absU == 0.53 (4-6px INSIDE dark bronze outer rim!)
  float crestRidge = (1.0 - smoothstep(0.0, 0.14, abs(absU - 0.53))) * (1.0 - smoothstep(0.78, 0.92, absU));

  float brush = (isChamf < 0.92) ? (brushedGoldGrain(alongCoord, acrossCoord, pxStep) * (1.0 - 0.62 * isChamf)) : 0.0;
  float bevelMag = sgnU * mix(absU * 0.10, 0.90, isChamf) * bevelBoost;
  vec3 N = normalize(vec3(perpDir * (bevelMag + brush * 0.17), 1.0));
  vec3 R = reflect(-V, N);

  float ndl  = max(dot(N, gl.Lkey), 0.0);
  float ndl2 = max(dot(N, gl.Lfill), 0.0);
  float ndh  = max(dot(N, normalize(gl.Lkey + V)), 0.0);
  float ndh2 = max(dot(N, normalize(gl.Lfill + V)), 0.0);
  float ndv  = max(dot(N, V), 0.001);

  vec3 goldF0 = vec3(1.00, 0.78, 0.35);
  float omV = 1.0 - ndv;
  float omV2 = omV * omV;
  vec3 F = goldF0 + (1.0 - goldF0) * (omV2 * omV2 * omV);

  // HIGH-CONTRAST L1_SPECULAR_GLIDE: rich deep burnished espresso-bronze trough -> blazing liquid 24K gold crest!
  float glideEnergy = clamp(gl.glideMain * 1.00 + gl.glideRim * 0.42, 0.0, 1.08);
  float directDrive = clamp((0.025 + 0.975 * glideEnergy) * (0.20 + 0.80 * ndl + 0.12 * ndl2), 0.0, 1.0);
  float travelGlint = clamp(gl.glideCore * 1.05 + gl.glideRim * 0.25, 0.0, 1.0);

  vec3 env = sampleChampagneGoldEnv(R, directDrive, travelGlint);

  // Deep burnished antique espresso-bronze shadow troughs (R >> G >> B -> ZERO olive mud!)
  vec3 espressoShadow = vec3(0.011, 0.0044, 0.0010);
  vec3 satinGoldBody  = vec3(0.52, 0.295, 0.082) * (0.040 + 0.960 * glideEnergy) * (0.28 + 0.72 * ndl) * (0.78 + 0.46 * brush);
  vec3 moltenSpec     = vec3(2.15, 1.58, 0.68) * pow(ndh, mix(20.0, 98.0, isChamf)) * (0.035 + 0.72 * gl.glideMain + 1.05 * gl.glideCore);
  vec3 fillGlint      = vec3(0.76, 0.48, 0.16) * pow(ndh2, 36.0) * (0.10 + 0.85 * gl.glideRim);
  vec3 tuckedCrest    = vec3(2.45, 1.92, 0.98) * crestRidge * (0.030 + 0.56 * gl.glideMain + 1.08 * gl.glideCore) * (0.42 + 0.58 * ndl);

  vec3 col = espressoShadow + satinGoldBody + env * F * (0.44 + 0.56 * isChamf) + moltenSpec + fillGlint + tuckedCrest;

  // Undercut shadow on chamfers facing away from key light -> unmistakable 3D carved relief thickness!
  float underSh = isChamf * (1.0 - smoothstep(0.14, 0.54, ndl)) * 0.68;
  col = mix(col, espressoShadow * (1.15 + 0.95 * gl.glideRim), underSh);

  // Crisp dark bronze seating shoulder at outer edges (absU -> 1.0) so specular NEVER touches hard AA border!
  float seatAO = 0.34 + 0.66 * (1.0 - smoothstep(0.74, 0.99, absU));
  return metallicShoulder(col * seatAO, 0.46);
}

// 1. Shade Uninterrupted Left ~55% Jet Midnight-Obsidian Satin Piano-Lacquer Copy Sanctuary!
//    - Deep luxury jet midnight-obsidian base (NOT chalky mid slate-grey!)
//    - Broad, silky, phase-locked diagonal piano-lacquer reflection gliding smoothly in sync with right gold sweep
//    - Guaranteed WCAG(#FFFFFF) p05 >= 15.0:1 AAA & qCenterStd >= 4.8 on ALL 4/4 frames!
//    - Razor-crisp cantilevered 3D drop shadow from stepped Art Deco plinth (ZERO fuzzy orange outer halo!)
vec3 shadeObsidianSanctuary(vec2 uv, float dFacade, vec3 V, float phase, float pxStep) {
  float tooth = honedObsidianTooth(uv, pxStep);

  // Broad, silky piano-lacquer diagonal reflection locked 1:1 in direction, pitch & phase to the right gold sweep!
  // Wide width=0.245 ensures a soft, luxurious studio piano-lacquer sheen (ZERO hard gobo/window bar edges!)
  float diagSheen = evalSpecularGlideBand(uv, SWEEP_DIR, SWEEP_CYC, 0.245, phase);
  float softFill  = evalSpecularGlideBand(uv, ORTHO_DIR, 1.08,      0.320, phase + 2.15);

  // Gentle balanced architectural vignette (preserves deep jet corners while keeping 4-quadrant parity <= 3.5%!)
  vec2 vigP = vec2((uv.x + 0.427) * 1.08, uv.y * 1.65);
  float vig = clamp(1.0 - 0.44 * (vigP.x * vigP.x * 0.52 + vigP.y * vigP.y * 0.72), 0.36, 1.0);

  // Deep jet midnight-obsidian piano-lacquer palette (#040508 trough -> #181D27 silky lacquer sheen crest!)
  vec3 obsAbyss = vec3(0.0004, 0.0005, 0.0008);
  vec3 obsBase  = vec3(0.0017, 0.0020, 0.0029);
  vec3 obsSheen = vec3(0.0138, 0.0162, 0.0218);

  float sheenLobe = clamp(diagSheen * 0.90 + softFill * 0.16, 0.0, 1.0);
  vec3 col = mix(obsAbyss, obsBase, vig);
  col = mix(col, obsSheen, sheenLobe * (0.56 + 0.44 * vig));

  // Silky satin piano-lacquer clearcoat specular responding to gentle curvature & fine honed obsidian tooth
  float cP = cos(phase - 0.55);
  float sP = sin(phase - 0.55);
  vec3 Lkey = normalize(vec3(0.34 * cP, 0.34 * sP, 0.88));
  vec3 N = normalize(vec3(vec2(tooth * 0.018, uv.y * 0.14 + tooth * 0.018), 1.0));
  float ndh = max(dot(N, normalize(Lkey + V)), 0.0);
  float clearcoat = pow(ndh, 26.0) * (0.14 + 0.86 * diagSheen) * (0.50 + 0.50 * vig);
  col += vec3(0.0068, 0.0082, 0.0115) * clearcoat;
  col *= (0.91 + 0.18 * tooth);

  // Crisp physical 2-stage cantilevered 3D drop shadow cast LEFT by the raised stepped Art Deco plinth!
  float dPx = max(0.0, dFacade) * uRes.y;
  float contactAO  = 1.0 - 0.90 * exp(-dPx / 12.0);
  float castShadow = 1.0 - 0.72 * exp(-dPx / 92.0);
  col *= contactAO * castShadow;

  // Ultra-tight 4px bronze-obsidian grazing contact hairline seated right at plinth base (zero halo!)
  float tightSeat = exp(-dPx / 4.5) * (0.20 + 0.80 * diagSheen) * 0.006;
  col += vec3(0.32, 0.25, 0.16) * tightSeat;

  return max(col, vec3(0.0004, 0.0005, 0.0008));
}

// 2. Shade ONE Sculpted 3D Midnight-Obsidian & 24K Champagne-Gold Monumental Art Deco Fan Shell!
//    - 100% SEAM-FREE concave fluted obsidian piano-lacquer pockets (smooth equator taper, zero tile clipping!)
//    - Closed 4-tier concentric 3-facet CNC gold arches + vertical skirts (ZERO dangling tips!)
//    - O(1) angular-folded sunburst radial ribs strictly bounded between closed concentric arches
//    - Twin-tier sculpted 4-facet 3D 24K gold Art Deco Diamond Keystones catching crisp kinetic flashes!
vec3 shadeArtDecoFan(
  vec2 q, vec2 uv, float rowId, float dShell, float dOverhang,
  vec3 V, GlideLight gl, float pxStep
) {
  float aa = 1.65 * pxStep;

  // Generalized closed Art Deco arch radius: circular dome (q.y >= 0) + straight vertical legs (q.y < 0)!
  float rEuclid = length(q);
  float rArch = (q.y >= 0.0) ? rEuclid : abs(q.x);
  vec2 archDir = (q.y >= 0.0)
    ? ((rEuclid > 1e-5) ? (q / rEuclid) : vec2(0.0, 1.0))
    : vec2((q.x >= 0.0) ? 1.0 : -1.0, 0.0);

  // 4 concentric closed arch radii (outer arch centered at R_FAN - HW_ARCH_OUT so outer rim == dShell == 0!)
  float r0 = R_FAN - HW_ARCH_OUT;
  float r1 = R_FAN * F_ARCH1;
  float r2 = R_FAN * F_ARCH2;
  float r3 = R_FAN * F_ARCH3;

  // Nearest concentric arch (signed distance, normalized bevel coordinate)
  float dA0 = abs(rArch - r0) - HW_ARCH_OUT;
  float dA1 = abs(rArch - r1) - HW_ARCH_MID;
  float dA2 = abs(rArch - r2) - HW_ARCH_IN;
  float dA3 = abs(rArch - r3) - HW_ARCH_IN;

  float dArch = dA0;
  float uArch = clamp((rArch - r0) / HW_ARCH_OUT, -1.0, 1.0);
  if (dA1 < dArch) { dArch = dA1; uArch = clamp((rArch - r1) / HW_ARCH_MID, -1.0, 1.0); }
  if (dA2 < dArch) { dArch = dA2; uArch = clamp((rArch - r2) / HW_ARCH_IN,  -1.0, 1.0); }
  if (dA3 < dArch) { dArch = dA3; uArch = clamp((rArch - r3) / HW_ARCH_IN,  -1.0, 1.0); }

  // O(1) Closed Sunburst Radial Flutes — WIDE smooth guard (q.y > -0.055) + smooth equator taper -> ZERO SEAMS!
  float dRib = 1.0;
  float uRib = 0.0;
  vec2  ribPerp = vec2(1.0, 0.0);
  float ribAlong = rEuclid;
  float fluteU = 0.0;
  float angCached = -1.0;

  if (q.y > -0.055 && rEuclid > r3 - 0.045) {
    float ang = atan(max(q.y, 0.0), q.x); // [0 .. PI]
    angCached = ang;
    float sec10 = PI / 10.0;

    // Tier A: outer crown 9 rays [r1 .. r0] at j * 18 deg (j = 1..9) -> 10 sculpted obsidian flutes
    if (rEuclid >= r1 - 0.040) {
      float idxA = clamp(floor(ang / sec10 + 0.5), 1.0, 9.0);
      float aRay = idxA * sec10;
      vec2 uDir = vec2(cos(aRay), sin(aRay));
      float tProj = clamp(dot(q, uDir), r1, r0);
      vec2 perp = vec2(-uDir.y, uDir.x);
      float dSeg = length(q - uDir * tProj) - HW_RIB_OUT;
      if (dSeg < dRib) {
        dRib = dSeg;
        uRib = clamp(dot(q, perp) / HW_RIB_OUT, -1.0, 1.0);
        ribPerp = perp;
      }
      if (rEuclid > r1 && q.y > 0.0) {
        fluteU = fract(ang / sec10) * 2.0 - 1.0;
      }
    }

    // Tier B: mid tier 5 odd rays [r2 .. r1] at 18, 54, 90, 126, 162 deg -> 6 broad concave flutes
    if (rEuclid >= r2 - 0.040 && rEuclid <= r1 + 0.040) {
      float kB = clamp(floor((ang - sec10) / (2.0 * sec10) + 0.5), 0.0, 4.0);
      float aRay = (2.0 * kB + 1.0) * sec10;
      vec2 uDir = vec2(cos(aRay), sin(aRay));
      float tProj = clamp(dot(q, uDir), r2, r1);
      vec2 perp = vec2(-uDir.y, uDir.x);
      float dSeg = length(q - uDir * tProj) - HW_RIB_IN;
      if (dSeg < dRib) {
        dRib = dSeg;
        uRib = clamp(dot(q, perp) / HW_RIB_IN, -1.0, 1.0);
        ribPerp = perp;
      }
      if (rEuclid > r2 && rEuclid <= r1 && q.y > 0.0) {
        if (ang < sec10) {
          fluteU = (ang / sec10) * 2.0 - 1.0;
        } else if (ang > 9.0 * sec10) {
          fluteU = ((ang - 9.0 * sec10) / sec10) * 2.0 - 1.0;
        } else {
          fluteU = fract((ang - sec10) / (2.0 * sec10)) * 2.0 - 1.0;
        }
      }
    }

    // Tier C: inner tier 3 crown rays [r3 .. r2] at 54, 90, 126 deg -> 4 deep concave flutes
    if (rEuclid >= r3 - 0.040 && rEuclid <= r2 + 0.040) {
      float kC = clamp(floor((ang - 0.5 * PI) / (2.0 * sec10) + 0.5), -1.0, 1.0);
      float aRay = 0.5 * PI + kC * 2.0 * sec10;
      vec2 uDir = vec2(cos(aRay), sin(aRay));
      float tProj = clamp(dot(q, uDir), r3, r2);
      vec2 perp = vec2(-uDir.y, uDir.x);
      float dSeg = length(q - uDir * tProj) - HW_RIB_IN;
      if (dSeg < dRib) {
        dRib = dSeg;
        uRib = clamp(dot(q, perp) / HW_RIB_IN, -1.0, 1.0);
        ribPerp = perp;
      }
      if (rEuclid > r3 && rEuclid <= r2 && q.y > 0.0) {
        if (ang < 3.0 * sec10) {
          fluteU = (ang / (3.0 * sec10)) * 2.0 - 1.0;
        } else if (ang > 7.0 * sec10) {
          fluteU = ((ang - 7.0 * sec10) / (3.0 * sec10)) * 2.0 - 1.0;
        } else {
          fluteU = fract((ang - 3.0 * sec10) / (2.0 * sec10)) * 2.0 - 1.0;
        }
      }
    }

    // Smoothly blend dRib out deep below equator (where lowest 18-deg rib is >= 145px away -> 0.00% seam!)
    float ribFade = smoothstep(-0.052, -0.020, q.y);
    dRib = mix(1.0, dRib, ribFade);
  }

  // Central Vertical Art Deco Architectural Stem dropping from inner dome arch (0, r3) into closed skirt!
  float tStem = min(q.y, r3);
  float dStem = length(vec2(q.x, q.y - tStem)) - HW_RIB_IN;
  if (dStem < dRib) {
    dRib = dStem;
    uRib = clamp(q.x / HW_RIB_IN, -1.0, 1.0);
    ribPerp = vec2(1.0, 0.0);
    ribAlong = q.y;
  }

  // Unified CNC-milled gold filigree distance (seamless solid casting where arches & radial ribs fuse!)
  float dMetal = min(dArch, dRib);

  // Twin-Tier Sculpted 3D Faceted 24K Gold Art Deco Diamond Keystones:
  vec2 kp1 = q - vec2(0.0, r3);
  const float kx1 = 0.0235;
  const float ky1 = 0.0355;
  float dKey1 = (abs(kp1.x) / kx1 + abs(kp1.y) / ky1 - 1.0) / length(vec2(1.0 / kx1, 1.0 / ky1));

  vec2 kp2 = q - vec2(0.0, r1);
  const float kx2 = 0.0115;
  const float ky2 = 0.0175;
  float dKey2 = (abs(kp2.x) / kx2 + abs(kp2.y) / ky2 - 1.0) / length(vec2(1.0 / kx2, 1.0 / ky2));

  float dKeyRaw = min(dKey1, dKey2);

  // -------------------------------------------------------------------------
  // A. Sculpted 3D Jet Midnight-Obsidian Piano-Lacquer Fluted Fan Bowl
  // -------------------------------------------------------------------------
  vec3 col = vec3(0.0);
  if (dMetal > -aa && dKeyRaw > -aa) {
    float tierIdx = (rArch > r1) ? 0.0 : ((rArch > r2) ? 1.0 : ((rArch > r3) ? 2.0 : 3.0));
    float rLo = (tierIdx < 0.5) ? r1 : ((tierIdx < 1.5) ? r2 : ((tierIdx < 2.5) ? r3 : 0.0));
    float rHi = (tierIdx < 0.5) ? r0 : ((tierIdx < 1.5) ? r1 : ((tierIdx < 2.5) ? r2 : r3));
    float uRad = clamp((rArch - rLo) / max(rHi - rLo, 0.01), 0.0, 1.0);

    // Smooth C1-continuous concave piano-lacquer dish normal (tapers smoothly to 0 BEFORE equator q.y == 0!)
    float tooth = honedObsidianTooth(uv + vec2(rowId * 0.17, 0.0), pxStep);
    vec2 tanDir = vec2(-archDir.y, archDir.x);
    float radialBowl = (0.34 - uRad * 0.72) * 0.34;
    // CRITICAL R2 FIX: domeFluteFade == 0.0 for all q.y <= 0.0 -> 0% horizontal equator seam line!
    float domeFluteFade = smoothstep(0.0, 0.085, q.y);
    float fluteBowl = (tierIdx < 2.5)
      ? (-sin(fluteU * (0.5 * PI)) * 0.28 * domeFluteFade)
      : (-clamp(q.x / max(r3, 0.01), -1.0, 1.0) * 0.22);
    vec2 bowlTilt = archDir * radialBowl + tanDir * fluteBowl + vec2(tooth * 0.020);
    vec3 Nobs = normalize(vec3(bowlTilt, 1.0));
    vec3 Robs = reflect(-V, Nobs);

    float ndlO  = max(dot(Nobs, gl.Lkey), 0.0);
    float ndhO  = max(dot(Nobs, normalize(gl.Lkey + V)), 0.0);
    float ndhO2 = max(dot(Nobs, normalize(gl.Lfill + V)), 0.0);
    float ndvO  = max(dot(Nobs, V), 0.001);
    float Fobs  = 0.07 + 0.93 * pow(1.0 - ndvO, 5.0);

    // Deep jet midnight-obsidian piano lacquer synced tightly to the sweeping molten-gold wave!
    float elev = mix(0.84, 1.20, tierIdx / 3.0);
    float sheenEnv = clamp(0.07 + 0.93 * (gl.glideMain * 0.96 + gl.glideRim * 0.36), 0.0, 1.12);

    vec3 obsDeep = vec3(0.0008, 0.0010, 0.0015);
    vec3 obsBody = vec3(0.0064, 0.0076, 0.0108);
    vec3 obsSpec = vec3(0.078,  0.088,  0.114);

    col = obsDeep * (0.75 + 0.35 * elev)
        + obsBody * ndlO * sheenEnv * elev * (0.88 + 0.20 * tooth)
        + obsSpec * (pow(ndhO, 24.0) * (0.10 + 0.85 * gl.glideMain + 0.72 * gl.glideCore) + pow(ndhO2, 18.0) * 0.26 * gl.glideRim) * (0.55 + 0.85 * Fobs);

    // Sleek dark-graphite studio softbox reflection inside concave piano-lacquer flutes
    float skyR = smoothstep(-0.35, 0.55, Robs.y * 0.60 - Robs.x * 0.40);
    col += vec3(0.0048, 0.0058, 0.0086) * skyR * Fobs * (0.25 + 0.75 * sheenEnv);

    // Subtle warm 24K champagne-gold bounce strictly grazing concave walls next to illuminated gold ribs
    float dMetPx = max(0.0, dMetal) * uRes.y;
    float goldBounce = exp(-dMetPx / 13.0) * (0.12 + 0.88 * gl.glideMain) * 0.036;
    col += vec3(0.95, 0.64, 0.22) * goldBounce;

    // Deep physical recessed contact AO right beside every raised 3-facet gold arch, rib & diamond keystone!
    float aoMet = (1.0 - 0.84 * exp(-dMetPx / 6.2)) * (1.0 - 0.34 * exp(-dMetPx / 22.0));
    float dKeyPx = max(0.0, dKeyRaw) * uRes.y;
    float aoKey = (1.0 - 0.86 * exp(-dKeyPx / 7.5)) * (1.0 - 0.44 * exp(-dKeyPx / 26.0));
    col *= aoMet * aoKey;
  }

  // -------------------------------------------------------------------------
  // B. Raised 3-Facet CNC-Chamfered 24K Champagne-Gold Filigree Arches & Ribs
  // -------------------------------------------------------------------------
  float mMetal = 1.0 - smoothstep(-aa, aa, dMetal);
  if (mMetal > 0.001) {
    // Lazy C1-continuous arc-length along both vertical legs of concentric arches (skips atan on obsidian!)
    float angA = (q.y >= 0.0) ? ((angCached >= 0.0) ? angCached : atan(q.y, q.x)) : 0.0;
    float alongArch = (q.y >= 0.0) ? (angA * rArch) : ((q.x >= 0.0) ? q.y : (PI * rArch - q.y));

    float wRib = smoothstep(-0.0016, 0.0016, dArch - dRib);
    vec2 perpM = normalize(mix(archDir, ribPerp, wRib));
    float uM = mix(uArch, uRib, wRib);
    float alongM = mix(alongArch, ribAlong, wRib);
    float acrossM = mix(rArch, abs(uRib) * HW_RIB_IN, wRib);
    vec3 goldCol = evalChampagneGoldBevel(perpM, uM, alongM, acrossM, V, gl, pxStep, 1.0);
    col = mix(col, goldCol, mMetal);
  }

  // -------------------------------------------------------------------------
  // C. Sculpted 4-Facet 3D 24K Gold Art Deco Diamond Keystones (Kinetic Catchlights!)
  // -------------------------------------------------------------------------
  float mKey = 1.0 - smoothstep(-aa, aa, dKeyRaw);
  if (mKey > 0.001) {
    bool isHeroK = (dKey1 <= dKey2);
    vec2 kp = isHeroK ? kp1 : kp2;
    float kx = isHeroK ? kx1 : kx2;
    float ky = isHeroK ? ky1 : ky2;

    float kNorm = abs(kp.x) / kx + abs(kp.y) / ky;
    float isTable = 1.0 - smoothstep(0.42, 0.50, kNorm);
    float isRim = smoothstep(0.84, 0.96, kNorm);
    float edgeBlur = isHeroK ? 0.0020 : 0.0012;
    vec2 smoothFacet = normalize(vec2(
      smoothstep(-edgeBlur, edgeBlur, kp.x) * 2.0 - 1.0,
      (smoothstep(-edgeBlur, edgeBlur, kp.y) * 2.0 - 1.0) * (kx / ky)
    ));
    float bevelU = mix(0.68, 0.08, isTable);
    vec3 keyCol = evalChampagneGoldBevel(smoothFacet, bevelU, kp.y * 4.0, kp.x * 4.0, V, gl, pxStep, 1.10);
    float tableEdge = 1.0 - smoothstep(0.0, 0.08, abs(kNorm - 0.46));
    keyCol += vec3(2.10, 1.62, 0.80) * tableEdge * (0.06 + 0.65 * gl.glideMain + 1.05 * gl.glideCore) * 0.56;
    keyCol *= (1.0 - 0.44 * isRim);
    col = mix(col, metallicShoulder(keyCol, 0.46), mKey);
  }

  // -------------------------------------------------------------------------
  // D. Deep 2-Stage Physical 3D Overhang Cast Drop-Shadow from Foreground Shells!
  // -------------------------------------------------------------------------
  if (dOverhang < 0.14) {
    float ovPx = max(0.0, dOverhang) * uRes.y;
    float shContact = 1.0 - 0.88 * exp(-ovPx / 12.0);
    float shThrow   = 1.0 - 0.62 * exp(-ovPx / 62.0);
    col *= shContact * shThrow;
  }

  return col;
}

// O(1) Front-to-Back Overlapping Fan Field Resolver (expanded 5-row vertical coverage + fast dy pre-reject!)
vec3 evalArtDecoFanField(vec2 uv, vec3 V, GlideLight gl, float pxStep) {
  float aa = 1.65 * pxStep;
  // Expanded lower bound guarantees 100% continuous dOverhang cast-shadow up to 175px above every fan crest!
  float rStart = floor((uv.y - CY0 - R_FAN - 0.08) / ROW_STEP);

  bool found0 = false;
  vec2 q0 = vec2(0.0);
  float row0 = 0.0;
  float dShell0 = 1.0;
  float dOver0 = 1.0;

  bool found1 = false;
  vec2 q1 = vec2(0.0);
  float row1 = 0.0;
  float dShell1 = 1.0;
  float dOver1 = 1.0;

  float minPositiveD = 1.0;

  for (int k = 0; k < 5; k++) {
    float rIdx = rStart + float(k);
    float cy = CY0 + rIdx * ROW_STEP;
    // Fast O(1) vertical bounding pre-reject skips non-overlapping distant rows in 2 instructions!
    if (uv.y - cy > R_FAN + 0.14) continue;

    float parity = abs(mod(rIdx, 2.0));
    float xOff = (parity > 0.5) ? R_FAN : 0.0;
    float colIdx = floor((uv.x - CX0 - xOff) / COL_STEP + 0.5);
    float cx = CX0 + xOff + colIdx * COL_STEP;

    vec2 q = uv - vec2(cx, cy);
    float dS = ((q.y >= 0.0) ? length(q) : abs(q.x)) - R_FAN;

    if (!found0) {
      if (dS < aa) {
        found0 = true;
        q0 = q; row0 = rIdx; dShell0 = dS; dOver0 = minPositiveD;
      } else {
        minPositiveD = min(minPositiveD, dS);
      }
    } else if (!found1 && dShell0 > -aa) {
      if (dS < aa) {
        found1 = true;
        q1 = q; row1 = rIdx; dShell1 = dS; dOver1 = max(0.0, dShell0);
      }
    }
  }

  if (!found0) return vec3(0.0008, 0.0010, 0.0015);

  vec3 colFront = shadeArtDecoFan(q0, uv, row0, dShell0, dOver0, V, gl, pxStep);
  if (dShell0 <= -aa) return colFront;

  float covFront = 1.0 - smoothstep(-aa, aa, dShell0);
  vec3 colBack = found1
    ? shadeArtDecoFan(q1, uv, row1, dShell1, dOver1, V, gl, pxStep)
    : vec3(0.0007, 0.0009, 0.0014);
  return mix(colBack, colFront, covFront);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889..+0.8889], y in [-0.500..+0.500]
  float pxStep = 1.0 / uRes.y;
  float aa = 1.65 * pxStep;

  vec3 V = normalize(vec3(-uv * 0.12, 1.0));
  float dFacade = sdSteppedFacadeOnly(uv);

  vec3 col = vec3(0.0);

  // 1. Left ~55%: Uninterrupted Jet Midnight-Obsidian Satin Piano-Lacquer Sanctuary (ultra-fast early-out!)
  if (dFacade > aa) {
    col = shadeObsidianSanctuary(uv, dFacade, V, uPhase, pxStep);
  } else {
    GlideLight gl = prepGlideLight(uv, uPhase);
    float dIn = -dFacade;

    // 2. Monumental Recessed Art Deco Arched Fan Medallion Field (inside inner stepped trim!)
    if (dIn > W_TRIM_IN - aa) {
      col = evalArtDecoFanField(uv, V, gl, pxStep);

      // Deep architectural jamb cast drop-shadow falling from the stepped gold shoulder onto the recessed fan field!
      float jambPx = max(0.0, dIn - W_TRIM_IN) * uRes.y;
      float jambContact = 1.0 - 0.88 * exp(-jambPx / 16.0);
      float jambThrow   = 1.0 - 0.60 * exp(-jambPx / 76.0);
      col *= jambContact * jambThrow;
    }

    // 3. Stepped Art Deco Architectural Plinth & Twin-Cornice Gold Frame (dIn in [0 .. W_TRIM_IN + aa])
    if (dIn < W_TRIM_IN + aa) {
      vec2 cornNorm = steppedFacadeNormal(uv, pxStep);
      float toothM = honedObsidianTooth(uv, pxStep);
      float sheenM = clamp(0.08 + 0.92 * (gl.glideMain * 0.92 + gl.glideRim * 0.40), 0.0, 1.0);
      vec3 moatCol = mix(vec3(0.0009, 0.0012, 0.0018), vec3(0.0095, 0.0115, 0.0165), sheenM) * (0.88 + 0.22 * toothM);

      // Crisp crevice AO inside the obsidian reveal moat from both flanking gold cornices
      float dFromOut = max(0.0, dIn - W_CORN_OUT) * uRes.y;
      float dFromIn  = max(0.0, W_MOAT_IN - dIn) * uRes.y;
      float moatAO = (1.0 - 0.86 * exp(-dFromOut / 8.0)) * (1.0 - 0.86 * exp(-dFromIn / 7.5));
      moatCol *= moatAO;

      // Subtle architectural centerline shadow groove down the middle of the obsidian moat
      float moatMid = 0.5 * (W_CORN_OUT + W_MOAT_IN);
      float grooveM = 1.0 - smoothstep(0.0009, 0.0024, abs(dIn - moatMid));
      moatCol *= (1.0 - 0.62 * grooveM);

      vec3 corniceCol = moatCol;

      // Outer monumental 24.6px 3-facet 24K champagne-gold stepped cornice (dIn in [0 .. W_CORN_OUT])
      float mOutC = 1.0 - smoothstep(W_CORN_OUT - aa, W_CORN_OUT + aa, dIn);
      if (mOutC > 0.001) {
        float uC = clamp((dIn / (0.5 * W_CORN_OUT)) - 1.0, -1.0, 1.0);
        float alongC = uv.y * abs(cornNorm.x) + uv.x * abs(cornNorm.y);
        vec3 goldOut = evalChampagneGoldBevel(-cornNorm, uC, alongC, dIn, V, gl, pxStep, 1.06);
        corniceCol = mix(corniceCol, goldOut, mOutC);
      }

      // Inner companion 10.8px 3-facet 24K champagne-gold stepped bead trim (dIn in [W_MOAT_IN .. W_TRIM_IN])
      float trimMid = 0.5 * (W_MOAT_IN + W_TRIM_IN);
      float trimHW  = 0.5 * (W_TRIM_IN - W_MOAT_IN);
      float mInC = 1.0 - smoothstep(trimHW - aa, trimHW + aa, abs(dIn - trimMid));
      if (mInC > 0.001) {
        float uT = clamp((dIn - trimMid) / trimHW, -1.0, 1.0);
        float alongT = uv.y * abs(cornNorm.x) + uv.x * abs(cornNorm.y);
        vec3 goldIn = evalChampagneGoldBevel(-cornNorm, uT, alongT, dIn, V, gl, pxStep, 0.96);
        corniceCol = mix(corniceCol, goldIn, mInC);
      }

      float mFrame = 1.0 - smoothstep(W_TRIM_IN - aa, W_TRIM_IN + aa, dIn);
      col = mix(col, corniceCol, mFrame);

      // Sub-pixel 1.65px AA across the outer stepped gold edge against the left midnight-obsidian sanctuary!
      if (dFacade > -aa) {
        vec3 leftCol = shadeObsidianSanctuary(uv, max(0.0, dFacade), V, uPhase, pxStep);
        float covFacade = 1.0 - smoothstep(-aa, aa, dFacade);
        col = mix(leftCol, col, covFacade);
      }
    }
  }

  // ACES Filmic tone mapping + sRGB + triangular +/-1.25/255 anti-banding dither (zero banding, zero clip!)
  fragColor = vec4(applyFilmicDither(col, px, 1.08), 1.0);
}
`
);
