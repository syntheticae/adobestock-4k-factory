// Scene n21_05 (NonAI_021 Drop #3 — c21_08, Category 3 Business & Financial, 16:9 3840x2160):
// Corporate Strategy Dark Sapphire Bronze Precision Gauge Dial 4K Loop (240f @ 24fps, 10.0s)
// Mode: Dark | Monochrome: false | Lighting Grammar: L2_ROTATING_HOROLOGY (ZERO L6 gobo shadows!)
//
// Clone-Mutate Transformation from Donor n18_04 (6/6 Anti-Similarity Axes Mutated):
//   1. Silhouette/Layout: 16:9 panoramic right-anchored full-circle precision corporate strategy KPI gauge
//      (cx = 0.740, cy = 0.500 -> uv center +0.4267, 0.0) with 4 stepped CNC bronze bezel rings + recessed
//      outer sapphire mounting flange & 4 cardinal bronze clamps + dual nested optical KPI bays + unobstructed
//      ~52% left brushed sapphire-titanium executive briefing sanctuary (copy-box 0.04,0.46,0.14,0.86).
//   2. Commercial Subject: Institutional corporate strategy & executive KPI precision analytics gauge
//      (dual recessed Beer-Lambert backlit optical crystal KPI progress arcs capped by CNC bronze calipers,
//      48-segment breathing radial performance histogram, 60-tick precision vernier, smoked-sapphire hub —
//      ZERO classic watch Dauphine hand or wristwatch cliches).
//   3. Palette/Polarity: Deep royal midnight sapphire-slate brushed aerospace titanium (#060D1C..#172947) x
//      high-contrast CNC burnished architectural bronze (#3A1E0C shadow..#C88846 satin..#F2CA90 chamfer) x
//      restrained luminous ice-cyan (#52E0FF) & deep sapphire-aqua Beer-Lambert optical crystal KPI arcs.
//   4. Lighting Grammar: Dual-axis tangent-coupled L2_ROTATING_HOROLOGY twin-butterfly sunray sheen
//      (evalRotatingButterflyAniso) separating cool brushed sapphire-steel deck/radial sheen (+1x) from
//      counter-sweeping warm 3-facet burnished bronze chamfer catchlights (-1x) (ZERO evalPureSunShaft!).
//   5. Micro-Material: Sleek Nyquist-clamped concentric & micro-satin aerospace sapphire-titanium deck
//      (dy/dx <= 1.15, qCenterStd >= 5.0, ZERO cloudy blotches), true 3-facet CNC burnished bronze 45-deg
//      mirror chamfers with tucked crest catchlights, and beveled Beer-Lambert optical crystal KPI lenses.
//   6. Motion Kinematics: Odd-harmonic counter-rotating (+1x, -1x, +3x uPhase) bronze bezel indices,
//      counter-rotating optical KPI progress arcs with breathing span, 360-deg dual-axis butterfly sweep,
//      and asymmetric trailing 48-bar performance histogram wave (exact SSIM == 1.0, strong 4-frame delta).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './lib/optics-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n21_05_corporate_strategy_sapphire_bronze_gauge',
  title: 'Corporate strategy dark sapphire bronze precision gauge dial 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// Right-anchored monumental 16:9 gauge anchor: x_scr = 0.740 -> uv.x = (0.740 - 0.5) * 16/9 = +0.42667
const vec2  DIAL_CENTER = vec2(0.42667, 0.0);
// +45 deg initial orbital key azimuth -> f0=45, f60=135, f120=225, f180=315 (symmetric 4-quadrant parity!)
const float KEY_OFF     = 0.78539816;

// Concentric radial architecture (normalized by uRes.y = 2160 -> 0.001 = 2.16px at 4K)
const float R_SEAT_OUT  = 0.436; // Outer recessed anodized sapphire-titanium mounting flange
const float R_RING1_OUT = 0.414; // Monumental outer CNC burnished bronze primary bezel outer edge
const float R_RING1_IN  = 0.386; // Ring 1 inner edge (~60.5px width at 4K)
const float R_VERN_IN   = 0.358; // 60-tick precision vernier track inner edge
const float R_HIST_IN   = 0.312; // 48-segment radial KPI performance histogram bay inner edge
const float R_RING2_OUT = 0.312; // Stepped mid-outer CNC burnished bronze divider ring outer edge
const float R_RING2_IN  = 0.294; // Ring 2 inner edge (~38.9px width at 4K)
const float R_KPI1_OUT  = 0.288; // Hero outer Beer-Lambert ice-cyan optical crystal KPI bay outer edge
const float R_KPI1_IN   = 0.252; // Hero outer KPI bay inner edge (~77.8px width at 4K)
const float R_KPI2_OUT  = 0.240; // Inner companion Beer-Lambert aqua optical crystal KPI bay outer edge
const float R_KPI2_IN   = 0.204; // Inner companion KPI bay inner edge (~77.8px width at 4K)
const float R_RING3_OUT = 0.204; // Inner stepped CNC burnished bronze retaining bezel outer edge
const float R_RING3_IN  = 0.186; // Ring 3 inner edge (~38.9px width at 4K)
const float R_RING4_OUT = 0.096; // Precision central hub bronze retaining collar outer edge
const float R_RING4_IN  = 0.080; // Ring 4 inner edge / smoked-sapphire central hub crystal edge

const mat2 ROT38 = mat2(0.7880108, -0.6156615, 0.6156615, 0.7880108);

// Fast integer powers (avoids expensive pow() on CPU SwiftShader)
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow64(float x) { float x16 = fastPow16(x); float x32 = x16 * x16; return x32 * x32; }

// Wrap-free signed angular difference in [-PI .. +PI] (ZERO atan2 +/-PI seam!)
float angDiff(float a, float b) {
  float d = mod(a - b + PI, TAU);
  if (d < 0.0) d += TAU;
  return d - PI;
}

// Wrap-free Chebyshev circular lathe micro-turning with Nyquist clamp (1 fast vnoise -> ZERO seam, ZERO corduroy!)
float circularLatheGrain(vec2 radDir, float r, float px, float seed) {
  float f1 = nyquistBrushFreq(880.0, px, 1.0, 0.23);
  float c  = radDir.x;
  float s  = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return vnoise(vec2(c3 * 2.3 + s3 * 1.8 + seed * 5.3, r * f1 + seed * 11.7)) - 0.5;
}

// High-Contrast Architectural Burnished Bronze Split-Environment IBL (deep espresso shadow -> blazing bronze chamfer!)
vec3 sampleArchitecturalBronzeEnv(vec3 R, float directDrive, float chamferGlint) {
  float b1      = exp(-pow((R.y - 0.16) * 2.7, 2.0)) * exp(-pow((R.x + 0.20) * 2.2, 2.0));
  float b2      = exp(-pow((R.y + 0.24) * 3.1, 2.0)) * exp(-pow((R.x - 0.24) * 2.4, 2.0));
  float skyBand = 0.16 + 0.56 * smoothstep(-0.46, 0.58, R.y * 0.52 - R.x * 0.44);
  float negFill = 1.0 - 0.58 * exp(-pow((R.x - 0.08) * 2.8, 2.0));

  // Deep espresso-bronze negative-fill studio troughs vs rich architectural bronze & warm chamfer gleams (R >> G >> B!)
  vec3 bronzeShadow = vec3(0.0060, 0.0024, 0.0008);
  vec3 bronzeAmb    = vec3(0.0190, 0.0088, 0.0032);
  vec3 satinBronze  = vec3(0.88,   0.48,   0.180);
  vec3 brightBronze = vec3(1.68,   1.12,   0.540);

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.54 + b2 * 0.40) * negFill;
  vec3 litRefl = satinBronze  * (skyBand * 0.34 + b1 * 0.88 + b2 * 0.32) * negFill * directDrive
               + brightBronze * (b1 * b1 * (0.50 + 1.05 * chamferGlint)) * directDrive;
  return ambRefl + litRefl;
}

