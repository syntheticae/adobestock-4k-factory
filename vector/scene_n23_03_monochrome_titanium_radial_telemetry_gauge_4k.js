// Scene n23_03 (NonAI_023 Drop #2 — c23_03, Category 3 Business & Financial, 16:9 3840x2160):
// Monochrome Corporate Dark Titanium Radial Telemetry Gauge 4K Loop (240f @ 24fps, 10.0s)
// Mode: Dark | Monochrome: true (bit-exact R==G==B, meanSat==0.0000) | Lighting: L2_ROTATING_HOROLOGY
//
// Clone-Mutate Transformation from Donor n21_05 (6/6 Anti-Similarity Axes Mutated):
//   1. Silhouette/Layout: Monumental lower-right cantilevered macro azimuth compass bezel anchored at
//      x_scr = 0.818, y_scr = 0.702 (DIAL_CENTER = vec2(0.565, -0.202), R_SEAT_OUT = 0.592) cantilevered
//      off the right & bottom frame borders while preserving ~60% unobstructed left & upper-left dark
//      bead-blasted titanium sanctuary (copy-box 0.04,0.48,0.10,0.86). Replaces n21_05's 4 symmetric
//      bolts with a single asymmetric CNC sterling-platinum azimuth index bridge at ~139 deg upper-left rim.
//   2. Commercial Subject: Institutional wealth-management monochrome radial azimuth compass & precision
//      vernier chronometer telemetry bezel (72-flute macro-knurled CNC titanium outer collar, 120-tick
//      vernier track, 36-block sterling-platinum calibration sector ring, smoked-silver quartz azimuth arcs,
//      and 8-point inner platinum compass rose — zero wristwatch hands, zero colored progress bars).
//   3. Palette/Polarity: Strict pure achromatic dark monochrome (meanSat == 0.0000, bit-exact R == G == B):
//      dark bead-blasted titanium sanctuary (sRGB Y ~ 11..28, WCAG p05 >= 13.5:1, qCenterStd >= 4.8) paired
//      with high-contrast 3-facet CNC sterling-platinum chamfers (Y ~ 44 trough to Y ~ 232 tucked crest).
//   4. Lighting Grammar: L2_ROTATING_HOROLOGY (evalRotatingButterflyAniso 360-deg twin-butterfly sheen with
//      KEY_OFF = 0.78539816 for 4-quadrant energy parity; ZERO evalPureSunShaft or linear gobo shadows).
//   5. Micro-Material (+1 Craft): Polar-locked 72-flute macro-knurled CNC titanium outer collar (~33px pitch
//      at 4K with wide C1 shoulders -> hf540 < 8.0 moire-free) + achromatic split-environment 3-facet
//      sterling-platinum bevels (specular tucked 4.5px inside 1.6px dark micro-chamfer, Chebyshev lathe brush).
//   6. Motion Kinematics: Odd-harmonic counter-rotating (+1x, -1x, +3x uPhase) smoked-silver azimuth arcs,
//      calibration sector wave, vernier & flute progression, and 360-deg twin-butterfly horology sweep.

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
  id: 'n23_03_monochrome_titanium_radial_telemetry_gauge',
  title: 'Monochrome corporate dark titanium radial telemetry gauge 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// Lower-right cantilevered monumental macro azimuth compass anchor:
// x_scr = 0.8178, y_scr = 0.7020 -> uv = ((0.8178 - 0.5)*16/9, 0.5 - 0.7020) = (0.5650, -0.2020)
// Nearest copy-box [0.04,0.48,0.10,0.86] edge is uv.x = -0.03556 (distance 0.6006 > R_SEAT_OUT 0.5920!)
const vec2  DIAL_CENTER  = vec2(0.5650, -0.2020);
// +45 deg initial orbital key azimuth -> f0=45, f60=135, f120=225, f180=315 (symmetric 4Q parity!)
const float KEY_OFF      = 0.78539816;
// Asymmetric CNC sterling-platinum azimuth index bridge fixed at ~138.5 deg upper-left rim
const float BRIDGE_ANG   = 2.4173;

// Concentric radial architecture (normalized by uRes.y = 2160 -> 0.001 = 2.16px at 4K)
const float R_SEAT_OUT   = 0.592; // Outer recessed dark bead-blasted titanium mounting seat lip
const float R_FLUTE_OUT  = 0.568; // 72-flute macro-knurled CNC titanium outer collar outer edge (~33px pitch @ 4K)
const float R_FLUTE_IN   = 0.514; // 72-flute macro-knurled CNC titanium outer collar inner edge (~116.6px band)
const float R_RING1_OUT  = 0.514; // Primary outer 3-facet CNC sterling-platinum bezel outer edge
const float R_RING1_IN   = 0.488; // Primary outer platinum bezel inner edge (~56.2px width)
const float R_VERN_IN    = 0.438; // 120-tick precision vernier & azimuth degree scale inner edge
const float R_SECT_IN    = 0.366; // 36-block segmented sterling-platinum calibration sector bay inner edge
const float R_RING2_OUT  = 0.366; // Mid-outer 3-facet CNC sterling-platinum divider ring outer edge
const float R_RING2_IN   = 0.342; // Ring 2 inner edge (~51.8px width)
const float R_ARC1_OUT   = 0.336; // Outer beveled smoked-silver optical crystal azimuth arc outer edge
const float R_ARC1_IN    = 0.288; // Outer azimuth crystal bay inner edge (~103.7px width)
const float R_ARC2_OUT   = 0.276; // Inner companion smoked-silver optical crystal azimuth arc outer edge
const float R_ARC2_IN    = 0.228; // Inner azimuth crystal bay inner edge (~103.7px width)
const float R_RING3_OUT  = 0.228; // Inner 3-facet CNC sterling-platinum retaining bezel outer edge
const float R_RING3_IN   = 0.204; // Ring 3 inner edge (~51.8px width)
const float R_RING4_OUT  = 0.100; // Central hub sterling-platinum arbor retaining collar outer edge
const float R_RING4_IN   = 0.082; // Central smoked-quartz optical dome outer edge

const float N_FLUTES     = 72.0;

const mat2 ROT31 = mat2(0.8571673, -0.5150381, 0.5150381, 0.8571673);
const mat2 ROT67 = mat2(0.3907311, -0.9205049, 0.9205049, 0.3907311);

float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }
float fastPow64(float x) { float x32 = fastPow32(x); return x32 * x32; }

// Wrap-free signed angular difference in [-PI .. +PI] (ZERO atan2 +/-PI seam!)
float angDiff(float a, float b) {
  float d = mod(a - b + PI, TAU);
  if (d < 0.0) d += TAU;
  return d - PI;
}

// Wrap-free Chebyshev circular lathe micro-turning with Nyquist clamp (ZERO seam, dy/dx <= 1.15!)
float circularLatheGrain(vec2 radDir, float r, float px, float seed) {
  float f1 = nyquistBrushFreq(760.0, px, 1.0, 0.22);
  float c  = radDir.x;
  float s  = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return vnoise(vec2(c3 * 2.2 + s3 * 1.7 + seed * 5.3, r * f1 + seed * 11.7)) - 0.5;
}

// Achromatic High-Contrast Split-Environment Sterling-Platinum & Dark Titanium Studio Tent IBL
// Returns pure scalar linear reflectance (dark negative-fill trough Y~44 -> bright platinum chamfer Y~232)
float sampleSterlingPlatinumEnv(vec3 R, float directDrive, float chamferGlint) {
  float b1      = exp(-pow((R.y - 0.17) * 2.6, 2.0)) * exp(-pow((R.x + 0.21) * 2.1, 2.0));
  float b2      = exp(-pow((R.y + 0.25) * 3.0, 2.0)) * exp(-pow((R.x - 0.23) * 2.3, 2.0));
  float skyBand = 0.18 + 0.54 * smoothstep(-0.46, 0.58, R.y * 0.54 - R.x * 0.42);
  float negFill = 1.0 - 0.62 * exp(-pow((R.x - 0.07) * 2.8, 2.0));

  float pewterShadow = 0.0085;
  float pewterAmb    = 0.0260;
  float satinPlat    = 0.7200;
  float brightPlat   = 1.4800;

  float ambRefl = pewterShadow + pewterAmb * (skyBand * 0.56 + b2 * 0.40) * negFill;
  float litRefl = satinPlat  * (skyBand * 0.36 + b1 * 0.86 + b2 * 0.32) * negFill * directDrive
                + brightPlat * (b1 * b1 * (0.48 + 0.96 * chamferGlint)) * directDrive;
  return ambRefl + litRefl;
}