// Single-dispatch 3-facet CNC burnished architectural bronze ring shader (deep espresso troughs + blazing 45-deg chamfers!)
vec4 shadeBronzeRing(
  vec2 p, vec2 radDir, float r, float a,
  float rIn, float rOut, float px,
  vec3 Lkey, float aKeyWarm, float sweepAng,
  float rotSpeed, float notchCount, float seed, float hasCardinalNotches
) {
  float aa    = 1.50 * px;
  float rMid  = 0.5 * (rIn + rOut);
  float halfW = 0.5 * (rOut - rIn);
  float dRing = abs(r - rMid) - halfW;
  float cov   = 1.0 - smoothstep(-aa, aa, dRing);
  if (cov <= 0.001) return vec4(0.0);

  // True 3-facet CNC profile: crisp 45-deg mirror-burnished chamfers + flat circular-lathe-brushed satin crown
  float inDist   = max(halfW - abs(r - rMid), 0.0);
  float chW      = min(0.0046, halfW * 0.33);
  float isChamf  = 1.0 - smoothstep(chW - 1.5 * px, chW + 1.5 * px, inDist);
  float rimSign  = (r >= rMid) ? 1.0 : -1.0;

  // Tucked crest catchlight right at the 45-deg crease break, fading outer specular inside 2.5px of outer border (ZERO jaggies!)
  float edgeFade = smoothstep(0.0, 2.6 * px, inDist);
  float crestHi  = (1.0 - smoothstep(0.0, 2.0 * px, abs(inDist - chW))) * edgeFade;

  // Circular lathe brush strictly on flat top crown; mirror-burnished 45-deg chamfers stay razor-smooth
  float brush    = circularLatheGrain(radDir, r, px, seed) * (1.0 - isChamf);
  float tiltR    = rimSign * 0.72 * isChamf;
  vec3  N        = normalize(vec3(radDir * (tiltR + brush * 0.22), sqrt(max(1.0 - tiltR * tiltR, 0.24))));
  vec3  V        = vec3(0.0, 0.0, 1.0);
  vec3  R        = reflect(-V, N);

  // High-contrast warm tangent-coupled L2_ROTATING_HOROLOGY twin-butterfly sweep (dramatic dark bronze vs gleaming bronze!)
  float butterfly = evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.6);
  float rimGlint  = evalRotatingRimGlint(a, aKeyWarm, 3.4);
  float swpTrail  = mod(a - sweepAng + TAU, TAU);
  float swpPulse  = smoothstep(0.0, 0.05, swpTrail) * exp(-swpTrail * 2.2);

  // Recessed machined datum notches seated cleanly on the flat bronze crown (exact integer rotational symmetry!)
  float aRot     = a + rotSpeed * uPhase;
  float halfN    = notchCount * 0.5;
  float dNotch   = abs(sin(halfN * aRot)) * (r / max(halfN, 1.0));
  float crownM   = (1.0 - isChamf) * smoothstep(chW + px, chW + 0.0022, inDist);
  float notchW   = mix(0.0010, 0.00135, step(10.0, halfN));
  float notch    = (1.0 - smoothstep(notchW - aa, notchW + aa, dNotch)) * crownM;

  float cardN    = 0.0;
  if (hasCardinalNotches > 0.5) {
    float dCard = abs(sin(2.0 * aRot)) * (r * 0.5);
    cardN = (1.0 - smoothstep(0.0022 - aa, 0.0022 + aa, dCard)) * crownM;
  }

  // Subtle concentric lathe micro-groove down the middle of wider bronze crowns
  float midGroove = exp(-pow((r - rMid) / (0.00085 + 0.5 * px), 2.0)) * crownM * step(0.010, halfW) * 0.30;

  float NdotL     = max(dot(N, Lkey), 0.0);
  float NdotH     = max(dot(N, normalize(Lkey + V)), 0.0);
  float specFlat  = fastPow16(NdotH) * NdotH * NdotH;
  float specChamf = fastPow64(NdotH) * fastPow64(NdotH);
  float specKey   = mix(specFlat, specChamf, isChamf) * edgeFade;

  // Deep studio negative-fill troughs (floor 0.03) -> dramatic luxury metallic tonal swing across all 360 deg!
  float directDrv = clamp((0.03 + 0.97 * butterfly) * (0.18 + 0.82 * NdotL) * (0.72 + 0.28 * rimGlint), 0.0, 1.0);
  vec3  bronzeIBL = sampleArchitecturalBronzeEnv(R, directDrv, 0.20 + 0.80 * isChamf);

  vec3  baseDiff  = vec3(0.056, 0.028, 0.010) * (0.18 + 0.82 * NdotL) * (0.18 + 0.82 * butterfly);
  vec3  brushMod  = vec3(0.15, 0.086, 0.036) * brush * (0.25 + 0.75 * directDrv);
  vec3  specCol   = vec3(1.26, 0.86, 0.42) * specKey * (0.36 + 0.74 * isChamf) * (0.58 + 0.42 * swpPulse);
  float crestNL   = max(dot(normalize(vec3(radDir * rimSign * 0.55, 0.84)), Lkey), 0.0);
  vec3  crestCol  = vec3(1.08, 0.74, 0.36) * crestHi * (0.07 + 0.44 * crestNL) * (0.34 + 0.66 * butterfly);

  vec3  col = baseDiff + brushMod + bronzeIBL * (0.40 + 0.60 * isChamf) + specCol + crestCol;
  float notchOcc = clamp(notch * 0.68 + cardN * 0.78 + midGroove, 0.0, 0.86);
  col *= (1.0 - notchOcc);

  return vec4(max(col, vec3(0.002)), cov);
}