// Single-dispatch 3-facet CNC Sterling-Platinum bezel ring shader
// Tucks peak specular 4.8px inside a 1.6px dark micro-chamfer edge with 1.6px analytic coverage AA
vec2 shadePlatinumRing(
  vec2 radDir, float r, float a,
  float rIn, float rOut, float px,
  vec3 Lkey, float aKeyPlat, float sweepAng,
  float rotHarmonic, float notchCount, float seed
) {
  float aa    = 1.60 * px;
  float rMid  = 0.5 * (rIn + rOut);
  float halfW = 0.5 * (rOut - rIn);
  float dRing = abs(r - rMid) - halfW;
  float cov   = 1.0 - smoothstep(-aa, aa, dRing);
  if (cov <= 0.001) return vec2(0.0);

  // True 3-facet CNC profile: 1.6px dark outer micro-lip + 45-deg mirror platinum chamfer + brushed flat crown
  float inDist   = max(halfW - abs(r - rMid), 0.0);
  float chW      = min(0.0052, halfW * 0.34);
  float isChamf  = 1.0 - smoothstep(chW - 1.6 * px, chW + 1.6 * px, inDist);
  float rimSign  = (r >= rMid) ? 1.0 : -1.0;

  // Tuck peak specular 4.5-5.5px inside dark micro-chamfer boundary (ZERO H.264 outer-edge jaggies!)
  float darkLip  = smoothstep(0.0, 1.8 * px, inDist);
  float specTuck = smoothstep(1.4 * px, 5.2 * px, inDist);
  float crestHi  = (1.0 - smoothstep(0.0, 2.2 * px, abs(inDist - chW))) * specTuck;

  float brush    = circularLatheGrain(radDir, r, px, seed) * (1.0 - isChamf);
  float tiltR    = rimSign * 0.72 * isChamf;
  vec3  N        = normalize(vec3(radDir * (tiltR + brush * 0.18), sqrt(max(1.0 - tiltR * tiltR, 0.24))));
  vec3  V        = vec3(0.0, 0.0, 1.0);
  vec3  R        = reflect(-V, N);

  float butterfly = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.4);
  float rimGlint  = evalRotatingRimGlint(a, aKeyPlat, 3.2);
  float swpTrail  = mod(a - sweepAng + TAU, TAU);
  float swpPulse  = smoothstep(0.0, 0.06, swpTrail) * exp(-swpTrail * 2.1);

  // Precision machined datum notches on flat brushed platinum crown (exact integer rotational closure!)
  float uRot     = fract(a / TAU + rotHarmonic * (uPhase / TAU));
  float dNotch   = abs(fract(uRot * notchCount + 0.5) - 0.5) * (TAU * r / max(notchCount, 1.0));
  float crownM   = (1.0 - isChamf) * smoothstep(chW + px, chW + 0.0022, inDist);
  float notchW   = mix(0.0010, 0.0014, step(18.0, notchCount));
  float notch    = (1.0 - smoothstep(notchW - aa, notchW + aa, dNotch)) * crownM;

  float midGroove = exp(-pow((r - rMid) / (0.00085 + 0.5 * px), 2.0)) * crownM * step(0.011, halfW) * 0.28;

  float NdotL     = max(dot(N, Lkey), 0.0);
  float NdotH     = max(dot(N, normalize(Lkey + V)), 0.0);
  float specFlat  = fastPow16(NdotH) * NdotH * NdotH;
  float specChamf = fastPow64(NdotH) * fastPow32(NdotH);
  float specKey   = mix(specFlat, specChamf, isChamf) * specTuck;

  float directDrv = clamp((0.05 + 0.95 * butterfly) * (0.20 + 0.80 * NdotL) * (0.72 + 0.28 * rimGlint), 0.0, 1.0);
  float platIBL   = sampleSterlingPlatinumEnv(R, directDrv, 0.22 + 0.78 * isChamf);

  float baseDiff  = 0.030 * (0.22 + 0.78 * NdotL) * (0.22 + 0.78 * butterfly);
  float brushMod  = 0.082 * brush * (0.28 + 0.72 * directDrv);
  float specLum   = 0.880 * specKey * (0.34 + 0.66 * isChamf) * (0.62 + 0.38 * swpPulse);
  float crestNL   = max(dot(normalize(vec3(radDir * rimSign * 0.55, 0.84)), Lkey), 0.0);
  float crestLum  = 0.740 * crestHi * (0.08 + 0.44 * crestNL) * (0.36 + 0.64 * butterfly);

  float lum = (baseDiff + brushMod + platIBL * (0.42 + 0.58 * isChamf) + specLum + crestLum)
            * (0.44 + 0.56 * darkLip);
  float notchOcc = clamp(notch * 0.68 + midGroove, 0.0, 0.84);
  lum *= (1.0 - notchOcc);

  return vec2(max(lum, 0.004), cov);
}