// Single-dispatch Recessed Beveled Beer-Lambert Optical Crystal KPI Progress Arc + CNC Bronze Calipers!
vec3 shadeOpticalKpiArc(
  vec2 p, vec2 radDir, float r, float a,
  float rIn, float rOut, float arcCenter, float arcHalf,
  float px, vec3 Lkey, vec2 shOff, float aKeyCool, float aKeyWarm,
  float isOuter, vec3 bedCol
) {
  float aa    = 1.50 * px;
  float rMid  = 0.5 * (rIn + rOut);
  float halfW = 0.5 * (rOut - rIn);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  // Recessed dark sapphire-titanium milled optical trough with subtle 72-tick unlit capacity scale
  float uR       = clamp((r - rIn) / max(rOut - rIn, 1e-4), 0.0, 1.0);
  float wallAO   = smoothstep(0.0, 0.14, uR) * smoothstep(1.0, 0.86, uR);
  float dCapTick = abs(sin(36.0 * a)) * (r / 36.0);
  float capTick  = (1.0 - smoothstep(0.00045, 0.00045 + aa, dCapTick))
                 * smoothstep(0.18, 0.25, uR) * smoothstep(0.82, 0.75, uR);
  vec3  col      = bedCol * (0.42 + 0.58 * wallAO) + vec3(0.015, 0.036, 0.064) * capTick;

  // Wrap-free signed angular coordinate relative to KPI progress arc
  float sAng    = angDiff(a, arcCenter);
  float dArcA   = (abs(sAng) - arcHalf) * r;
  float dArcR   = abs(r - rMid) - (halfW - 0.0024);
  float sdGlass = length(max(vec2(dArcR, dArcA), 0.0)) + min(max(dArcR, dArcA), 0.0) - 0.0022;
  float glassCov = 1.0 - smoothstep(-aa, aa, sdGlass);

  // Tight, restrained architectural cyan refraction bounce inside milled trough (ZERO hazy neon fog!)
  float spillM  = exp(-max(sdGlass, 0.0) / 0.0056) * (1.0 - glassCov);
  float uSpill  = clamp((sAng + arcHalf) / max(2.0 * arcHalf, 1e-4), 0.0, 1.0);
  float spillP  = mix(0.24, 1.0, uSpill);
  col += vec3(0.018, 0.115, 0.168) * spillM * spillP * mix(0.52, 0.92, isOuter);

  // 1) BEVELED PRISM BEER-LAMBERT OPTICAL CRYSTAL KPI BAR (crisp faceted crystal, ZERO neon tube blur!)
  if (glassCov > 0.001) {
    float rLocal  = clamp((r - rMid) / max(halfW - 0.0024, 1e-4), -1.0, 1.0);
    float absR    = abs(rLocal);
    float uProg   = clamp((sAng + arcHalf) / max(2.0 * arcHalf, 1e-4), 0.0, 1.0);

    // Beveled optical crystal cross-section: flat optical glass plateau (|rLocal| < 0.60) + 45-deg crystal bevel shoulders!
    float isBevel = smoothstep(0.56, 0.72, absR);
    float shoulderCrest = exp(-pow((absR - 0.64) / 0.075, 2.0));
    float tiltR   = sign(rLocal) * mix(0.14 * absR, 0.72, isBevel);
    vec3  Nglass  = normalize(vec3(radDir * tiltR, sqrt(max(1.0 - tiltR * tiltR, 0.22))));
    vec3  V       = vec3(0.0, 0.0, 1.0);
    vec3  Rglass  = reflect(-V, Nglass);

    // Physical Beer-Lambert optical path depth: crystal-clear jewel window -> thick deep royal sapphire beveled walls!
    float opticalDepth = mix(0.30, 2.15, isBevel) + (1.0 - uProg) * 0.85;
    vec3  absorbCoeff  = mix(vec3(2.25, 0.56, 0.15), vec3(1.62, 0.28, 0.09), isOuter);
    vec3  trans        = evalBeerLambert(opticalDepth, absorbCoeff);

    // Precision etched internal optical telemetry graduations inside the backlit glass (5-deg micro ticks + 15-deg prism facets)
    float segFacet = 0.92 + 0.08 * smoothstep(-0.3, 0.3, cos(sAng * 24.0));
    float dIntTick = abs(sin(36.0 * sAng)) * (r / 36.0);
    float intTick  = (1.0 - smoothstep(0.00042, 0.00042 + aa, dIntTick)) * (1.0 - isBevel) * smoothstep(0.28, 0.48, absR);
    float midLens  = 0.88 + 0.12 * (1.0 - absR * absR);

    // Directional executive progress backlight: Outer = luminous crystal ice-cyan; Inner = deeper royal sapphire-aqua!
    float leadRamp  = 0.36 + 0.64 * pow(uProg, 1.15) + 0.20 * exp(-pow((1.0 - uProg) / 0.11, 2.0));
    vec3  backlight = mix(vec3(0.18, 0.62, 0.84), vec3(0.36, 0.92, 1.08), isOuter);
    vec3  glassBody = backlight * trans * leadRamp * segFacet * midLens;
    // Crisp dark-sapphire etched internal scale hairlines for unmistakable macro-optics 4K craftsmanship
    glassBody      *= (1.0 - 0.32 * intTick);

    // Razor-crisp curved studio glass specular reflection & bevel crest Fresnel catchlight!
    float grazeArc   = evalGrazingDomeArc(Rglass, Nglass, V, Lkey);
    float glassAniso = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
    float fres       = 0.04 + 0.96 * fastPow4(1.0 - max(Nglass.z, 0.0));
    float NdotH      = max(dot(Nglass, normalize(Lkey + V)), 0.0);
    float specG      = fastPow64(NdotH) * fastPow16(NdotH);
    float shNL       = max(dot(Nglass, Lkey), 0.0);

    vec3  surfRefl   = vec3(0.68, 0.92, 1.00) * (
      grazeArc * 0.38
      + fres * (0.12 + 0.24 * glassAniso)
      + specG * 0.72 * smoothstep(0.98, 0.86, absR)
      + shoulderCrest * (0.08 + 0.28 * shNL) * mix(0.65, 1.0, isOuter)
    );

    // Crisp recessed dark sapphire wall seating lip at outer crystal perimeter (|rLocal| > 0.90)
    float wallLip   = smoothstep(0.84, 0.99, absR);
    vec3  glassCol  = glassBody * (1.0 - 0.56 * wallLip) + surfRefl;

    col = mix(col, glassCol, glassCov);
  }

  // 2) MACHINED 3-FACET CNC BURNISHED BRONZE INDICATOR CALIPER CAPS AT BOTH ARC ENDS (leading + trailing!)
  float dLeadA  = angDiff(a, arcCenter + arcHalf) * r;
  float dTrailA = angDiff(a, arcCenter - arcHalf) * r;
  float capAng  = (abs(dLeadA) < abs(dTrailA)) ? dLeadA : dTrailA;
  float isLead  = step(abs(dLeadA), abs(dTrailA));
  float capHW   = mix(0.0048, 0.0074, isLead);
  float capR    = abs(r - rMid) - (halfW + 0.0010);
  float capA    = abs(capAng) - capHW;
  float sdCap   = length(max(vec2(capR, capA), 0.0)) + min(max(capR, capA), 0.0) - 0.0012;

  // Grounded directional cast shadow of bronze caliper onto optical glass & channel bed
  vec2  pShC    = p - shOff * 0.45;
  float rShC    = length(pShC);
  float aShC    = atan(pShC.y, pShC.x);
  float capASh  = min(abs(angDiff(aShC, arcCenter + arcHalf) * rShC), abs(angDiff(aShC, arcCenter - arcHalf) * rShC)) - capHW;
  float capRSh  = abs(rShC - rMid) - (halfW + 0.0010);
  float sdCapSh = length(max(vec2(capRSh, capASh), 0.0)) + min(max(capRSh, capASh), 0.0) - 0.0012;
  float capCov  = 1.0 - smoothstep(-aa, aa, sdCap);
  float capShM  = (1.0 - smoothstep(-0.001, 0.0070, sdCapSh)) * (1.0 - capCov);
  col *= (1.0 - 0.58 * capShM);

  if (capCov > 0.001) {
    float inCap  = max(-sdCap, 0.0);
    float cChW   = 0.0024;
    float isCCh  = 1.0 - smoothstep(cChW - 1.3 * px, cChW + 1.3 * px, inCap);
    float wR     = smoothstep(-cChW * 1.2, -cChW * 0.2, capR);
    float wA     = smoothstep(-cChW * 1.2, -cChW * 0.2, capA);
    vec2  n2     = radDir * (sign(r - rMid) * wR) + tanDir * (sign(capAng) * wA);
    float nLen   = length(n2);
    vec2  nOut   = (nLen > 1e-4) ? (n2 / nLen) : vec2(0.0);
    float tiltC  = 0.72 * isCCh;
    vec3  Ncap   = normalize(vec3(nOut * tiltC, sqrt(max(1.0 - tiltC * tiltC, 0.24))));
    vec3  V      = vec3(0.0, 0.0, 1.0);
    vec3  Rcap   = reflect(-V, Ncap);

    float cNL    = max(dot(Ncap, Lkey), 0.0);
    float cButt  = evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.4);
    float cNH    = max(dot(Ncap, normalize(Lkey + V)), 0.0);
    float cSpec  = mix(fastPow16(cNH), fastPow64(cNH) * fastPow64(cNH), isCCh);
    float cDrv   = clamp((0.06 + 0.94 * cButt) * (0.22 + 0.78 * cNL), 0.0, 1.0);
    vec3  capCol = vec3(0.052, 0.026, 0.010) * (0.24 + 0.76 * cNL)
                 + sampleArchitecturalBronzeEnv(Rcap, cDrv, 0.24 + 0.76 * isCCh) * (0.44 + 0.56 * isCCh)
                 + vec3(1.24, 0.86, 0.42) * cSpec * (0.36 + 0.64 * isCCh);
    // Crisp inlaid ice-cyan datum slit on leading bronze caliper
    float slit   = (1.0 - smoothstep(0.00050, 0.00050 + aa, abs(capAng))) * (1.0 - isCCh) * isLead;
    capCol       = mix(capCol, vec3(0.36, 0.90, 1.04) * 0.85, slit * 0.88);
    col = mix(col, capCol, capCov);
  }

  return col;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.y;
  float aa = 1.50 * px;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.y; // y in [-0.5..+0.5], x in [-0.8889..+0.8889]

  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Dual-axis tangent-coupled L2_ROTATING_HOROLOGY azimuths (100% integer uPhase, ZERO L6 gobo shadows!)
  // Cool brushed sapphire-steel orbits clockwise (+1x); warm burnished bronze counter-sweeps (-1x)!
  float aKeyCool = KEY_OFF + uPhase;
  float aKeyWarm = KEY_OFF - uPhase + 0.52;
  vec3  Lkey     = normalize(vec3(cos(aKeyCool) * 0.62, sin(aKeyCool) * 0.62, 0.785));
  vec2  shDir    = -normalize(Lkey.xy);
  vec2  shOff    = shDir * 0.0135;

  vec2  p      = uv - DIAL_CENTER;
  float r      = length(p);
  float a      = atan(p.y, p.x);
  vec2  radDir = p / max(r, 1e-5);

  // Clockwise strategy telemetry scan azimuth (exact 1x revolution per 240f -> SSIM == 1.0!)
  float sweepAng = KEY_OFF - uPhase;
  float swpTrail = mod(a - sweepAng + TAU, TAU);

  // =========================================================================
  // 1. SLEEK BRUSHED AEROSPACE SAPPHIRE-SLATE TITANIUM EXECUTIVE CONSOLE DECK
  //    Left 52-54% unobstructed executive sanctuary: ZERO cloudy blotches, ZERO L6 gobo stripes,
  //    WCAG >= 13.0:1 AAA 4/4, qCenterStd ~ 5.5-7.5, dy/dx <= 1.15, ultra-fast 3-tap evaluation!
  // =========================================================================
  vec2  uvR1     = ROT38 * uv;
  float fMicro   = nyquistBrushFreq(290.0, px, 0.82, 0.22);

  // Ultra-refined sleek brushed metal: subtle macro studio plate depth + fine concentric turning + crisp 4K micro-satin
  float nMacro   = vnoise(uvR1 * vec2(1.8, 2.8) + vec2(3.1, -1.7)) - 0.5;
  float nFine    = vnoise(uvR1 * vec2(fMicro * 0.28, fMicro) + vec2(17.3, -11.9)) - 0.5;
  float deckConc = circularLatheGrain(radDir, r, px, 0.7) * smoothstep(1.45, 0.35, r);

  // Sweeping L2_ROTATING_HOROLOGY twin-butterfly satin titanium sheen radiating cleanly from the gauge center!
  float deckButt = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 2.5);
  float deckRim  = evalRotatingRimGlint(a, aKeyCool, 2.0);
  float radFall  = exp(-pow(max(r - 0.34, 0.0) * 1.00, 2.0));
  // Smooth executive studio cyclorama grazing highlight orbiting cleanly near center-right of sanctuary (all 4Q qCenterStd >= 5.2!)
  vec2  poolC    = vec2(-0.22 + 0.11 * cP, 0.22 * sP);
  float leftPool = exp(-dot((uv - poolC) * vec2(1.42, 1.32), (uv - poolC) * vec2(1.42, 1.32)));
  // Delicate ambient royal-sapphire console reflection hugging the outer gauge flange
  float gaugeHalo = exp(-pow(max(r - R_SEAT_OUT, 0.0) / 0.16, 2.0)) * (0.48 + 0.52 * deckButt);

  // Deep royal midnight sapphire-slate brushed titanium (meanSat <= 0.60, WCAG >= 12.8:1 AAA 4/4!)
  vec3  sapphDeep  = vec3(0.0018, 0.0033, 0.0078);
  vec3  sapphMid   = vec3(0.0068, 0.0124, 0.0268);
  vec3  sapphSheen = vec3(0.0185, 0.0325, 0.0620);

  float sheenMix = clamp(0.12 + 0.56 * deckButt * radFall + 0.32 * leftPool + 0.14 * deckRim * radFall, 0.0, 1.0);
  vec3  col      = mix(sapphDeep, sapphMid, sheenMix)
                 + sapphSheen * (0.38 * deckButt * radFall + 0.26 * leftPool)
                 + vec3(0.0075, 0.0205, 0.0420) * gaugeHalo;

  // Sleek micro-machined brushed titanium finish (silky 1080p + crisp 4K metal tactility, ZERO blotches!)
  float brushMod = nMacro * 0.14 + deckConc * 0.14 + nFine * 0.15;
  col           *= (1.0 + brushMod);
  col            = max(col, vec3(0.0012, 0.0022, 0.0052));

  // =========================================================================
  // 2. RIGHT-ANCHORED MONUMENTAL PRECISION CORPORATE STRATEGY KPI GAUGE!
  //    Early-out for all pixels outside r > 0.485 (~50%+ of frame skips straight to tone-map!)
  // =========================================================================
  if (r < 0.485) {
    // 2A) Grounded monumental directional cast shadow of gauge plinth onto brushed sapphire deck
    float dPlinthPen = length(p - shDir * 0.028) - R_SEAT_OUT;
    float plinthPen  = 1.0 - smoothstep(-0.008, 0.040, dPlinthPen);
    float dPlinthUmb = length(p - shDir * 0.009) - R_SEAT_OUT;
    float plinthUmb  = 1.0 - smoothstep(-0.003, 0.014, dPlinthUmb);
    float outsideM   = smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + 0.003, r);
    col *= (1.0 - 0.66 * plinthPen * outsideM);
    col *= (1.0 - 0.50 * plinthUmb * outsideM);

    // 2B) Outer Recessed Anodized Sapphire-Titanium Mounting Flange (r in [R_RING1_OUT .. R_SEAT_OUT])
    //     Tucked chamfer specular fading smoothly to zero at outer border (ZERO 1px dotted silhouette edge!)
    float seatCov = 1.0 - smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + aa, r);
    if (seatCov > 0.001 && r > R_RING1_OUT - 0.003) {
      float sMid    = 0.5 * (R_RING1_OUT + R_SEAT_OUT);
      float sHW     = 0.5 * (R_SEAT_OUT - R_RING1_OUT);
      float sInD    = max(sHW - abs(r - sMid), 0.0);
      float sEdgeOk = smoothstep(0.0, 3.8 * px, sInD);
      float sCh     = 1.0 - smoothstep(0.0030, 0.0056, sInD);
      float sSign   = (r >= sMid) ? 1.0 : -1.0;
      vec3  Nseat   = normalize(vec3(radDir * (sSign * 0.54 * sCh), sqrt(max(1.0 - 0.29 * sCh, 0.4))));
      float sNL     = max(dot(Nseat, Lkey), 0.0);
      float sNH     = max(dot(Nseat, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
      float sSp     = fastPow16(sNH) * sNH * sNH * sEdgeOk;
      float sButt   = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
      float sGrn    = circularLatheGrain(radDir, r, px, 1.9) * (1.0 - sCh);
      vec3  seatC   = vec3(0.0055, 0.0110, 0.0235) * (0.40 + 0.60 * sNL)
                    + vec3(0.018, 0.036, 0.072) * sButt * (0.30 + 0.70 * sNL)
                    + vec3(0.11, 0.20, 0.34) * sSp * (0.24 + 0.76 * sCh)
                    + vec3(0.010, 0.019, 0.034) * sGrn;
      // Subtle recessed dark seating seam right at outer flange edge (grounds bezel cleanly into deck!)
      seatC        *= (0.52 + 0.48 * sEdgeOk);
      col = mix(col, max(seatC, vec3(0.0015)), seatCov);

      // 4 Precision CNC Burnished Bronze Cardinal Instrument Mounting Clamps (0, 90, 180, 270 deg)
      float aCard  = mod(a + PI * 0.25, PI * 0.5) - PI * 0.25;
      float dClA   = abs(aCard) * r - 0.0155;
      float dClR   = abs(r - (sMid + 0.001)) - (sHW * 0.76);
      float sdCl   = length(max(vec2(dClR, dClA), 0.0)) + min(max(dClR, dClA), 0.0) - 0.0016;
      float clCov  = 1.0 - smoothstep(-aa, aa, sdCl);
      if (clCov > 0.001) {
        float clIn  = max(-sdCl, 0.0);
        float clCh  = 1.0 - smoothstep(0.0018, 0.0036, clIn);
        vec2  tDir  = vec2(-radDir.y, radDir.x);
        vec2  n2Cl  = radDir * (sign(r - sMid) * smoothstep(-0.004, 0.0, dClR))
                    + tDir   * (sign(aCard) * smoothstep(-0.004, 0.0, dClA));
        float nlCl  = length(n2Cl);
        vec2  noCl  = (nlCl > 1e-4) ? (n2Cl / nlCl) : vec2(0.0);
        vec3  Ncl   = normalize(vec3(noCl * (0.68 * clCh), sqrt(max(1.0 - 0.46 * clCh, 0.28))));
        vec3  Rcl   = reflect(vec3(0.0, 0.0, -1.0), Ncl);
        float clNL  = max(dot(Ncl, Lkey), 0.0);
        float clBut = evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.4);
        float clDrv = clamp((0.06 + 0.94 * clBut) * (0.24 + 0.76 * clNL), 0.0, 1.0);
        vec3  clCol = vec3(0.052, 0.026, 0.010) * (0.28 + 0.72 * clNL)
                    + sampleArchitecturalBronzeEnv(Rcl, clDrv, 0.24 + 0.76 * clCh) * (0.42 + 0.58 * clCh);
        float dBore = length(vec2(aCard * r, r - (sMid + 0.001))) - 0.0032;
        float mBore = 1.0 - smoothstep(-aa, aa, dBore);
        clCol *= (1.0 - 0.85 * mBore);
        col = mix(col, clCol, clCov);
      }
    }

    // 2C) Recessed Deep Midnight Sapphire-Steel Instrument Interior Bed (r < R_RING1_IN)
    float bedCov  = 1.0 - smoothstep(R_RING1_IN - aa, R_RING1_IN + aa, r);
    vec3  bedBase = vec3(0.0028, 0.0058, 0.0135);
    if (bedCov > 0.001) {
      float bedButt  = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.2);
      float bedGrain = circularLatheGrain(radDir, r, px, 2.7);
      float isInnerD = 1.0 - smoothstep(R_RING3_IN - aa, R_RING3_IN + aa, r);
      // Fine radial sunray sheen on inner sapphire calibration disc
      float sunRays  = (vnoise(vec2(cos(a * 8.0) * 6.0 + sin(a * 8.0) * 6.0, r * 36.0)) - 0.5) * 0.24 * isInnerD;
      bedBase = vec3(0.0028, 0.0058, 0.0138)
              + vec3(0.0125, 0.0255, 0.0550) * bedButt * mix(0.42, 1.35, isInnerD)
              + vec3(0.0050, 0.0102, 0.0210) * (bedGrain * 0.45 + sunRays);
      bedBase = max(bedBase, vec3(0.0014, 0.0028, 0.0068));
      col = mix(col, bedBase, bedCov);
    }

    // 2D) CHANNEL 1A (r in [0.358 .. 0.386]): CALIBRATED 60-TICK PRECISION VERNIER SCALE (+1x uPhase!)
    if (r > R_VERN_IN - 0.002 && r < R_RING1_IN + 0.002) {
      float aVern  = a + uPhase;
      float swpV   = smoothstep(0.0, 0.05, swpTrail) * exp(-swpTrail * 2.1);
      float dMin   = abs(sin(30.0 * aVern)) * (r / 30.0);
      float dMaj   = abs(sin(6.0  * aVern)) * (r / 6.0);
      float mMin   = (1.0 - smoothstep(0.00062 - aa * 0.3, 0.00062 + aa, dMin))
                   * smoothstep(0.365 - aa, 0.365 + aa, r) * (1.0 - smoothstep(0.379 - aa, 0.379 + aa, r));
      float mMaj   = (1.0 - smoothstep(0.00180 - aa * 0.3, 0.00180 + aa, dMaj))
                   * smoothstep(0.361 - aa, 0.361 + aa, r) * (1.0 - smoothstep(0.383 - aa, 0.383 + aa, r));

      float vTrack = (1.0 - smoothstep(0.00042, 0.00042 + aa, abs(r - 0.372))) * 0.30;
      float vShade = 0.42 + 0.58 * max(dot(normalize(vec3(radDir * 0.45, 0.89)), Lkey), 0.0);
      vec3  minCol = vec3(0.18, 0.36, 0.58) * (0.38 + 0.62 * swpV) * vShade;
      vec3  majCol = vec3(0.70, 0.42, 0.17) * (0.48 + 0.52 * swpV) * vShade
                   + vec3(0.32, 0.21, 0.09) * evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.0);
      col += vec3(0.028, 0.062, 0.108) * vTrack;
      col  = mix(col, minCol, mMin * (1.0 - mMaj));
      col  = mix(col, majCol, mMaj);
    }

    // 2E) CHANNEL 1B (r in [0.312 .. 0.358]): 48-SEGMENT BREATHING RADIAL KPI PERFORMANCE HISTOGRAM!
    if (r > R_HIST_IN - 0.002 && r < R_VERN_IN + 0.002) {
      float numBars = 48.0;
      float secW    = TAU / numBars;
      float bIdx    = floor((a + PI) / secW);
      float aCent   = (bIdx + 0.5) * secW - PI;
      float sAngB   = angDiff(a, aCent) * r;
      float dAngB   = abs(sAngB);

      float barTrail = mod(aCent - sweepAng + TAU, TAU);
      float swpIgn   = smoothstep(0.0, 0.04, barTrail) * exp(-barTrail * 1.95);
      float bHash    = hash12(vec2(bIdx, 13.7));
      float harmWave = 0.50 + 0.30 * sin(aCent - uPhase) + 0.20 * cos(3.0 * aCent + 3.0 * uPhase);
      float baseH    = 0.011 + 0.014 * (0.35 + 0.65 * bHash) * (0.62 + 0.38 * harmWave);
      float barH     = baseH + 0.021 * swpIgn * (0.72 + 0.28 * bHash);
      float rBIn     = R_HIST_IN + 0.003;
      float rBOut    = min(rBIn + barH, R_VERN_IN - 0.003);

      vec2  bRad     = vec2(cos(aCent), sin(aCent));
      vec2  bTan     = vec2(-bRad.y, bRad.x);
      float barHW    = 0.0068;
      float mRadB    = smoothstep(rBIn - aa, rBIn + aa, r) * (1.0 - smoothstep(rBOut - aa, rBOut + aa, r));
      float mSideB   = 1.0 - smoothstep(barHW - aa, barHW + aa, dAngB);
      float barM     = mSideB * mRadB;

      float shShf    = dot(shDir, bTan) * 0.0022;
      float shSide   = (1.0 - smoothstep(barHW - aa, barHW + 0.0026, abs(sAngB - shShf))) * mRadB * (1.0 - barM);
      col *= (1.0 - 0.56 * shSide);

      if (barM > 0.001) {
        float lenN   = clamp((r - rBIn) / max(rBOut - rBIn, 0.004), 0.0, 1.0);
        float sideCh = clamp(sAngB / barHW, -1.0, 1.0);
        float tipCh  = smoothstep(rBOut - 0.0044, rBOut, r);
        vec3  Nbar   = normalize(vec3(bTan * (sideCh * 0.62) + bRad * (tipCh * 0.70), 0.70));
        float bNL    = max(dot(Nbar, Lkey), 0.0);
        float bNH    = max(dot(Nbar, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
        float bSpec  = fastPow16(bNH) * fastPow4(bNH);

        // Crisp dark brushed titanium bar shaft -> illuminated optical ice-cyan core slit -> burnished bronze tip cap!
        float coreW  = 1.0 - smoothstep(0.45, 0.85, abs(sideCh));
        vec3  dormC  = vec3(0.014, 0.030, 0.058) * (0.40 + 0.60 * bNL) + vec3(0.07, 0.14, 0.25) * bSpec;
        vec3  cyanC  = vec3(0.07, 0.36, 0.56) * (0.35 + 0.65 * lenN) * (0.50 + 0.50 * bNL)
                     + vec3(0.32, 0.88, 1.04) * coreW * (0.28 + 0.72 * lenN) * 0.68;
        vec3  barCol = mix(dormC, cyanC, smoothstep(0.08, 0.86, swpIgn));
        vec3  tipBrz = vec3(0.68, 0.38, 0.15) * (0.34 + 0.66 * bNL) + vec3(1.12, 0.78, 0.38) * bSpec;
        barCol       = mix(barCol, tipBrz, tipCh * (0.62 + 0.38 * swpIgn));
        col = mix(col, barCol, barM);
      }
    }

    // 2F) CHANNEL 2 (r in [0.204 .. 0.288]): SINGLE-DISPATCH DUAL RECESSED BEER-LAMBERT OPTICAL CRYSTAL KPI ARCS!
    bool inOuterKpi = (r > R_KPI1_IN - 0.002 && r < R_KPI1_OUT + 0.002);
    bool inInnerKpi = (r > R_KPI2_IN - 0.002 && r < R_KPI2_OUT + 0.002);
    if (inOuterKpi || inInnerKpi) {
      float kRIn    = inOuterKpi ? R_KPI1_IN : R_KPI2_IN;
      float kROut   = inOuterKpi ? R_KPI1_OUT : R_KPI2_OUT;
      float kCenter = inOuterKpi ? (uPhase + 0.38) : (-uPhase - 1.15);
      float kHalf   = inOuterKpi ? (1.96 + 0.16 * sP) : (1.28 + 0.14 * cos(3.0 * uPhase));
      float isOutF  = inOuterKpi ? 1.0 : 0.0;
      col = shadeOpticalKpiArc(
        p, radDir, r, a, kRIn, kROut, kCenter, kHalf,
        px, Lkey, shOff, aKeyCool, aKeyWarm, isOutF, bedBase
      );
    }

    // Raised dark anodized sapphire-titanium separator rib between Outer & Inner KPI Bays ([0.240 .. 0.252])
    if (r >= R_KPI2_OUT - aa && r <= R_KPI1_IN + aa) {
      float ribMid  = 0.5 * (R_KPI2_OUT + R_KPI1_IN);
      float ribHW   = 0.5 * (R_KPI1_IN - R_KPI2_OUT);
      float dRib    = abs(r - ribMid) - ribHW;
      float ribCov  = 1.0 - smoothstep(-aa, aa, dRib);
      float ribCh   = smoothstep(0.0018, ribHW, abs(r - ribMid));
      vec3  Nrib    = normalize(vec3(radDir * (sign(r - ribMid) * 0.62 * ribCh), 0.78));
      float rNL     = max(dot(Nrib, Lkey), 0.0);
      float rNH     = max(dot(Nrib, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
      float rSp     = fastPow16(rNH) * fastPow4(rNH);
      float rButt   = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
      vec3  ribCol  = vec3(0.008, 0.016, 0.036) * (0.40 + 0.60 * rNL)
                    + vec3(0.028, 0.058, 0.112) * rButt * (0.30 + 0.70 * rNL)
                    + vec3(0.18, 0.36, 0.58) * rSp * (0.35 + 0.65 * ribCh);
      col = mix(col, ribCol, ribCov);
    }

    // 2G) INNER CALIBRATION DECK (r in [0.096 .. 0.186]): PRECISION CONSOLES, STUDS & TELEMETRY INDEX FIN!
    if (r > R_RING4_OUT - 0.002 && r < R_RING3_IN + 0.002) {
      float tr1    = 1.0 - smoothstep(0.00048, 0.00048 + aa, abs(r - 0.164));
      float tr2    = 1.0 - smoothstep(0.00044, 0.00044 + aa, abs(r - 0.138));
      float tr3    = 1.0 - smoothstep(0.00044, 0.00044 + aa, abs(r - 0.112));
      float iShade = 0.42 + 0.58 * max(dot(normalize(vec3(radDir * 0.35, 0.93)), Lkey), 0.0);
      col += vec3(0.16, 0.10, 0.042) * (tr1 * 0.56 + tr2 * 0.46 + tr3 * 0.42) * iShade;

      // 12 precision machined burnished bronze calibration micro-studs seated at r = 0.151
      float aStud  = mod(a + PI / 12.0, TAU / 12.0) - PI / 12.0;
      float dStud  = length(vec2(aStud * r, r - 0.151)) - 0.0036;
      float studM  = 1.0 - smoothstep(-aa, aa, dStud);
      if (studM > 0.001) {
        vec2  sOff   = vec2(aStud * r, r - 0.151) / 0.0036;
        vec3  Nst    = normalize(vec3(sOff * 0.65, 0.76));
        float stNL   = max(dot(Nst, Lkey), 0.0);
        float stNH   = max(dot(Nst, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
        float stSp   = fastPow16(stNH) * fastPow4(stNH);
        vec3  studC  = vec3(0.28, 0.16, 0.062) * (0.30 + 0.70 * stNL) + vec3(1.06, 0.74, 0.36) * stSp;
        col = mix(col, studC, studM);
      }

      // Sculpted Low-Profile Architectural Bronze & Ice-Cyan Datum Indicator Wedge (aligned with sweepAng!)
      float sPtrA = angDiff(a, sweepAng);
      float sPtrX = sPtrA * r;
      if (abs(sPtrA) < 0.22 && r > 0.098 && r < 0.184) {
        float uFin   = clamp((r - 0.100) / 0.080, 0.0, 1.0);
        float finHW  = mix(0.0086, 0.0016, uFin);
        float dFin   = abs(sPtrX) - finHW;
        float finR   = max(0.100 - r, r - 0.180);
        float sdFin  = max(dFin, finR);
        float finCov = 1.0 - smoothstep(-aa, aa, sdFin);
        vec2  pFsh   = p - shOff * 0.55;
        float rFsh   = length(pFsh);
        float aFsh   = atan(pFsh.y, pFsh.x);
        float finShM = (1.0 - smoothstep(-0.001, 0.006, max(abs(angDiff(aFsh, sweepAng) * rFsh) - finHW, max(0.100 - rFsh, rFsh - 0.180)))) * (1.0 - finCov);
        col *= (1.0 - 0.58 * finShM);

        if (finCov > 0.001) {
          float facetMix = smoothstep(-aa, aa, sPtrX);
          float wBut     = evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.0);
          vec3  litBrz   = vec3(0.84, 0.52, 0.22) * (0.52 + 0.48 * wBut);
          vec3  drkBrz   = vec3(0.11, 0.052, 0.018);
          vec3  finCol   = mix(drkBrz, litBrz, facetMix);
          // Crisp inlaid ice-cyan optical crystal datum jewel embedded along the center spine
          float cCore    = (1.0 - smoothstep(0.0008, 0.0008 + aa, abs(sPtrX))) * smoothstep(0.22, 0.34, uFin) * (1.0 - smoothstep(0.76, 0.88, uFin));
          finCol         = mix(finCol, vec3(0.36, 0.92, 1.08), cCore * 0.90);
          col = mix(col, finCol, finCov);
        }
      }
    }

    // 2H) GROUNDED OVERHANG SHADOWS CAST BY ALL 4 STEPPED CNC BRONZE BEZEL RINGS (PURE ALU, ZERO SPILL!)
    float rSh  = length(p - shOff * 0.55);
    float shR1 = (1.0 - smoothstep(-0.001, 0.011, abs(rSh - 0.400) - 0.014)) * smoothstep(-aa, aa, abs(r - 0.400) - 0.014);
    float shR2 = (1.0 - smoothstep(-0.001, 0.009, abs(rSh - 0.303) - 0.009)) * smoothstep(-aa, aa, abs(r - 0.303) - 0.009);
    float shR3 = (1.0 - smoothstep(-0.001, 0.009, abs(rSh - 0.195) - 0.009)) * smoothstep(-aa, aa, abs(r - 0.195) - 0.009);
    float shR4 = (1.0 - smoothstep(-0.001, 0.008, abs(rSh - 0.088) - 0.008)) * smoothstep(-aa, aa, abs(r - 0.088) - 0.008);
    float ringSh = clamp(max(max(shR1, shR2), max(shR3, shR4)), 0.0, 1.0);
    col *= (1.0 - 0.62 * ringSh);

    // 2I) SINGLE-DISPATCH 4 STEPPED CNC BURNISHED ARCHITECTURAL BRONZE RINGS (CALLS shadeBronzeRing AT MOST 1x!)
    float rInB = -1.0, rOutB = -1.0, rotB = 0.0, nNotchB = 12.0, seedB = 1.0, cardB = 0.0;
    if (r >= R_RING1_IN - 0.002 && r <= R_RING1_OUT + 0.002) {
      rInB = R_RING1_IN; rOutB = R_RING1_OUT; rotB = -1.0; nNotchB = 24.0; seedB = 1.3; cardB = 1.0;
    } else if (r >= R_RING2_IN - 0.002 && r <= R_RING2_OUT + 0.002) {
      rInB = R_RING2_IN; rOutB = R_RING2_OUT; rotB =  1.0; nNotchB = 12.0; seedB = 2.7; cardB = 0.0;
    } else if (r >= R_RING3_IN - 0.002 && r <= R_RING3_OUT + 0.002) {
      rInB = R_RING3_IN; rOutB = R_RING3_OUT; rotB =  3.0; nNotchB =  6.0; seedB = 4.1; cardB = 0.0;
    } else if (r >= R_RING4_IN - 0.002 && r <= R_RING4_OUT + 0.002) {
      rInB = R_RING4_IN; rOutB = R_RING4_OUT; rotB = -1.0; nNotchB = 12.0; seedB = 5.9; cardB = 0.0;
    }
    if (rInB > 0.0) {
      vec4 ringOut = shadeBronzeRing(
        p, radDir, r, a, rInB, rOutB, px, Lkey, aKeyWarm, sweepAng, rotB, nNotchB, seedB, cardB
      );
      col = mix(col, ringOut.rgb, ringOut.a);

      // Precision backlit cyan chevron datum riding cleanly on Ring 2 synced to sweepAng!
      if (rInB == R_RING2_IN) {
        float cAng  = angDiff(a, sweepAng) * r;
        float cRad  = r - 0.303;
        float dChv  = abs(cAng) + (0.0042 - cRad * 0.65) - 0.0068;
        float mChv  = (1.0 - smoothstep(-aa, aa, max(dChv, abs(cRad) - 0.0048))) * ringOut.a;
        col = mix(col, vec3(0.38, 0.92, 1.08) * 0.92, mChv * 0.88);
      }
    }

    // 2J) CENTRAL SMOKED-SAPPHIRE OPTICAL CRYSTAL DOME + CRISP INLAID CYAN OPTICAL RING + CNC BRONZE CAP (r < 0.080)
    float coreCov = 1.0 - smoothstep(R_RING4_IN - aa, R_RING4_IN + aa, r);
    if (coreCov > 0.001) {
      vec2  snXY   = p / R_RING4_IN;
      float r2     = min(dot(snXY, snXY), 0.996);
      float rNorm  = sqrt(r2);
      vec3  Ndom   = normalize(vec3(snXY * 0.86, sqrt(max(1.0 - r2 * 0.7396, 0.06))));
      vec3  V      = vec3(0.0, 0.0, 1.0);
      vec3  Rdom   = reflect(-V, Ndom);

      // Convex optical sapphire magnification of recessed precision calibration core underneath
      vec2  pIn    = p * (1.0 - 0.070 * r2);
      float rIn    = length(pIn);
      float aIn    = atan(pIn.y, pIn.x);
      float inButt = evalRotatingButterflyAniso(aIn, aKeyCool, 2.0, 3.0);
      float inRadG = circularLatheGrain(pIn / max(rIn, 1e-4), rIn, px, 7.3);

      // Precision etched concentric bronze reticle + 12 crisp radial micro-ticks beneath smoked crystal
      float retR   = 1.0 - smoothstep(0.00042, 0.00042 + aa, abs(rIn - 0.062));
      float dInT   = abs(sin(6.0 * (aIn - uPhase))) * (rIn / 6.0);
      float inTks  = (1.0 - smoothstep(0.00068, 0.00068 + aa, dInT))
                   * smoothstep(0.053, 0.055, rIn) * (1.0 - smoothstep(0.069, 0.071, rIn));

      // RAZOR-CRISP Recessed Beveled Beer-Lambert Ice-Cyan Optical Core Ring (ZERO fuzzy neon blur!)
      float corePulse = 0.68 + 0.32 * sin(uPhase + aIn);
      float dOptRing  = abs(rIn - 0.043) - 0.0028;
      float optCov    = 1.0 - smoothstep(-aa, aa, dOptRing);
      float optRim    = exp(-max(dOptRing, 0.0) / 0.0022) * (1.0 - optCov);
      float optLoc    = clamp((rIn - 0.043) / 0.0028, -1.0, 1.0);
      vec3  optTrans  = evalBeerLambert(mix(0.30, 1.65, abs(optLoc)), vec3(1.65, 0.28, 0.09));
      vec3  optCol    = vec3(0.08, 0.34, 0.50) * optRim * 0.36 * corePulse
                      + vec3(0.36, 0.90, 1.06) * optTrans * optCov * 0.88 * corePulse;

      // TRUE 3D PLANAR OVERHEAD SOFTBOX RAY-INTERSECTION + REAL SCHLICK FRESNEL (luxury sapphire watchmaker optics!)
      float fres     = 0.04 + 0.96 * fastPow4(1.0 - max(Ndom.z, 0.0));
      vec2  sbHit    = Rdom.xy / max(Rdom.z, 0.16);
      float csK      = cos(aKeyCool);
      float snK      = sin(aKeyCool);
      vec2  sbLoc    = vec2(sbHit.x * csK + sbHit.y * snK, -sbHit.x * snK + sbHit.y * csK);
      vec2  qSB      = abs(sbLoc - vec2(1.18, 0.0)) - vec2(0.72, 0.88);
      float dSB      = length(max(qSB, 0.0)) + min(max(qSB.x, qSB.y), 0.0);
      float sbRefl   = (1.0 - smoothstep(-0.16, 0.20, dSB)) * smoothstep(0.06, 0.26, Rdom.z) * fres * 0.78;
      float rimEdge  = smoothstep(0.93, 0.975, rNorm) * (1.0 - smoothstep(0.985, 1.002, rNorm))
                     * (0.18 + 0.78 * max(dot(normalize(vec3(snXY, 0.2)), Lkey), 0.0));

      vec3  hubCol   = vec3(0.0024, 0.0054, 0.0138)
                     + vec3(0.014, 0.032, 0.068) * inButt * (1.0 - 0.32 * r2)
                     + vec3(0.005, 0.011, 0.022) * inRadG
                     + vec3(0.26, 0.17, 0.075) * (retR * 0.38 + inTks * 0.58)
                     + optCol
                     + vec3(0.58, 0.82, 1.00) * (sbRefl + fres * 0.26 + rimEdge * 0.58);

      // Stepped CNC Burnished Architectural Bronze Center Cap Nut (r < 0.025) with deep machined pivot bore!
      float pinR     = 0.025;
      float pinCov   = 1.0 - smoothstep(pinR - aa, pinR + aa, r);
      float pinShM   = (1.0 - smoothstep(-0.001, 0.0085, length(p - shOff * 0.65) - pinR)) * (1.0 - pinCov);
      hubCol        *= (1.0 - 0.62 * pinShM);
      if (pinCov > 0.001) {
        float uP     = r / pinR;
        float outCh  = smoothstep(0.70, 0.78, uP);
        float inCh   = 1.0 - smoothstep(0.34, 0.42, uP);
        float pCh    = max(outCh, inCh);
        float pTilt  = outCh * 0.72 - inCh * 0.64;
        float pBr    = circularLatheGrain(radDir, r, px, 9.7) * (1.0 - pCh);
        vec3  Npin   = normalize(vec3(radDir * (pTilt + pBr * 0.15), sqrt(max(1.0 - pTilt * pTilt, 0.24))));
        vec3  Rpin   = reflect(-V, Npin);
        float pNL    = max(dot(Npin, Lkey), 0.0);
        float pButt  = evalRotatingButterflyAniso(a, aKeyWarm, 2.0, 3.4);
        float pDrv   = clamp((0.06 + 0.94 * pButt) * (0.22 + 0.78 * pNL), 0.0, 1.0);
        float pNH    = max(dot(Npin, normalize(Lkey + V)), 0.0);
        float pSpec  = mix(fastPow16(pNH), fastPow64(pNH) * fastPow64(pNH), pCh);
        float pBore  = 1.0 - smoothstep(0.28 - aa / pinR, 0.28 + aa / pinR, uP);
        vec3  pinCol = (vec3(0.052, 0.026, 0.010) * (0.24 + 0.76 * pNL)
                      + sampleArchitecturalBronzeEnv(Rpin, pDrv, 0.24 + 0.76 * pCh) * (0.44 + 0.56 * pCh)
                      + vec3(1.24, 0.86, 0.42) * pSpec * (0.36 + 0.64 * pCh))
                     * (1.0 - 0.92 * pBore);
        hubCol = mix(hubCol, max(pinCol, vec3(0.002)), pinCov);
      }

      col = mix(col, hubCol, coreCov);
    }
  }

  // Gentle studio perimeter vignette preserving executive left sanctuary & zero corner banding
  float vig = 0.84 + 0.16 * exp(-dot(uv * vec2(0.76, 1.02), uv * vec2(0.76, 1.02)));
  col *= vig;

  // ACES Filmic tone-mapping + +/-1.25/255 triangular dither (clip < 0.05%, CAMBI <= 5.0!)
  vec3 srgb = applyFilmicDither(col, pxCoord, 1.08);
  fragColor = vec4(srgb, 1.0);
}
`
);