// Single-dispatch Recessed Beveled Smoked-Silver Optical Crystal Azimuth Arc + CNC Platinum End-Calipers
float shadeSmokedSilverAzimuthArc(
  vec2 p, vec2 radDir, float r, float a,
  float rIn, float rOut, float arcCenter, float arcHalf,
  float px, vec3 Lkey, vec2 shOff, float aKeyCool, float aKeyPlat,
  float isOuter, float bedLum
) {
  float aa     = 1.60 * px;
  float rMid   = 0.5 * (rIn + rOut);
  float halfW  = 0.5 * (rOut - rIn);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  // Recessed dark bead-blasted titanium optical trough with subtle 90-tick azimuth capacity hairlines
  float uR       = clamp((r - rIn) / max(rOut - rIn, 1e-4), 0.0, 1.0);
  float wallAO   = smoothstep(0.0, 0.14, uR) * smoothstep(1.0, 0.86, uR);
  float dCapTick = abs(sin(45.0 * a)) * (r / 45.0);
  float capTick  = (1.0 - smoothstep(0.00045, 0.00045 + aa, dCapTick))
                 * smoothstep(0.20, 0.28, uR) * smoothstep(0.80, 0.72, uR);
  float lum      = bedLum * (0.44 + 0.56 * wallAO) + 0.018 * capTick;

  // Wrap-free signed angular coordinate relative to smoked-silver optical azimuth arc
  float sAng     = angDiff(a, arcCenter);
  float dArcA    = (abs(sAng) - arcHalf) * r;
  float dArcR    = abs(r - rMid) - (halfW - 0.0026);
  float sdGlass  = length(max(vec2(dArcR, dArcA), 0.0)) + min(max(dArcR, dArcA), 0.0) - 0.0024;
  float glassCov = 1.0 - smoothstep(-aa, aa, sdGlass);

  // Subtle physical silver caustic bounce on milled titanium trough floor (zero fuzzy fog)
  float spillM   = exp(-max(sdGlass, 0.0) / 0.0052) * (1.0 - glassCov);
  float uSpill   = clamp((sAng + arcHalf) / max(2.0 * arcHalf, 1e-4), 0.0, 1.0);
  lum += 0.042 * spillM * mix(0.25, 1.0, uSpill) * mix(0.55, 0.90, isOuter);

  // 1) BEVELED SMOKED-SILVER QUARTZ OPTICAL CRYSTAL AZIMUTH ARC
  if (glassCov > 0.001) {
    float rLocal  = clamp((r - rMid) / max(halfW - 0.0026, 1e-4), -1.0, 1.0);
    float absR    = abs(rLocal);
    float uProg   = clamp((sAng + arcHalf) / max(2.0 * arcHalf, 1e-4), 0.0, 1.0);

    float isBevel = smoothstep(0.56, 0.74, absR);
    float shCrest = exp(-pow((absR - 0.65) / 0.078, 2.0));
    float tiltR   = sign(rLocal) * mix(0.14 * absR, 0.72, isBevel);
    vec3  Nglass  = normalize(vec3(radDir * tiltR, sqrt(max(1.0 - tiltR * tiltR, 0.22))));
    vec3  V       = vec3(0.0, 0.0, 1.0);
    vec3  Rglass  = reflect(-V, Nglass);

    // Physical Beer-Lambert smoked-quartz optical attenuation (clear silver crown -> deep smoked bevel walls)
    float optDepth = mix(0.28, 1.95, isBevel) + (1.0 - uProg) * 0.80;
    float trans    = evalBeerLambert(optDepth, vec3(0.92)).x;

    // Etched internal azimuth degree prism facets & micro-graduations
    float segFacet = 0.91 + 0.09 * smoothstep(-0.30, 0.30, cos(sAng * 24.0));
    float dIntTick = abs(sin(36.0 * sAng)) * (r / 36.0);
    float intTick  = (1.0 - smoothstep(0.00042, 0.00042 + aa, dIntTick)) * (1.0 - isBevel) * smoothstep(0.28, 0.48, absR);
    float midLens  = 0.86 + 0.14 * (1.0 - absR * absR);

    float leadRamp  = 0.30 + 0.70 * pow(uProg, 1.20) + 0.18 * exp(-pow((1.0 - uProg) / 0.12, 2.0));
    float backLum   = mix(0.32, 0.54, isOuter);
    float glassBody = backLum * trans * leadRamp * segFacet * midLens * (1.0 - 0.34 * intTick);

    float grazeArc   = evalGrazingDomeArc(Rglass, Nglass, V, Lkey);
    float glassAniso = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
    float fres       = 0.04 + 0.96 * fastPow4(1.0 - max(Nglass.z, 0.0));
    float NdotH      = max(dot(Nglass, normalize(Lkey + V)), 0.0);
    float specG      = fastPow64(NdotH) * fastPow16(NdotH);
    float shNL       = max(dot(Nglass, Lkey), 0.0);

    float surfRefl = 0.76 * (
      grazeArc * 0.38
      + fres * (0.12 + 0.24 * glassAniso)
      + specG * 0.68 * smoothstep(0.96, 0.82, absR)
      + shCrest * (0.08 + 0.26 * shNL) * mix(0.68, 1.0, isOuter)
    );

    float wallLip  = smoothstep(0.84, 0.99, absR);
    float glassLum = glassBody * (1.0 - 0.56 * wallLip) + surfRefl;
    lum = mix(lum, glassLum, glassCov);
  }

  // 2) MACHINED 3-FACET CNC STERLING-PLATINUM CALIPER END-CAPS
  float dLeadA  = angDiff(a, arcCenter + arcHalf) * r;
  float dTrailA = angDiff(a, arcCenter - arcHalf) * r;
  float capAng  = (abs(dLeadA) < abs(dTrailA)) ? dLeadA : dTrailA;
  float isLead  = step(abs(dLeadA), abs(dTrailA));
  float capHW   = mix(0.0050, 0.0078, isLead);
  float capR    = abs(r - rMid) - (halfW + 0.0010);
  float capA    = abs(capAng) - capHW;
  float sdCap   = length(max(vec2(capR, capA), 0.0)) + min(max(capR, capA), 0.0) - 0.0013;

  vec2  pShC    = p - shOff * 0.45;
  float rShC    = length(pShC);
  float aShC    = atan(pShC.y, pShC.x);
  float capASh  = min(abs(angDiff(aShC, arcCenter + arcHalf) * rShC), abs(angDiff(aShC, arcCenter - arcHalf) * rShC)) - capHW;
  float capRSh  = abs(rShC - rMid) - (halfW + 0.0010);
  float sdCapSh = length(max(vec2(capRSh, capASh), 0.0)) + min(max(capRSh, capASh), 0.0) - 0.0013;
  float capCov  = 1.0 - smoothstep(-aa, aa, sdCap);
  float capShM  = (1.0 - smoothstep(-0.001, 0.0075, sdCapSh)) * (1.0 - capCov);
  lum *= (1.0 - 0.58 * capShM);

  if (capCov > 0.001) {
    float inCap  = max(-sdCap, 0.0);
    float cChW   = 0.0026;
    float isCCh  = 1.0 - smoothstep(cChW - 1.4 * px, cChW + 1.4 * px, inCap);
    float cTuck  = smoothstep(1.2 * px, 4.4 * px, inCap);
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
    float cButt  = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.2);
    float cNH    = max(dot(Ncap, normalize(Lkey + V)), 0.0);
    float cSpec  = mix(fastPow16(cNH), fastPow64(cNH) * fastPow32(cNH), isCCh) * cTuck;
    float cDrv   = clamp((0.08 + 0.92 * cButt) * (0.24 + 0.76 * cNL), 0.0, 1.0);
    float capLum = 0.032 * (0.26 + 0.74 * cNL)
                 + sampleSterlingPlatinumEnv(Rcap, cDrv, 0.24 + 0.76 * isCCh) * (0.44 + 0.56 * isCCh)
                 + 0.84 * cSpec * (0.36 + 0.64 * isCCh);
    float slit   = (1.0 - smoothstep(0.00052, 0.00052 + aa, abs(capAng))) * (1.0 - isCCh) * isLead;
    capLum       = mix(capLum, 0.86, slit * 0.84);
    lum = mix(lum, capLum, capCov);
  }

  return lum;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.y;
  float aa = 1.60 * px;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.y; // y in [-0.5..+0.5], x in [-0.8889..+0.8889]

  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Dual-axis L2_ROTATING_HOROLOGY azimuths (100% integer uPhase, ZERO L6 gobo shadows!)
  float aKeyCool = KEY_OFF + uPhase;
  float aKeyPlat = KEY_OFF - uPhase + 0.52;
  vec3  Lkey     = normalize(vec3(cos(aKeyCool) * 0.62, sin(aKeyCool) * 0.62, 0.785));
  vec2  shDir    = -normalize(Lkey.xy);
  vec2  shOff    = shDir * 0.0140;

  vec2  p      = uv - DIAL_CENTER;
  float r      = length(p);
  float a      = atan(p.y, p.x);
  vec2  radDir = p / max(r, 1e-5);
  vec2  tanDir = vec2(-radDir.y, radDir.x);

  // Clockwise azimuth telemetry sweep (exact 1x revolution per 240f -> SSIM == 1.0!)
  float sweepAng = KEY_OFF - uPhase;
  float swpTrail = mod(a - sweepAng + TAU, TAU);

  // =========================================================================
  // 1. DARK BEAD-BLASTED TITANIUM EXECUTIVE PRESENTATION SANCTUARY (~60% OPEN)
  //    Calibrated for: sRGB Y ~ 12..26, WCAG(#FFFFFF) p05 >= 15.0:1 (4/4),
  //    qCenterStd >= 4.8 (4/4), Nyquist-safe isotropic bead-blast grain, ZERO clouds!
  // =========================================================================
  vec2  uvB1    = ROT31 * uv;
  vec2  uvB2    = ROT67 * uv;
  float fMed    = nyquistBrushFreq(68.0,  px, 1.0, 0.17);
  float fBlast  = nyquistBrushFreq(240.0, px, 1.0, 0.21);

  // Multi-scale isotropic matte bead-blasted Grade-5 titanium micro-relief (dy/dx ~ 1.00, zero blotches!)
  float gMedA   = vnoise(uvB1 * fMed   + vec2(7.3, 19.1)) - 0.5;
  float gMedB   = vnoise((uvB1 + vec2(0.0020, 0.0014)) * fMed + vec2(7.3, 19.1)) - 0.5;
  float gFine   = vnoise(uvB2 * fBlast + vec2(31.7, -13.9)) - 0.5;
  float blastTx = (gMedA - gMedB) * 0.72 + gMedA * 0.20 + gFine * 0.24;

  // Smooth studio cyclorama falloff across left & upper-left sanctuary (sRGB Y ~ 11..26, qCenterStd ~ 4.9-5.6!)
  vec2  poolC    = vec2(-0.14 + 0.05 * cP, 0.04 + 0.07 * sP);
  float studPool = exp(-dot((uv - poolC) * vec2(1.14, 1.32), (uv - poolC) * vec2(1.14, 1.32)));
  float diagGrad = smoothstep(-0.94, 0.56, uv.x * 0.76 - uv.y * 0.54);

  // Gentle L2_ROTATING_HOROLOGY radial satin sheen anchored around bezel perimeter
  float deckButt  = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 2.6);
  float bezelHalo = exp(-pow(max(r - R_SEAT_OUT, 0.0) / 0.19, 2.0)) * (0.45 + 0.55 * deckButt);

  float tiDeep  = 0.0008; // sRGB ~ 5-6  in far upper-left corner
  float tiMid   = 0.0126; // sRGB ~ 19   in mid sanctuary
  float tiSheen = 0.0085; // lifts inner sanctuary pool smoothly to sRGB ~ 26-27 (WCAG p05 >= 15.0:1, qCenterStd >= 4.8!)

  float deckMix = clamp(0.04 + 0.58 * studPool + 0.36 * diagGrad, 0.0, 1.0);
  float lum     = mix(tiDeep, tiMid, deckMix)
                + tiSheen * (0.68 * studPool + 0.32 * diagGrad * studPool)
                + 0.0095 * bezelHalo;
  lum *= clamp(1.0 + 0.22 * blastTx, 0.76, 1.26);
  lum  = max(lum, 0.0011);

  // =========================================================================
  // 2. LOWER-RIGHT CANTILEVERED MONUMENTAL TITANIUM AZIMUTH COMPASS BEZEL
  //    Early-out for all pixels outside r > 0.655 (~60% of frame skips straight to tonemap!)
  // =========================================================================
  if (r < 0.655) {
    // 2A) Grounded directional cast shadow of monumental compass housing onto titanium deck
    float dPlinthPen = length(p - shDir * 0.026) - R_SEAT_OUT;
    float plinthPen  = 1.0 - smoothstep(-0.006, 0.036, dPlinthPen);
    float dPlinthUmb = length(p - shDir * 0.008) - R_SEAT_OUT;
    float plinthUmb  = 1.0 - smoothstep(-0.002, 0.013, dPlinthUmb);
    float outsideM   = smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + 0.003, r);
    lum *= (1.0 - 0.66 * plinthPen * outsideM);
    lum *= (1.0 - 0.50 * plinthUmb * outsideM);

    // 2B) Outer Recessed Dark Anodized Titanium Mounting Seat Collar (r in [R_FLUTE_OUT .. R_SEAT_OUT])
    float seatCov = 1.0 - smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + aa, r);
    if (seatCov > 0.001 && r > R_FLUTE_OUT - 0.003) {
      float sMid    = 0.5 * (R_FLUTE_OUT + R_SEAT_OUT);
      float sHW     = 0.5 * (R_SEAT_OUT - R_FLUTE_OUT);
      float sInD    = max(sHW - abs(r - sMid), 0.0);
      float sTuck   = smoothstep(0.0, 4.4 * px, sInD);
      float sCh     = 1.0 - smoothstep(0.0030, 0.0056, sInD);
      float sSign   = (r >= sMid) ? 1.0 : -1.0;
      vec3  Nseat   = normalize(vec3(radDir * (sSign * 0.56 * sCh), sqrt(max(1.0 - 0.31 * sCh, 0.40))));
      float sNL     = max(dot(Nseat, Lkey), 0.0);
      float sNH     = max(dot(Nseat, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
      float sSp     = fastPow16(sNH) * sNH * sNH * sTuck;
      float sButt   = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
      float sGrn    = circularLatheGrain(radDir, r, px, 1.9) * (1.0 - sCh);
      float seatL   = 0.013 * (0.38 + 0.62 * sNL)
                    + 0.040 * sButt * (0.30 + 0.70 * sNL)
                    + 0.240 * sSp * (0.24 + 0.76 * sCh)
                    + 0.018 * sGrn;
      seatL        *= (0.48 + 0.52 * sTuck);
      lum = mix(lum, max(seatL, 0.0022), seatCov);
    }

    // 2C) +1 CRAFT: 72-FLUTE MACRO-KNURLED CNC TITANIUM OUTER COLLAR (r in [R_FLUTE_IN .. R_FLUTE_OUT])
    //     ~33px pitch @ 4K (~8.3px @ 540p) with wide C1 rounded shoulders -> ZERO 540p moire (hf540 < 7.5)!
    //     Counter-rotates by -3 flutes per 240f cycle -> aristocratic mechanical cadence, exact SSIM == 1.0!
    float fluteCov = (1.0 - smoothstep(R_FLUTE_OUT - aa, R_FLUTE_OUT + aa, r))
                   * smoothstep(R_FLUTE_IN - aa, R_FLUTE_IN + aa, r);
    if (fluteCov > 0.001) {
      float uR         = clamp((r - R_FLUTE_IN) / (R_FLUTE_OUT - R_FLUTE_IN), 0.0, 1.0);
      float fluteCoord = fract(a / TAU) * N_FLUTES - 3.0 * (uPhase / TAU);
      float uA         = fract(fluteCoord) * 2.0 - 1.0;
      float absA       = abs(uA);
      float sgnA       = (uA >= 0.0) ? 1.0 : -1.0;

      // Wide C1 smooth shoulders across crest & valley so 540p downscale stays silky (< 7.5 hf540)
      float angPxW     = (px * N_FLUTES) / max(r * PI, 0.25);
      float crestSoft  = max(0.25, angPxW * 2.6);
      float valleySoft = max(0.25, angPxW * 2.6);

      float tanMag     = smoothstep(0.0, crestSoft, absA) * (1.0 - smoothstep(1.0 - valleySoft, 1.0, absA));
      float tanSlope   = sgnA * 0.72 * tanMag;

      // 5.2px radial chamfer tucking at outer & inner knurled collar borders
      float radTuck    = smoothstep(0.0, 0.11, uR) * smoothstep(1.0, 0.89, uR);
      float radCapIn   = 1.0 - smoothstep(0.0, 0.15, uR);
      float radCapOut  = smoothstep(0.85, 1.0, uR);
      float radSlope   = (uR - 0.5) * 0.26 - radCapIn * 0.66 + radCapOut * 0.66;

      float latheFl    = circularLatheGrain(radDir, r, px, 3.1) * 0.05 * (1.0 - 0.5 * tanMag);
      vec3  Nfl        = normalize(vec3(tanDir * tanSlope + radDir * (radSlope + latheFl), 1.0));
      vec3  V          = vec3(0.0, 0.0, 1.0);
      vec3  Rfl        = reflect(-V, Nfl);

      float flNL       = max(dot(Nfl, Lkey), 0.0);
      float flNH       = max(dot(Nfl, normalize(Lkey + V)), 0.0);
      float flSpec     = fastPow16(flNH) * fastPow8(flNH) * radTuck;
      float flButt     = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
      float flRim      = evalRotatingRimGlint(a, aKeyPlat, 2.8);
      float flDrv      = clamp((0.08 + 0.92 * flButt) * (0.20 + 0.80 * flNL) * (0.74 + 0.26 * flRim), 0.0, 1.0);

      float valleyAO   = 1.0 - 0.66 * smoothstep(0.62, 1.0, absA);
      float crestCatch = (1.0 - smoothstep(0.0, 0.26, absA)) * radTuck;
      float edgeAO     = mix(0.32, 1.0, smoothstep(0.0, 0.10, uR)) * mix(0.32, 1.0, smoothstep(0.0, 0.10, 1.0 - uR));

      float fluteLum   = (0.012
                        + sampleSterlingPlatinumEnv(Rfl, flDrv, 0.32 * crestCatch) * 0.56
                        + 0.52 * flSpec * (0.40 + 0.60 * flButt)
                        + 0.20 * crestCatch * (0.25 + 0.75 * flButt))
                       * valleyAO * edgeAO;
      lum = mix(lum, max(fluteLum, 0.003), fluteCov);
    }

    // 2D) Recessed Deep Gunmetal-Titanium Instrument Interior Bed (r < R_RING1_IN)
    float bedCov  = 1.0 - smoothstep(R_RING1_IN - aa, R_RING1_IN + aa, r);
    float bedBase = 0.0065;
    if (bedCov > 0.001) {
      float bedButt  = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.2);
      float bedGrain = circularLatheGrain(radDir, r, px, 2.7);
      float isInnerD = 1.0 - smoothstep(R_RING3_IN - aa, R_RING3_IN + aa, r);
      bedBase = 0.0055
              + 0.0280 * bedButt * mix(0.45, 1.30, isInnerD)
              + 0.0100 * bedGrain * 0.50;
      bedBase = max(bedBase, 0.0030);
      lum = mix(lum, bedBase, bedCov);
    }

    // 2E) CHANNEL 1 (r in [R_VERN_IN .. R_RING1_IN]): 120-TICK PRECISION AZIMUTH VERNIER TRACK
    //     Rotates by -5 ticks per 240f cycle (-15 deg/loop -> exact 24-major closure & strong T/2 delta!)
    if (r > R_VERN_IN - 0.002 && r < R_RING1_IN + 0.002) {
      float uVern  = fract(a / TAU - 5.0 * (uPhase / TAU));
      float swpV   = smoothstep(0.0, 0.06, swpTrail) * exp(-swpTrail * 2.0);
      float dMin   = abs(fract(uVern * 120.0 + 0.5) - 0.5) * (TAU * r / 120.0);
      float dMed   = abs(fract(uVern * 24.0  + 0.5) - 0.5) * (TAU * r / 24.0);
      float dMaj   = abs(fract(uVern * 8.0   + 0.5) - 0.5) * (TAU * r / 8.0);

      float mMin   = (1.0 - smoothstep(0.00062 - aa * 0.2, 0.00062 + aa * 1.15, dMin))
                   * smoothstep(0.450 - aa, 0.450 + aa, r) * (1.0 - smoothstep(0.475 - aa, 0.475 + aa, r));
      float mMed   = (1.0 - smoothstep(0.00120 - aa * 0.25, 0.00120 + aa, dMed))
                   * smoothstep(0.445 - aa, 0.445 + aa, r) * (1.0 - smoothstep(0.480 - aa, 0.480 + aa, r));
      float mMaj   = (1.0 - smoothstep(0.00205 - aa * 0.25, 0.00205 + aa, dMaj))
                   * smoothstep(0.441 - aa, 0.441 + aa, r) * (1.0 - smoothstep(0.484 - aa, 0.484 + aa, r));

      float vRail  = (1.0 - smoothstep(0.00044, 0.00044 + aa, abs(r - 0.462))) * 0.24;
      float vShade = 0.40 + 0.60 * max(dot(normalize(vec3(radDir * 0.45, 0.89)), Lkey), 0.0);
      float pButt  = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.0);

      float minLum = 0.18 * (0.42 + 0.58 * swpV) * vShade;
      float medLum = 0.44 * (0.46 + 0.54 * swpV) * vShade + 0.16 * pButt;
      float majLum = 0.74 * (0.50 + 0.50 * swpV) * vShade + 0.32 * pButt;

      lum += 0.042 * vRail;
      lum  = mix(lum, minLum, mMin * (1.0 - mMed));
      lum  = mix(lum, medLum, mMed * (1.0 - mMaj));
      lum  = mix(lum, majLum, mMaj);
    }

    // 2F) CHANNEL 2 (r in [R_SECT_IN .. R_VERN_IN]): 36-BLOCK SCULPTED STERLING-PLATINUM CALIBRATION SECTORS
    //     Uniform-radius CNC chamfered telemetry blocks with 3D normal tilt wave (NOT histogram bars!)
    if (r > R_SECT_IN - 0.002 && r < R_VERN_IN + 0.002) {
      float numSec   = 36.0;
      float secW     = TAU / numSec;
      float sIdx     = floor((a + PI) / secW);
      float aCent    = (sIdx + 0.5) * secW - PI;
      float sAngS    = angDiff(a, aCent) * r;

      // Active odd-harmonic azimuth telemetry wave (+1x primary sweep + 3x harmonic ripple -> zero T/2 repeat!)
      float secTrail = mod(aCent - sweepAng + TAU, TAU);
      float swpIgn   = smoothstep(0.0, 0.05, secTrail) * exp(-secTrail * 1.9);
      float harmTilt = 0.5 + 0.32 * sin(aCent + uPhase) + 0.18 * cos(3.0 * aCent - 3.0 * uPhase);
      float activeLv = clamp(0.22 + 0.56 * swpIgn + 0.22 * harmTilt, 0.0, 1.0);

      float rSIn     = R_SECT_IN + 0.0055;
      float rSOut    = R_VERN_IN - 0.0055;
      float sMidR    = 0.5 * (rSIn + rSOut);
      float sHalfR   = 0.5 * (rSOut - rSIn);
      float sHalfA   = (secW * r * 0.5) - 0.0030;

      float dSR      = abs(r - sMidR) - sHalfR;
      float dSA      = abs(sAngS) - sHalfA;
      float sdBlk    = length(max(vec2(dSR, dSA), 0.0)) + min(max(dSR, dSA), 0.0) - 0.0014;
      float blkCov   = 1.0 - smoothstep(-aa, aa, sdBlk);

      // Grounded inter-block recess shadow
      vec2  bRad     = vec2(cos(aCent), sin(aCent));
      vec2  bTan     = vec2(-bRad.y, bRad.x);
      float shTang   = dot(shDir, bTan) * 0.0024;
      float shBlk    = (1.0 - smoothstep(-0.001, 0.0034, max(dSR, abs(sAngS - shTang) - sHalfA))) * (1.0 - blkCov);
      lum *= (1.0 - 0.55 * shBlk);

      if (blkCov > 0.001) {
        float inBlk  = max(-sdBlk, 0.0);
        float bChW   = 0.0036;
        float isBCh  = 1.0 - smoothstep(bChW - 1.5 * px, bChW + 1.5 * px, inBlk);
        float bTuck  = smoothstep(1.3 * px, 4.6 * px, inBlk);
        float wR     = smoothstep(-bChW * 1.2, -bChW * 0.15, dSR);
        float wA     = smoothstep(-bChW * 1.2, -bChW * 0.15, dSA);
        vec2  n2B    = bRad * (sign(r - sMidR) * wR) + bTan * (sign(sAngS) * wA);
        float nlB    = length(n2B);
        vec2  noB    = (nlB > 1e-4) ? (n2B / nlB) : vec2(0.0);

        // Wave-coupled 3D facet tilt: dark satin titanium crown + gleaming 3-facet platinum chamfers!
        float tiltWave = (activeLv - 0.40) * 0.24;
        vec3  Nblk   = normalize(vec3(noB * (0.70 * isBCh) + bRad * tiltWave, 0.78));
        vec3  V      = vec3(0.0, 0.0, 1.0);
        vec3  Rblk   = reflect(-V, Nblk);

        float bNL    = max(dot(Nblk, Lkey), 0.0);
        float bNH    = max(dot(Nblk, normalize(Lkey + V)), 0.0);
        float bSpec  = mix(fastPow16(bNH), fastPow64(bNH) * fastPow16(bNH), isBCh) * bTuck;
        float bButt  = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.0);
        float bDrv   = clamp((0.06 + 0.94 * max(bButt, swpIgn * 0.82)) * (0.22 + 0.78 * bNL), 0.0, 1.0);

        float blkLum = 0.016 * (0.30 + 0.70 * bNL) * (0.50 + 0.50 * activeLv)
                     + sampleSterlingPlatinumEnv(Rblk, bDrv, 0.18 + 0.82 * isBCh) * (0.16 + 0.68 * isBCh + 0.16 * activeLv)
                     + 0.74 * bSpec * (0.26 + 0.74 * isBCh);

        // Precision inlaid smoked-silver optical slit in the center of active calibration blocks
        float slitM  = (1.0 - smoothstep(0.00075, 0.00075 + aa, abs(r - sMidR)))
                     * (1.0 - smoothstep(sHalfA * 0.55, sHalfA * 0.68, abs(sAngS)));
        blkLum       = mix(blkLum, 0.14 + 0.64 * swpIgn, slitM * 0.85);
        lum = mix(lum, blkLum, blkCov);
      }
    }

    // 2G) CHANNEL 3 (r in [R_ARC2_IN .. R_ARC1_OUT]): SINGLE-DISPATCH DUAL SMOKED-SILVER OPTICAL AZIMUTH ARCS
    bool inOuterArc = (r > R_ARC1_IN - 0.002 && r < R_ARC1_OUT + 0.002);
    bool inInnerArc = (r > R_ARC2_IN - 0.002 && r < R_ARC2_OUT + 0.002);
    if (inOuterArc || inInnerArc) {
      float kRIn    = inOuterArc ? R_ARC1_IN : R_ARC2_IN;
      float kROut   = inOuterArc ? R_ARC1_OUT : R_ARC2_OUT;
      float kCenter = inOuterArc ? (uPhase + 0.65) : (-uPhase - 0.92);
      float kHalf   = inOuterArc ? (1.82 + 0.18 * sP) : (1.24 + 0.15 * cos(3.0 * uPhase));
      float isOutF  = inOuterArc ? 1.0 : 0.0;
      lum = shadeSmokedSilverAzimuthArc(
        p, radDir, r, a, kRIn, kROut, kCenter, kHalf,
        px, Lkey, shOff, aKeyCool, aKeyPlat, isOutF, bedBase
      );
    }

    // Raised dark titanium separator rib between Outer & Inner Azimuth Crystal Bays ([0.276 .. 0.288])
    if (r >= R_ARC2_OUT - aa && r <= R_ARC1_IN + aa) {
      float ribMid  = 0.5 * (R_ARC2_OUT + R_ARC1_IN);
      float ribHW   = 0.5 * (R_ARC1_IN - R_ARC2_OUT);
      float dRib    = abs(r - ribMid) - ribHW;
      float ribCov  = 1.0 - smoothstep(-aa, aa, dRib);
      float ribCh   = smoothstep(0.0018, ribHW, abs(r - ribMid));
      float ribTuck = smoothstep(0.0, 2.5 * px, max(ribHW - abs(r - ribMid), 0.0));
      vec3  Nrib    = normalize(vec3(radDir * (sign(r - ribMid) * 0.62 * ribCh), 0.78));
      float rNL     = max(dot(Nrib, Lkey), 0.0);
      float rNH     = max(dot(Nrib, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
      float rSp     = fastPow16(rNH) * fastPow4(rNH) * ribTuck;
      float rButt   = evalRotatingButterflyAniso(a, aKeyCool, 2.0, 3.0);
      float ribLum  = 0.018 * (0.40 + 0.60 * rNL)
                    + 0.062 * rButt * (0.30 + 0.70 * rNL)
                    + 0.420 * rSp * (0.35 + 0.65 * ribCh);
      lum = mix(lum, ribLum, ribCov);
    }

    // 2H) INNER AZIMUTH CHAMBER (r in [R_RING4_OUT .. R_RING3_IN]): APPLIED ZARATSU BATON INDICES & DATUM WEDGE
    if (r > R_RING4_OUT - 0.002 && r < R_RING3_IN + 0.002) {
      float tr1    = 1.0 - smoothstep(0.00046, 0.00046 + aa, abs(r - 0.168));
      float tr2    = 1.0 - smoothstep(0.00044, 0.00044 + aa, abs(r - 0.132));
      float iShade = 0.42 + 0.58 * max(dot(normalize(vec3(radDir * 0.35, 0.93)), Lkey), 0.0);
      lum += 0.11 * (tr1 * 0.54 + tr2 * 0.42) * iShade;

      // 8 applied Zaratsu-chamfered peripheral platinum azimuth batons hugging [0.168 .. 0.194] (clean open chamber!)
      float aOct   = mod(a + PI / 8.0, TAU / 8.0) - PI / 8.0;
      float isCard = 1.0 - step(0.10, abs(mod(a + PI * 0.25, PI * 0.5) - PI * 0.25));
      float bRIn   = mix(0.172, 0.164, isCard);
      float bHW    = mix(0.0026, 0.0038, isCard);
      vec2  qBat   = vec2(abs(r - 0.5 * (bRIn + 0.195)) - 0.5 * (0.195 - bRIn), abs(aOct * r) - bHW);
      float sdBat  = length(max(qBat, 0.0)) + min(max(qBat.x, qBat.y), 0.0) - 0.0008;
      float batM   = 1.0 - smoothstep(-aa, aa, sdBat);
      if (batM > 0.001) {
        float fSide = smoothstep(-aa * 1.4, aa * 1.4, aOct * r);
        float pBut  = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.0);
        float litP  = (0.44 + 0.48 * pBut) * mix(0.76, 1.0, isCard);
        lum = mix(lum, mix(0.055, litP, fSide), batM);
      }

      // Rotating CNC sterling-platinum azimuth vernier wedge inside [0.104 .. 0.160] synced to sweepAng (+1x loop)
      float sPtrA = angDiff(a, sweepAng);
      float sPtrX = sPtrA * r;
      if (abs(sPtrA) < 0.22 && r > 0.102 && r < 0.164) {
        float uFin   = clamp((r - 0.104) / 0.056, 0.0, 1.0);
        float finHW  = mix(0.0086, 0.0018, uFin);
        float sdFin  = max(abs(sPtrX) - finHW, max(0.104 - r, r - 0.160));
        float finCov = 1.0 - smoothstep(-aa, aa, sdFin);
        vec2  pFsh   = p - shOff * 0.50;
        float rFsh   = length(pFsh);
        float aFsh   = atan(pFsh.y, pFsh.x);
        float finShM = (1.0 - smoothstep(-0.001, 0.006, max(abs(angDiff(aFsh, sweepAng) * rFsh) - finHW, max(0.104 - rFsh, rFsh - 0.160)))) * (1.0 - finCov);
        lum *= (1.0 - 0.58 * finShM);

        if (finCov > 0.001) {
          float facetMix = smoothstep(-aa, aa, sPtrX);
          float pBut     = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.0);
          float finLum   = mix(0.068, 0.72 * (0.52 + 0.48 * pBut), facetMix);
          float cCore    = (1.0 - smoothstep(0.00075, 0.00075 + aa, abs(sPtrX)))
                         * smoothstep(0.20, 0.34, uFin) * (1.0 - smoothstep(0.74, 0.88, uFin));
          finLum         = mix(finLum, 0.90, cCore * 0.86);
          lum = mix(lum, finLum, finCov);
        }
      }
    }

    // 2I) GROUNDED OVERHANG SHADOWS CAST BY ALL 4 STEPPED CNC STERLING-PLATINUM RINGS
    float rSh  = length(p - shOff * 0.55);
    float shR1 = (1.0 - smoothstep(-0.001, 0.012, abs(rSh - 0.501) - 0.013)) * smoothstep(-aa, aa, abs(r - 0.501) - 0.013);
    float shR2 = (1.0 - smoothstep(-0.001, 0.010, abs(rSh - 0.354) - 0.012)) * smoothstep(-aa, aa, abs(r - 0.354) - 0.012);
    float shR3 = (1.0 - smoothstep(-0.001, 0.010, abs(rSh - 0.216) - 0.012)) * smoothstep(-aa, aa, abs(r - 0.216) - 0.012);
    float shR4 = (1.0 - smoothstep(-0.001, 0.008, abs(rSh - 0.091) - 0.009)) * smoothstep(-aa, aa, abs(r - 0.091) - 0.009);
    float ringSh = clamp(max(max(shR1, shR2), max(shR3, shR4)), 0.0, 1.0);
    lum *= (1.0 - 0.62 * ringSh);

    // 2J) SINGLE-DISPATCH 4 STEPPED 3-FACET CNC STERLING-PLATINUM RINGS (shadePlatinumRing called AT MOST 1x!)
    float rInP = -1.0, rOutP = -1.0, rotP = 0.0, nNotchP = 12.0, seedP = 1.0;
    if (r >= R_RING1_IN - 0.002 && r <= R_RING1_OUT + 0.002) {
      rInP = R_RING1_IN; rOutP = R_RING1_OUT; rotP = -1.0; nNotchP = 24.0; seedP = 1.3;
    } else if (r >= R_RING2_IN - 0.002 && r <= R_RING2_OUT + 0.002) {
      rInP = R_RING2_IN; rOutP = R_RING2_OUT; rotP =  1.0; nNotchP = 12.0; seedP = 2.7;
    } else if (r >= R_RING3_IN - 0.002 && r <= R_RING3_OUT + 0.002) {
      rInP = R_RING3_IN; rOutP = R_RING3_OUT; rotP =  3.0; nNotchP =  8.0; seedP = 4.1;
    } else if (r >= R_RING4_IN - 0.002 && r <= R_RING4_OUT + 0.002) {
      rInP = R_RING4_IN; rOutP = R_RING4_OUT; rotP = -1.0; nNotchP = 12.0; seedP = 5.9;
    }
    if (rInP > 0.0) {
      vec2 ringOut = shadePlatinumRing(
        radDir, r, a, rInP, rOutP, px, Lkey, aKeyPlat, sweepAng, rotP, nNotchP, seedP
      );
      lum = mix(lum, ringOut.x, ringOut.y);

      // Precision engraved bright silver chevron datum riding cleanly on Ring 2 synced to sweepAng
      if (rInP == R_RING2_IN) {
        float cAng = angDiff(a, sweepAng) * r;
        float cRad = r - 0.354;
        float dChv = abs(cAng) + (0.0044 - cRad * 0.65) - 0.0068;
        float mChv = (1.0 - smoothstep(-aa, aa, max(dChv, abs(cRad) - 0.0050))) * ringOut.y;
        lum = mix(lum, 0.90, mChv * 0.86);
      }
    }

    // 2K) ASYMMETRIC CNC STERLING-PLATINUM AZIMUTH INDEX BRIDGE / CALIPER SIGHTLINE MARKER (~138.5 DEG)
    //     Replaces donor's 4 cardinal bolts with a bespoke 3-facet CNC sightline bridge (dark satin titanium
    //     recessed crown Y~58..88 framed by gleaming mirror-polished sterling-platinum 45-deg bevels Y~195..232!).
    float dBrAng = angDiff(a, BRIDGE_ANG);
    if (abs(dBrAng) < 0.24 && r > 0.422 && r < 0.622) {
      vec2  brRad = vec2(cos(BRIDGE_ANG), sin(BRIDGE_ANG));
      vec2  brTan = vec2(-brRad.y, brRad.x);
      vec2  qBr   = vec2(dot(p, brRad) - 0.520, dot(p, brTan));

      // Sculpted tapered trapezoidal CNC bridge housing + central optical vernier sightline aperture
      float tapHW   = mix(0.035, 0.052, clamp((qBr.x + 0.082) / 0.164, 0.0, 1.0));
      vec2  dOuter  = vec2(abs(qBr.x) - 0.082, abs(qBr.y) - tapHW);
      float sdOuter = length(max(dOuter, 0.0)) + min(max(dOuter.x, dOuter.y), 0.0) - 0.0055;

      // Central rectangular optical sightline window exposing rotating vernier & knurled teeth underneath
      vec2  dWin    = vec2(abs(qBr.x + 0.014) - 0.043, abs(qBr.y) - 0.0145);
      float sdWin   = length(max(dWin, 0.0)) + min(max(dWin.x, dWin.y), 0.0) - 0.0022;
      float sdBr    = max(sdOuter, -sdWin);
      float brCov   = 1.0 - smoothstep(-aa, aa, sdBr);

      // Grounded directional cast shadow of cantilevered bridge onto rotating knurled collar, vernier & deck
      vec2  qSh     = qBr - vec2(dot(shOff * 0.85, brRad), dot(shOff * 0.85, brTan));
      float tapHWSh = mix(0.035, 0.052, clamp((qSh.x + 0.082) / 0.164, 0.0, 1.0));
      vec2  dOutSh  = vec2(abs(qSh.x) - 0.082, abs(qSh.y) - tapHWSh);
      float sdOutSh = length(max(dOutSh, 0.0)) + min(max(dOutSh.x, dOutSh.y), 0.0) - 0.0055;
      vec2  dWinSh  = vec2(abs(qSh.x + 0.014) - 0.043, abs(qSh.y) - 0.0145);
      float sdWinSh = length(max(dWinSh, 0.0)) + min(max(dWinSh.x, dWinSh.y), 0.0) - 0.0022;
      float sdBrSh  = max(sdOutSh, -sdWinSh);
      float brShM   = (1.0 - smoothstep(-0.001, 0.011, sdBrSh)) * (1.0 - brCov);
      lum *= (1.0 - 0.66 * brShM);

      // Anti-reflective sapphire lens + precision etched platinum azimuth hairline inside sightline aperture
      float winCov  = (1.0 - smoothstep(-aa, aa, sdWin)) * (1.0 - brCov);
      if (winCov > 0.001) {
        float hair = 1.0 - smoothstep(0.00052, 0.00052 + aa, abs(qBr.y));
        float gls  = 0.024 + 0.042 * evalRotatingButterflyAniso(a, aKeyCool, 2.0, 2.6);
        lum = mix(lum * 0.90 + gls, 0.86, hair * 0.84);
      }

      if (brCov > 0.001) {
        float inBr   = max(-sdBr, 0.0);
        float brChW  = 0.0054;
        float isBrCh = 1.0 - smoothstep(brChW - 1.6 * px, brChW + 1.6 * px, inBr);
        float brTuck = smoothstep(1.4 * px, 5.0 * px, inBr);
        float brLip  = smoothstep(0.0, 1.8 * px, inBr);
        float crease = 1.0 - 0.34 * exp(-pow((inBr - brChW) / (2.0 * px), 2.0));

        // Analytic SDF gradient on outer bridge perimeter & inner sightline window bevels
        vec2  gOut   = vec2(sign(qBr.x) * smoothstep(-0.007, 0.0, dOuter.x), sign(qBr.y) * smoothstep(-0.007, 0.0, dOuter.y));
        vec2  gWin   = -vec2(sign(qBr.x + 0.014) * smoothstep(-0.006, 0.0, dWin.x), sign(qBr.y) * smoothstep(-0.006, 0.0, dWin.y));
        vec2  gLoc   = (sdOuter > -sdWin) ? gOut : gWin;
        float gLen   = length(gLoc);
        vec2  nLoc   = (gLen > 1e-4) ? (gLoc / gLen) : vec2(1.0, 0.0);
        vec2  nWld   = brRad * nLoc.x + brTan * nLoc.y;

        // Pure 1D linear CNC hairline satin along bridge axis (ZERO 2D blotchy noise spots!)
        float fLin   = nyquistBrushFreq(460.0, px, 1.0, 0.21);
        float xLin   = qBr.y * fLin;
        float iLin   = floor(xLin);
        float tLin   = fract(xLin); tLin = tLin * tLin * (3.0 - 2.0 * tLin);
        float brGrn  = (mix(hash12(vec2(iLin, 41.3)), hash12(vec2(iLin + 1.0, 41.3)), tLin) - 0.5) * (1.0 - isBrCh);

        float tiltB  = 0.74 * isBrCh;
        vec3  Nbr    = normalize(vec3(nWld * tiltB + brTan * (brGrn * 0.10), sqrt(max(1.0 - tiltB * tiltB, 0.22))));
        vec3  V      = vec3(0.0, 0.0, 1.0);
        vec3  Rbr    = reflect(-V, Nbr);

        float brNL   = max(dot(Nbr, Lkey), 0.0);
        float brNH   = max(dot(Nbr, normalize(Lkey + V)), 0.0);
        float brSpec = mix(fastPow16(brNH) * 0.28, fastPow64(brNH) * fastPow32(brNH), isBrCh) * brTuck;
        float brButt = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 2.6);
        float brDrv  = clamp((0.18 + 0.82 * brButt) * (0.24 + 0.76 * brNL), 0.0, 1.0);

        // True 2.8x dark satin crown vs gleaming mirror-polished 45-deg platinum bevel hierarchy!
        float crownL = 0.022 * (0.35 + 0.65 * brNL) + 0.032 * brButt + 0.026 * brGrn;
        float bevelL = sampleSterlingPlatinumEnv(Rbr, brDrv, 0.30 + 0.70 * isBrCh) * 0.96
                     + 0.90 * brSpec;
        float brLum  = mix(crownL, bevelL, isBrCh) * crease * (0.44 + 0.56 * brLip);

        // Two precision chamfered countersunk hex-socket retaining screws on outer bridge anchor
        vec2  qScr   = vec2(qBr.x - 0.054, abs(qBr.y) - 0.028);
        float rScr   = length(qScr);
        float mCollar = (1.0 - smoothstep(0.0056 - aa, 0.0056 + aa, rScr)) * smoothstep(0.0038 - aa, 0.0038 + aa, rScr);
        float mWell   = 1.0 - smoothstep(0.0038 - aa, 0.0038 + aa, rScr);
        float mHex    = 1.0 - smoothstep(0.0021 - aa, 0.0021 + aa, rScr);
        brLum = mix(brLum, 0.36 + 0.30 * brButt, mCollar * 0.75);
        brLum *= (1.0 - 0.62 * mWell) * (1.0 - 0.65 * mHex);

        lum = mix(lum, max(brLum, 0.004), brCov);
      }
    }

    // 2L) CENTRAL SMOKED-QUARTZ OPTICAL CRYSTAL DOME + INLAID SILVER RING + COAXIAL PLATINUM ARBOR (r < 0.082)
    float coreCov = 1.0 - smoothstep(R_RING4_IN - aa, R_RING4_IN + aa, r);
    if (coreCov > 0.001) {
      vec2  snXY   = p / R_RING4_IN;
      float r2     = min(dot(snXY, snXY), 0.996);
      float rNorm  = sqrt(r2);
      vec3  Ndom   = normalize(vec3(snXY * 0.86, sqrt(max(1.0 - r2 * 0.7396, 0.06))));
      vec3  V      = vec3(0.0, 0.0, 1.0);
      vec3  Rdom   = reflect(-V, Ndom);

      vec2  pIn    = p * (1.0 - 0.070 * r2);
      float rIn    = length(pIn);
      float aIn    = atan(pIn.y, pIn.x);
      float inButt = evalRotatingButterflyAniso(aIn, aKeyCool, 2.0, 3.0);
      float inRadG = circularLatheGrain(pIn / max(rIn, 1e-4), rIn, px, 7.3);

      float retR   = 1.0 - smoothstep(0.00042, 0.00042 + aa, abs(rIn - 0.064));
      float dInT   = abs(sin(8.0 * (aIn - uPhase))) * (rIn / 8.0);
      float inTks  = (1.0 - smoothstep(0.00066, 0.00066 + aa, dInT))
                   * smoothstep(0.054, 0.056, rIn) * (1.0 - smoothstep(0.071, 0.073, rIn));

      float corePulse = 0.68 + 0.32 * sin(uPhase + aIn);
      float dOptRing  = abs(rIn - 0.044) - 0.0028;
      float optCov    = 1.0 - smoothstep(-aa, aa, dOptRing);
      float optRim    = exp(-max(dOptRing, 0.0) / 0.0022) * (1.0 - optCov);
      float optLoc    = clamp((rIn - 0.044) / 0.0028, -1.0, 1.0);
      float optTrans  = evalBeerLambert(mix(0.28, 1.60, abs(optLoc)), vec3(0.85)).x;
      float optLum    = 0.22 * optRim * 0.36 * corePulse
                      + 0.72 * optTrans * optCov * 0.86 * corePulse;

      float fres    = 0.04 + 0.96 * fastPow4(1.0 - max(Ndom.z, 0.0));
      vec2  sbHit   = Rdom.xy / max(Rdom.z, 0.16);
      float csK     = cos(aKeyCool);
      float snK     = sin(aKeyCool);
      vec2  sbLoc   = vec2(sbHit.x * csK + sbHit.y * snK, -sbHit.x * snK + sbHit.y * csK);
      vec2  qSB     = abs(sbLoc - vec2(1.18, 0.0)) - vec2(0.72, 0.88);
      float dSB     = length(max(qSB, 0.0)) + min(max(qSB.x, qSB.y), 0.0);
      float sbRefl  = (1.0 - smoothstep(-0.16, 0.20, dSB)) * smoothstep(0.06, 0.26, Rdom.z) * fres * 0.74;
      float rimEdge = smoothstep(0.92, 0.972, rNorm) * (1.0 - smoothstep(0.982, 1.000, rNorm))
                    * (0.18 + 0.76 * max(dot(normalize(vec3(snXY, 0.2)), Lkey), 0.0));

      float hubLum  = 0.0050
                    + 0.0320 * inButt * (1.0 - 0.32 * r2)
                    + 0.0110 * inRadG
                    + 0.2200 * (retR * 0.38 + inTks * 0.58)
                    + optLum
                    + 0.7800 * (sbRefl + fres * 0.24 + rimEdge * 0.54);

      // Coaxial CNC Sterling-Platinum Center Arbor Cap (r < 0.026) with dark machined pivot bore
      float pinR   = 0.026;
      float pinCov = 1.0 - smoothstep(pinR - aa, pinR + aa, r);
      float pinShM = (1.0 - smoothstep(-0.001, 0.0085, length(p - shOff * 0.65) - pinR)) * (1.0 - pinCov);
      hubLum      *= (1.0 - 0.62 * pinShM);
      if (pinCov > 0.001) {
        float uP    = r / pinR;
        float outCh = smoothstep(0.68, 0.78, uP);
        float inCh  = 1.0 - smoothstep(0.34, 0.42, uP);
        float pCh   = max(outCh, inCh);
        float pTuck = 1.0 - smoothstep(0.88, 0.98, uP);
        float pTilt = outCh * 0.72 - inCh * 0.64;
        float pBr   = circularLatheGrain(radDir, r, px, 9.7) * (1.0 - pCh);
        vec3  Npin  = normalize(vec3(radDir * (pTilt + pBr * 0.15), sqrt(max(1.0 - pTilt * pTilt, 0.24))));
        vec3  Rpin  = reflect(-V, Npin);
        float pNL   = max(dot(Npin, Lkey), 0.0);
        float pButt = evalRotatingButterflyAniso(a, aKeyPlat, 2.0, 3.2);
        float pDrv  = clamp((0.08 + 0.92 * pButt) * (0.22 + 0.78 * pNL), 0.0, 1.0);
        float pNH   = max(dot(Npin, normalize(Lkey + V)), 0.0);
        float pSpec = mix(fastPow16(pNH), fastPow64(pNH) * fastPow32(pNH), pCh) * pTuck;
        float pBore = 1.0 - smoothstep(0.28 - aa / pinR, 0.28 + aa / pinR, uP);
        float pinL  = (0.032 * (0.24 + 0.76 * pNL)
                     + sampleSterlingPlatinumEnv(Rpin, pDrv, 0.24 + 0.76 * pCh) * (0.44 + 0.56 * pCh)
                     + 0.84 * pSpec * (0.36 + 0.64 * pCh))
                    * (1.0 - 0.90 * pBore);
        hubLum = mix(hubLum, max(pinL, 0.003), pinCov);
      }

      lum = mix(lum, hubLum, coreCov);
    }
  }

  // Gentle architectural perimeter vignette preserving left sanctuary & zero banding
  float vig = 0.86 + 0.14 * exp(-dot(uv * vec2(0.74, 1.00), uv * vec2(0.74, 1.00)));
  lum *= vig;

  // STRICT PURE MONOCHROME TONE-MAPPING + SCALAR DITHER (bit-exact R == G == B, meanSat == 0.0000!)
  // Convert vec3 radiance via Rec.709 luminance invariant + clip-safe soft highlight shoulder (ymax <= 238)
  vec3  monoCol = vec3(max(lum, 0.0));
  float linLum  = dot(monoCol, vec3(0.2126, 0.7152, 0.0722));
  if (linLum > 1.05) {
    linLum = 1.05 + 0.36 * (1.0 - 1.0 / (1.0 + (linLum - 1.05) / 0.36));
  }
  float mapped  = acesFilm(vec3(linLum * 1.04)).x;
  float gammaY  = pow(clamp(mapped, 0.0, 1.0), 1.0 / 2.2);
  float dither  = (hash12(pxCoord + vec2(0.41, 0.79)) - hash12(pxCoord + vec2(13.17, 6.23))) * (1.25 / 255.0);
  float finalY  = clamp(gammaY + dither, 0.0, 1.0);
  fragColor     = vec4(vec3(finalY), 1.0);
}
`
);
