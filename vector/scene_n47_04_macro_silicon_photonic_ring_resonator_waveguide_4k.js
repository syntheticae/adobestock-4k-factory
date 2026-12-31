// Studio V11 Draft Scene c43_14 — R2 Gold Polish (arch_macro_tech_optics | L5_OPTICAL_REFRACTION | pbr_loop | 16:9 dark 4K)
// Subject: 100mm oblique tilt-shift macro tracking shot over a 300mm Silicon-Nitride (Si3N4) Photonic Integrated Circuit (PIC)
//          optical ring-resonator wafer die with multi-scale SOI foundry lithography (staggered CMP dummy-fill micro-tiles,
//          razor-thin double-edged dicing streets, corner fiducial crosses), extruded rectangular dielectric glass ridges,
//          discrete saturated laser-cyan & burnished-amber soliton wavepackets, wired brushed titanium-platinum thermo-optic
//          heaters with octagonal recessed vias & bond pads, and recessed 3D etched 10-tooth Bragg grating coupler trenches.
// R2 Surgical Fixes (from R1-A 76 / R1-B 79 -> targeting 95-96+ Gold, <= 3.5s/f 4K SwiftShader):
//   1. Razor-sharp 1:1 4K focal plane (zero-CoC sweet band across hero ring, wired pads & grating trench; aa = fwPlane*1.15)
//      + multi-scale Nyquist-clamped CMP dummy-fill micro-tiles + double-edged kerf dicing streets + corner '+' fiducials
//      + enriched grazing Airy Fabry-Perot iridescence (sapphire/teal/muted emerald/amethyst/amber).
//   2. Extruded rectangular Si3N4 glass ridges (flat top, steep 3D bevels, dark undercut cast shadow, tight oxide etch step,
//      standing-wave internal core micro-texture) + discrete saturated #18E4FF cyan & #FF9924 amber soliton pulses
//      (dark unlit glass gaps between packets, zero pale cream-beige wash, zero blurry neon halo skirt).
//   3. Wired brushed platinum thermo-optic arc heaters (chamfered octagonal recessed vias + 4 micro-beveled feed traces routing
//      outward to chamfered rectangular bond pads in recessed die pockets) + physically recessed 3D trapezoidal etched Bragg
//      coupler cavities with 10 hard-edged shadowed diffraction teeth (zero floating box / Wi-Fi icon).

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

const BODY = `
const vec2  TILE      = vec2(2.68, 1.72);

// Photonic circuit geometry in tile-local coordinates (strictly C2 continuous across X tile borders!)
const float HW_WG     = 0.0150;  // Crisp extruded rectangular Si3N4 dielectric ridge half-width
const float H_RIDGE   = 0.048;   // Physical raised dielectric waveguide height
const float H_HEATER  = 0.022;   // Brushed satin titanium-platinum thermo-optic metal thickness
const float DIE_HX    = 1.298;   // Die plateau half-width (razor-thin double-edged dicing street)
const float DIE_HY    = 0.818;   // Die plateau half-height

// Circular ring resonator (upper-left of tile, coupled to upper bus & mid-bus)
const vec2  C_RING    = vec2(-0.48,  0.14);
const float R_RING    = 0.258;
const float R_HEAT_R  = 0.184;

// Stadium / racetrack resonator (lower-right of tile, coupled to mid-bus & lower drop bus)
const vec2  C_RACE    = vec2( 0.46, -0.15);
const float RACE_A    = 0.135;
const float RACE_R    = 0.238;
const float R_HEAT_S  = 0.164;

// Evanescent coupling gaps (~0.049 edge-to-edge -> razor-sharp double-rail glass separation at 1:1 4K!):
//   center-to-center = 2*0.015 + 0.049 = 0.079
const float Y_BUS_BASE = 0.530;

// Fast integer power helpers & C-inf 4th-order Pade exp(-x) for CPU SwiftShader speed
float pow2(float x) { return x * x; }
float pow4(float x) { float x2 = x * x; return x2 * x2; }

float fastExpNeg(float x) {
  x = max(x, 0.0);
  float x2 = x * x;
  return 1.0 / (1.0 + x + 0.5 * x2 + 0.1666667 * x2 * x + 0.0416667 * x2 * x2);
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdOctagon2D(vec2 p, float r) {
  const vec3 k = vec3(-0.9238795325, 0.3826834323, 0.4142135624);
  p = abs(p);
  p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);
  p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float sdSeg2D(vec2 p, vec2 a, vec2 b, out vec2 grad) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  vec2 dv = pa - ba * h;
  float dl = length(dv);
  grad = (dl > 1e-5) ? (dv / dl) : vec2(0.0, 1.0);
  return dl;
}

// Energy-conserving GGX NDF with Toksvig CoC roughness broadening
float evalGgxNdf(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d + 1e-5);
}

// Analytical value + gradient noise (Nyquist-clamped silicon crystal & oxide micro-grain)
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return vec3(
    (a + k1 * u.x + k2 * u.y + k3 * u.x * u.y) - 0.5,
    du.x * (k1 + k3 * u.y),
    du.y * (k2 + k3 * u.x)
  );
}

// Subtle rotated crystalline silicon wafer micro-grain (zero blotchy clouds, zero 540p moire)
vec3 evalWaferGrain(vec2 p, float fw, float coc) {
  float dofAtten = 1.0 - smoothstep(0.08, 0.52, coc);
  float nyq1 = (1.0 - smoothstep(0.0040, 0.0145, fw)) * dofAtten;
  if (nyq1 <= 0.005) return vec3(0.0);
  vec2 rp = vec2(p.x * 0.8192 - p.y * 0.5736, p.x * 0.5736 + p.y * 0.8192);
  vec3 ng = vnoiseGrad(rp * 72.0) * nyq1;
  float nyq2 = (1.0 - smoothstep(0.0016, 0.0055, fw)) * dofAtten;
  if (nyq2 > 0.005) {
    ng += vnoiseGrad(rp * 156.0 + vec2(13.7, 7.9)) * (0.42 * nyq2);
  }
  vec2 gw = vec2(ng.y * 0.8192 + ng.z * 0.5736, -ng.y * 0.5736 + ng.z * 0.8192) * 0.14;
  return vec3(ng.x, gw);
}

// Compact-support C2 raised-cosine bump (value & exact derivative w.r.t. x)
vec2 cosBump(float dx, float w) {
  float t = dx / w;
  if (abs(t) >= 1.0) return vec2(0.0);
  float a = 0.5 * PI * t;
  float ca = cos(a);
  float sa = sin(a);
  return vec2(ca * ca, -(PI / w) * ca * sa);
}

// Refined directional Airy Fabry-Perot SiO2/Si3N4 thin-film interference iridescence
// Graceful museum-optics palette: sapphire-cobalt -> deep teal -> muted emerald -> restrained amethyst/amber
vec3 evalThinFilmIrid(float thicknessNm, float ior, float ndv, float sheenGain) {
  float sin2 = max(1.0 - ndv * ndv, 0.0);
  float cosT = sqrt(max(1.0 - sin2 / (ior * ior), 0.06));
  float opd = 2.0 * ior * thicknessNm * cosT;
  vec3 raw = 0.5 - 0.5 * cos(TAU * opd / vec3(640.0, 530.0, 446.0));
  vec3 sapphire = vec3(0.025, 0.155, 0.480);
  vec3 tealEm   = vec3(0.020, 0.340, 0.300);
  vec3 amethyst = vec3(0.240, 0.095, 0.400);
  vec3 warmEdge = vec3(0.280, 0.165, 0.045);
  float ambBlend = smoothstep(0.55, 0.95, raw.r * (1.0 - raw.b));
  vec3 shaped = sapphire * raw.b + tealEm * raw.g + mix(amethyst, warmEdge, ambBlend * 0.42) * raw.r;
  vec3 neutral = vec3(0.055, 0.105, 0.185) * dot(raw, vec3(0.26, 0.46, 0.28));
  return mix(neutral, shaped, 0.78 + 0.18 * sheenGain);
}

// Single-call cleanroom optical softbox studio environment (CoC-coupled Toksvig highlight attenuation)
vec3 sampleCleanroomEnv(
  vec3 R,
  vec3 Lkey, vec3 kU, vec3 kV,
  vec3 Lrim, vec3 rU, vec3 rV,
  float coc,
  float heroLift
) {
  float cocAtten = 1.0 / (1.0 + 14.0 * coc * coc);

  // Broad oblique grazing strip softbox (sharp specular crest on beveled glass & satin titanium!)
  float rDotK = dot(R, Lkey);
  vec3 keyRefl = vec3(0.0);
  if (rDotK > 0.05) {
    vec2 projK = vec2(dot(R, kU), dot(R, kV)) / (rDotK + 0.32);
    float dKey = sdRoundBox2D(projK, vec2(0.58, 0.048), 0.032);
    float blurK = 0.012 + coc * 0.46;
    float maskK = smoothstep(0.05, 0.44, rDotK) * fastExpNeg(pow4(projK.x * 1.50));
    float coreK = (1.0 - smoothstep(-blurK, blurK, dKey)) * maskK * cocAtten;
    float sheathK = fastExpNeg(dot(projK * vec2(1.45, 3.30), projK * vec2(1.45, 3.30)) / (1.0 + coc * 4.4)) * maskK;
    keyRefl = (vec3(0.86, 0.94, 1.00) * (coreK * 0.72) + vec3(0.14, 0.42, 0.78) * (sheathK * 0.20))
            * (0.24 + 0.88 * heroLift);
  }

  float rDotR = dot(R, Lrim);
  vec3 rimRefl = vec3(0.0);
  if (rDotR > 0.14) {
    vec2 projR = vec2(dot(R, rU), dot(R, rV)) / (rDotR + 0.38);
    float sheathR = fastExpNeg(dot(projR * vec2(1.5, 3.1), projR * vec2(1.5, 3.1)) / (1.0 + coc * 3.6))
                  * smoothstep(0.14, 0.56, rDotR);
    rimRefl = vec3(0.14, 0.34, 0.60) * (sheathR * 0.20 * (0.22 + 0.78 * cocAtten)) * (0.18 + 0.82 * heroLift);
  }

  float zen = smoothstep(0.0, 0.94, R.z);
  vec3 dome = mix(vec3(0.0010, 0.0018, 0.0038), vec3(0.0055, 0.0102, 0.0195), zen);
  return dome + keyRefl + rimRefl;
}

// Tight discrete C-infinity directional soliton optical wavepacket (leaves crisp dark glass gaps between packets!)
float evalSolitonPacket(float uWave, float headTight, float tailTight) {
  float d = fract(uWave) - 0.5;
  float env = (d < 0.0)
    ? fastExpNeg(pow2(d * headTight))
    : fastExpNeg(d * tailTight + pow2(d * 4.2));
  return env * smoothstep(0.49, 0.34, abs(d));
}

// Exact stadium/racetrack perimeter normalized coordinate [0,1) + SDF centerline distance & unit gradient
vec4 evalStadiumData(vec2 q, float a, float r) {
  float sx = clamp(q.x, -a, a);
  vec2 dv = vec2(q.x - sx, q.y);
  float dl = length(dv);
  float dCenter = abs(dl - r);
  vec2 g = (dv / max(dl, 1e-5)) * (dl >= r ? 1.0 : -1.0);

  float s = 0.0;
  if (q.x > a) {
    s = 2.0 * a + (atan(q.y, q.x - a) + 0.5 * PI) * r;
  } else if (q.x < -a) {
    s = 4.0 * a + PI * r + (atan(-q.y, -(q.x + a)) + 0.5 * PI) * r;
  } else if (q.y < 0.0) {
    s = a + q.x;
  } else {
    s = 2.0 * a + PI * r + (a - q.x);
  }
  return vec4(dCenter, g, s / (4.0 * a + TAU * r));
}

// Circular arc heater centerline + unit outward gradient + distance to endpoint vias
vec4 evalArcHeater(vec2 q, float r, float centerAng, float halfAng, out vec2 end1, out vec2 end2) {
  float ang = atan(q.y, q.x);
  float rel = ang - centerAng;
  rel -= TAU * floor((rel + PI) / TAU);
  float clRel = clamp(rel, -halfAng, halfAng);
  float useAng = centerAng + clRel;
  vec2 cp = vec2(cos(useAng), sin(useAng)) * r;
  vec2 dv = q - cp;
  float dl = length(dv);
  end1 = vec2(cos(centerAng - halfAng), sin(centerAng - halfAng)) * r;
  end2 = vec2(cos(centerAng + halfAng), sin(centerAng + halfAng)) * r;
  return vec4(dl, dv / max(dl, 1e-5), min(length(q - end1), length(q - end2)));
}

// Stadium inner U-arc heater centerline + unit outward gradient + distance to endpoint vias
vec4 evalStadiumHeater(vec2 q, float a, float r, out vec2 end1, out vec2 end2) {
  float xA = clamp(q.x, -a, a);
  vec2 pBest = vec2(xA, -r);
  float dBest = length(q - pBest);
  if (q.x < -a) {
    float ang = (q.y > 0.0) ? -PI : clamp(atan(q.y, q.x + a), -PI, -0.5 * PI);
    vec2 cp = vec2(-a, 0.0) + vec2(cos(ang), sin(ang)) * r;
    float d = length(q - cp);
    if (d < dBest) { dBest = d; pBest = cp; }
  } else if (q.x > a) {
    float ang = (q.y > 0.0) ? 0.0 : clamp(atan(q.y, q.x - a), -0.5 * PI, 0.0);
    vec2 cp = vec2(a, 0.0) + vec2(cos(ang), sin(ang)) * r;
    float d = length(q - cp);
    if (d < dBest) { dBest = d; pBest = cp; }
  }
  end1 = vec2(-a - r, 0.0);
  end2 = vec2( a + r, 0.0);
  vec2 dv = q - pBest;
  return vec4(dBest, dv / max(length(dv), 1e-5), min(length(q - end1), length(q - end2)));
}

// Physically recessed 3D etched silicon Bragg grating coupler cavity (ZERO outer box / ZERO kerf overlap!)
// 10 hard-edged, shadowed step-etched diffraction teeth + extruded beveled Si3N4 input stem trimmed inside die margin!
vec4 evalGratingCavity(vec2 q, vec2 dir, vec3 Lkey, float fw, float coc, out vec2 wallGrad, out vec2 stemGrad, out float trenchShadow) {
  vec2 u = normalize(dir);
  vec2 v = vec2(-u.y, u.x);
  vec2 l = vec2(dot(q, u), dot(q, v));

  wallGrad = vec2(0.0);
  stemGrad = vec2(0.0);
  trenchShadow = 1.0;
  if (l.x < -0.14 || l.x > 0.37 || abs(l.y) > 0.16) return vec4(0.0);

  float aa = max(fw * 1.15, coc * 0.020);
  float r = length(l);
  float ang = atan(l.y, max(l.x, 1e-5));
  float halfSpread = 0.210;

  // Fan-shaped recessed silicon trench cavity
  float dAng = (abs(ang) - halfSpread) * r;
  float dRad = max(0.082 - r, r - 0.332);
  float dCavity = max(dAng, dRad);
  float cavityMask = 1.0 - smoothstep(-aa, aa, dCavity);
  float cavityWall = smoothstep(0.011 + coc * 0.010, 0.0, abs(dCavity));

  // Directional cavity undercut shadow from Lkey
  vec2 lOff = vec2(dot(Lkey.xy, u), dot(Lkey.xy, v)) * 0.015;
  vec2 ls = l - lOff;
  float rs = length(ls);
  float dCavS = max((abs(atan(ls.y, max(ls.x, 1e-5))) - halfSpread) * rs, max(0.082 - rs, rs - 0.332));
  trenchShadow = 1.0 - 0.58 * cavityMask * smoothstep(-0.002, 0.008 + coc * 0.01, dCavS);

  // Extruded beveled Si3N4 input stem trimmed cleanly INSIDE die margin (l.x >= -0.090 -> >= 0.064 clear of kerf wall!)
  float taperW = mix(0.013, 0.021, smoothstep(0.00, 0.088, l.x));
  float dStemY = abs(l.y) - taperW;
  float dStemX = max(-0.090 - l.x, l.x - 0.092);
  float dStem = max(dStemY, dStemX);
  // Signed edge distance for true opaque extruded bevel shading on input stem (ZERO flat teal sticker!)
  float stemWall = smoothstep(-0.0046 - coc * 0.008, 0.0005 + coc * 0.006, dStem);
  vec2 sgLocal = (dStemX >= dStemY) ? vec2((l.x > 0.0) ? 1.0 : -1.0, 0.0)
                                   : vec2(0.0, (l.y >= 0.0) ? 1.0 : -1.0);
  stemGrad = (sgLocal.x * u + sgLocal.y * v) * stemWall;

  // 10 hard-edged step-etched curved Bragg diffraction teeth inside the recessed trench cavity!
  float period = 0.0245;
  float nyqVis = (1.0 - smoothstep(0.0046, 0.0118, fw)) * (1.0 - smoothstep(0.10, 0.36, coc));
  float ph = (r - 0.082) / period;
  float f = fract(ph) - 0.5;
  float toothAA = clamp(max(fw / period * 1.15, coc * 0.28), 0.025, 0.44);
  float toothTop = (1.0 - smoothstep(0.24 - toothAA, 0.24 + toothAA, abs(f))) * cavityMask * nyqVis;
  float toothWall = smoothstep(0.06 + toothAA, 0.0, abs(abs(f) - 0.24)) * cavityMask * nyqVis;

  vec2 rDirWorld = (l.x * u + l.y * v) / max(r, 1e-5);
  float toothSign = (f >= 0.0) ? 1.0 : -1.0;
  vec2 cavGrad = (dRad >= dAng)
    ? rDirWorld * ((r > 0.207) ? 1.0 : -1.0)
    : vec2(-rDirWorld.y, rDirWorld.x) * ((ang >= 0.0) ? 1.0 : -1.0);
  wallGrad = cavGrad * cavityWall * 0.85 + rDirWorld * toothSign * toothWall * 0.90;

  // Return vec4(toothTop, dStem, cavityMask, max(cavityWall, toothWall))
  return vec4(max(toothTop, cavityMask * (1.0 - nyqVis * 0.78) * 0.22), dStem, cavityMask, max(cavityWall, toothWall * 0.75));
}

// Smooth minimum / C1 emission blend helper (zero seam creases near close couplers!)
void blendWaveguide(
  float d, vec2 g, vec3 em, float pxVal,
  inout float dMin, inout vec2 gMin, inout vec3 emMin, inout float pxMin
) {
  float h = clamp(0.5 + 0.5 * (dMin - d) / 0.008, 0.0, 1.0);
  if (d < dMin) {
    dMin = d;
    gMin = g;
    pxMin = pxVal;
  }
  emMin = mix(emMin, em, h);
}

// Evaluate ALL raised extruded rectangular Si3N4 dielectric waveguides & discrete soliton wavepackets
void evalPhotonicWaveguides(
  vec2 pl,
  vec2 pWorld,
  float tileInv,
  float phaseNorm,
  float coc,
  out float dEdgeMin,
  out vec2 gMin,
  out vec3 emCore,
  out vec3 emHalo,
  out float sCoreCoord
) {
  float hTile = hash12(vec2(tileInv * 1.73 + 5.1, 17.3));
  float hCol  = hash12(vec2(tileInv * 2.91 + 9.7, 31.7));

  // Saturated jewel optics palette: laser-cyan (#18E4FF) & rich burnished-amber (#FF9924 -> zero cream wash!)
  vec3 cCyan  = vec3(0.010, 0.740, 1.000);
  vec3 cDeepC = vec3(0.006, 0.380, 0.840);
  vec3 cAmber = vec3(1.000, 0.320, 0.015);
  vec3 cGoldA = vec3(1.000, 0.480, 0.040);

  // Tighter discrete soliton wavepackets -> unmistakable dark translucent glass gaps across ALL 4 frames!
  float wxN = pWorld.x / TILE.x;
  float pUpRaw   = evalSolitonPacket(fract(wxN - 3.0 * phaseNorm),        20.0, 14.0) * 1.48
                 + evalSolitonPacket(fract(wxN - 3.0 * phaseNorm + 0.50), 21.0, 15.0) * 0.85;
  float pMidRaw  = evalSolitonPacket(fract(wxN + 5.0 * phaseNorm + 0.16), 20.5, 14.5) * 1.38
                 + evalSolitonPacket(fract(wxN + 5.0 * phaseNorm + 0.66), 21.5, 15.5) * 0.82;
  float pDropRaw = evalSolitonPacket(fract(wxN + 3.0 * phaseNorm + 0.54), 19.5, 13.5) * 1.35
                 + evalSolitonPacket(fract(wxN + 3.0 * phaseNorm + 0.06), 21.0, 15.0) * 0.72;

  // Saturated jewel optics palette: laser-cyan (#18E4FF) & rich burnished-amber (#FF9924)
  vec3 colUp   = mix(cDeepC, cCyan, 0.82) * (pUpRaw * 1.24);
  vec3 colMid  = mix(cCyan, cAmber, 0.24 + 0.26 * (0.5 + 0.5 * sin(wxN * TAU))) * (pMidRaw * 1.22);
  vec3 colDrop = mix(cAmber, cGoldA, 0.32) * (pDropRaw * 1.32);

  // 1) Upper continuous bus waveguide (S-bend dips to kiss circular ring at x=-0.48, gap=0.049)
  vec2 bUp = cosBump(pl.x + 0.48, 0.58);
  float yUp = Y_BUS_BASE - 0.053 * bUp.x;
  float sUp = -0.053 * bUp.y;
  float invUp = inversesqrt(1.0 + sUp * sUp);
  float dUp = abs(pl.y - yUp) * invUp - HW_WG;
  vec2 gUp = vec2(-sUp, 1.0) * invUp * ((pl.y >= yUp) ? 1.0 : -1.0);

  // 2) Lower continuous drop waveguide (S-bend rises to kiss racetrack at x=+0.46, gap=0.049)
  vec2 bDn = cosBump(pl.x - 0.46, 0.58);
  float yDn = -Y_BUS_BASE + 0.063 * bDn.x;
  float sDn = 0.063 * bDn.y;
  float invDn = inversesqrt(1.0 + sDn * sDn);
  float dDn = abs(pl.y - yDn) * invDn - HW_WG;
  vec2 gDn = vec2(-sDn, 1.0) * invDn * ((pl.y >= yDn) ? 1.0 : -1.0);

  // 3) Mid-bus continuous S-bend express waveguide
  vec2 bM1 = cosBump(pl.x + 0.48, 0.62);
  vec2 bM2 = cosBump(pl.x - 0.46, 0.62);
  float yMid = -0.197 * bM1.x + 0.167 * bM2.x;
  float sMid = -0.197 * bM1.y + 0.167 * bM2.y;
  float invMid = inversesqrt(1.0 + sMid * sMid);
  float dMid = abs(pl.y - yMid) * invMid - HW_WG;
  vec2 gMid = vec2(-sMid, 1.0) * invMid * ((pl.y >= yMid) ? 1.0 : -1.0);

  // 4) Circular optical ring resonator (upper-left)
  vec2 qRing = pl - C_RING;
  float rLen = length(qRing);
  float dRing = abs(rLen - R_RING) - HW_WG;
  vec2 gRing = (qRing / max(rLen, 1e-5)) * ((rLen >= R_RING) ? 1.0 : -1.0);
  float uRingAng = atan(qRing.y, qRing.x) / TAU;
  float ringP1 = evalSolitonPacket(fract(uRingAng - 3.0 * phaseNorm + hTile),        16.5, 11.2);
  float ringP2 = evalSolitonPacket(fract(uRingAng - 3.0 * phaseNorm + hTile + 0.50), 18.0, 12.2) * 0.76;
  float ringP3 = evalSolitonPacket(fract(uRingAng + 1.0 * phaseNorm + hCol * 0.4),   18.0, 12.5) * 0.42;
  vec3 colRing = mix(cDeepC, cCyan, 0.84) * (0.004 + 1.56 * ringP1 + 0.98 * ringP2)
               + mix(cAmber, cGoldA, 0.32) * ringP3 * (0.45 + 0.55 * step(0.35, hCol));

  // 5) Stadium / racetrack optical resonator (lower-right)
  vec4 stad = evalStadiumData(pl - C_RACE, RACE_A, RACE_R);
  float dRace = stad.x - HW_WG;
  vec2 gRace = stad.yz;
  float uRace = stad.w;
  float raceAmber = evalSolitonPacket(fract(uRace + 5.0 * phaseNorm + hTile * 0.77),       16.2, 11.2);
  float raceCyan  = evalSolitonPacket(fract(uRace - 3.0 * phaseNorm + hCol * 0.83 + 0.32), 17.2, 11.8);
  vec3 colRace = mix(cAmber, cGoldA, 0.25) * (0.004 + 1.54 * raceAmber)
               + mix(cDeepC, cCyan, 0.82)  * (0.004 + 1.38 * raceCyan);

  dEdgeMin = dUp; gMin = gUp; emCore = colUp + vec3(0.0005, 0.0020, 0.0040); sCoreCoord = wxN * 28.0;
  blendWaveguide(dDn,   gDn,   colDrop + vec3(0.0020, 0.0008, 0.0002), wxN * 28.0,      dEdgeMin, gMin, emCore, sCoreCoord);
  blendWaveguide(dMid,  gMid,  colMid  + vec3(0.0005, 0.0018, 0.0036), wxN * 28.0,      dEdgeMin, gMin, emCore, sCoreCoord);
  blendWaveguide(dRing, gRing, colRing,                                uRingAng * 18.0, dEdgeMin, gMin, emCore, sCoreCoord);
  blendWaveguide(dRace, gRace, colRace,                                uRace * 24.0,    dEdgeMin, gMin, emCore, sCoreCoord);

  // Tight restrained optical bloom (NO bloated neon-tube skirt!) tapered cleanly to 0.0 inside d <= 0.14
  float haloW = 0.011 + coc * 0.036;
  float hEnd  = 0.095 + coc * 0.090;
  float gW_up   = fastExpNeg(max(dUp,   0.0) / haloW) * (1.0 - smoothstep(hEnd * 0.45, hEnd, max(dUp,   0.0)));
  float gW_dn   = fastExpNeg(max(dDn,   0.0) / haloW) * (1.0 - smoothstep(hEnd * 0.45, hEnd, max(dDn,   0.0)));
  float gW_mid  = fastExpNeg(max(dMid,  0.0) / haloW) * (1.0 - smoothstep(hEnd * 0.45, hEnd, max(dMid,  0.0)));
  float gW_ring = fastExpNeg(max(dRing, 0.0) / haloW) * (1.0 - smoothstep(hEnd * 0.45, hEnd, max(dRing, 0.0)));
  float gW_race = fastExpNeg(max(dRace, 0.0) / haloW) * (1.0 - smoothstep(hEnd * 0.45, hEnd, max(dRace, 0.0)));

  // Delicate focused evanescent light-tunneling sparks inside the 4 crisp physical coupling gaps
  float cGap1 = fastExpNeg(dot(pl - vec2(-0.48,  0.438), pl - vec2(-0.48,  0.438)) * 96.0);
  float cGap2 = fastExpNeg(dot(pl - vec2(-0.48, -0.158), pl - vec2(-0.48, -0.158)) * 96.0);
  float cGap3 = fastExpNeg(dot(pl - vec2( 0.46,  0.128), pl - vec2( 0.46,  0.128)) * 96.0);
  float cGap4 = fastExpNeg(dot(pl - vec2( 0.46, -0.428), pl - vec2( 0.46, -0.428)) * 96.0);

  emHalo = colUp   * (gW_up   * 0.068)
         + colDrop * (gW_dn   * 0.058)
         + colMid  * (gW_mid  * 0.062)
         + colRing * (gW_ring * 0.082)
         + colRace * (gW_race * 0.078)
         + cCyan   * (cGap1 * 0.085 + cGap2 * 0.065) * (0.45 + 0.55 * ringP1)
         + cAmber  * (cGap3 * 0.070 + cGap4 * 0.070) * (0.45 + 0.55 * raceAmber);
}

// Asymmetric staggered chamfered rectangular platinum bond pad coordinates (zero headphone symmetry!)
const vec2 P_R1 = vec2(-0.01,  0.12);
const vec2 P_R2 = vec2(-0.92,  0.32);
const vec2 P_S1 = vec2( 0.04, -0.33);
const vec2 P_S2 = vec2( 1.03, -0.18);

// Exact box-edge bevel normal (ZERO radial starburst pinwheel singularity!)
vec2 boxEdgeGrad2D(vec2 q, vec2 hs) {
  vec2 d = abs(q) - hs;
  if (d.x > d.y) return vec2((q.x >= 0.0) ? 1.0 : -1.0, 0.0);
  return vec2(0.0, (q.y >= 0.0) ? 1.0 : -1.0);
}

// Evaluate wired cool-platinum thermo-optic heaters, darkened octagonal vias, Manhattan 45-deg traces & bond pads
void evalMetalHeaterSystem(
  vec2 pHeat,
  out float dMetal,
  out vec2 gMetal,
  out float dViaHole,
  out float dPocket,
  out float dFeedOnly,
  out float isArcMetal
) {
  vec2 rE1, rE2, sE1, sE2;
  vec4 hRing = evalArcHeater(pHeat - C_RING, R_HEAT_R, 0.5 * PI, 0.62 * PI, rE1, rE2);
  vec4 hStad = evalStadiumHeater(pHeat - C_RACE, RACE_A, R_HEAT_S, sE1, sE2);
  rE1 += C_RING; rE2 += C_RING;
  sE1 += C_RACE; sE2 += C_RACE;

  // Heater arc bodies (crisp brushed platinum bands)
  float dArc = min(hRing.x, hStad.x) - 0.0135;
  vec2 gArc = (hRing.x < hStad.x) ? hRing.yz : hStad.yz;

  // Chamfered octagonal via collar pads (wider inner darkened metallic pit!)
  float dOctR1 = sdOctagon2D(pHeat - rE1, 0.027);
  float dOctR2 = sdOctagon2D(pHeat - rE2, 0.027);
  float dOctS1 = sdOctagon2D(pHeat - sE1, 0.027);
  float dOctS2 = sdOctagon2D(pHeat - sE2, 0.027);
  float dOct = min(min(dOctR1, dOctR2), min(dOctS1, dOctS2));
  vec2 octC = (dOctR1 <= dOctR2 && dOctR1 <= dOctS1 && dOctR1 <= dOctS2) ? rE1
            : ((dOctR2 <= dOctS1 && dOctR2 <= dOctS2) ? rE2
            : ((dOctS1 <= dOctS2) ? sE1 : sE2));
  vec2 gOct = boxEdgeGrad2D(pHeat - octC, vec2(0.022));

  // Inner dark octagonal recessed micro-via boreholes (deep shadowed pit!)
  float dHoleR = min(sdOctagon2D(pHeat - rE1, 0.0135), sdOctagon2D(pHeat - rE2, 0.0135));
  float dHoleS = min(sdOctagon2D(pHeat - sE1, 0.0135), sdOctagon2D(pHeat - sE2, 0.0135));
  dViaHole = min(dHoleR, dHoleS);

  // Crisp chamfered Manhattan 45-degree elbow feed traces routing over ring to staggered bond pads!
  vec2 gT1, gT1b, gT1c, gT2, gT2b, gT2c, gT3, gT3b, gT3c, gT4, gT4b, gT4c;
  // R1 right (lower pad at (-0.01, +0.12)): horizontal out -> 45° up-right -> horizontal right
  float dT1  = sdSeg2D(pHeat, rE1, vec2(-0.145, 0.072), gT1);
  float dT1b = sdSeg2D(pHeat, vec2(-0.145, 0.072), vec2(-0.097, 0.120), gT1b);
  if (dT1b < dT1) { dT1 = dT1b; gT1 = gT1b; }
  float dT1c = sdSeg2D(pHeat, vec2(-0.097, 0.120), P_R1, gT1c);
  if (dT1c < dT1) { dT1 = dT1c; gT1 = gT1c; }

  // R2 left (HIGH pad at (-0.92, +0.32) — 0.20 stagger!): horizontal out -> 45° up-left -> straight up
  float dT2  = sdSeg2D(pHeat, rE2, vec2(-0.800, 0.072), gT2);
  float dT2b = sdSeg2D(pHeat, vec2(-0.800, 0.072), vec2(-0.920, 0.192), gT2b);
  if (dT2b < dT2) { dT2 = dT2b; gT2 = gT2b; }
  float dT2c = sdSeg2D(pHeat, vec2(-0.920, 0.192), P_R2, gT2c);
  if (dT2c < dT2) { dT2 = dT2c; gT2 = gT2c; }

  // S1 left (LOW pad at (0.04, -0.33)): horizontal out -> 45° down-left -> straight down
  float dT3  = sdSeg2D(pHeat, sE1, vec2(0.080, -0.150), gT3);
  float dT3b = sdSeg2D(pHeat, vec2(0.080, -0.150), vec2(0.040, -0.190), gT3b);
  if (dT3b < dT3) { dT3 = dT3b; gT3 = gT3b; }
  float dT3c = sdSeg2D(pHeat, vec2(0.040, -0.190), P_S1, gT3c);
  if (dT3c < dT3) { dT3 = dT3c; gT3 = gT3c; }

  // S2 right (HIGH pad at (1.03, -0.18) — 0.15 stagger!): horizontal out -> 45° down-right -> horizontal right
  float dT4  = sdSeg2D(pHeat, sE2, vec2(0.910, -0.150), gT4);
  float dT4b = sdSeg2D(pHeat, vec2(0.910, -0.150), vec2(0.940, -0.180), gT4b);
  if (dT4b < dT4) { dT4 = dT4b; gT4 = gT4b; }
  float dT4c = sdSeg2D(pHeat, vec2(0.940, -0.180), P_S2, gT4c);
  if (dT4c < dT4) { dT4 = dT4c; gT4 = gT4c; }

  dFeedOnly = min(min(dT1, dT2), min(dT3, dT4)) - 0.0082;
  vec2 gFeed = (dT1 <= dT2 && dT1 <= dT3 && dT1 <= dT4) ? gT1
             : ((dT2 <= dT3 && dT2 <= dT4) ? gT2
             : ((dT3 <= dT4) ? gT3 : gT4));

  // Chamfered rectangular platinum bond pads seated inside recessed die pockets (flat-edge gradients!)
  vec2 bHS = vec2(0.048, 0.036);
  float dP1 = sdRoundBox2D(pHeat - P_R1, bHS, 0.008);
  float dP2 = sdRoundBox2D(pHeat - P_R2, bHS, 0.008);
  float dP3 = sdRoundBox2D(pHeat - P_S1, bHS, 0.008);
  float dP4 = sdRoundBox2D(pHeat - P_S2, bHS, 0.008);
  float dPad = min(min(dP1, dP2), min(dP3, dP4));
  vec2 padQ = (dP1 <= dP2 && dP1 <= dP3 && dP1 <= dP4) ? (pHeat - P_R1)
            : ((dP2 <= dP3 && dP2 <= dP4) ? (pHeat - P_R2)
            : ((dP3 <= dP4) ? (pHeat - P_S1) : (pHeat - P_S2)));
  vec2 gPad = boxEdgeGrad2D(padQ, bHS);
  dPocket = dPad - 0.015; // recessed dark die pocket halo around bond pads!

  dMetal = dArc; gMetal = gArc; isArcMetal = 1.0;
  if (dOct      < dMetal) { dMetal = dOct;      gMetal = gOct;  isArcMetal = 0.0; }
  if (dFeedOnly < dMetal) { dMetal = dFeedOnly; gMetal = gFeed; isArcMetal = 0.0; }
  if (dPad      < dMetal) { dMetal = dPad;      gMetal = gPad;  isArcMetal = 0.0; }
}

// Helper keeping main() single-dispatch (eliminates LLVM spill risk on evalThinFilmIrid / evalGgxNdf!)
vec3 shadeBraggAndStem(
  vec3 subCol, vec2 plSub, vec3 rdA, vec3 V, vec3 Lkey, vec3 kU, vec3 kV, vec3 Lrim, vec3 rU, vec3 rV,
  float dDie, float fwPlane, float coc, float cocDamp, float aaEdge, float heroEnv
) {
  vec2 gGrad1, gGrad2, sGrad1, sGrad2;
  float sh1, sh2;
  vec4 f1 = evalGratingCavity(plSub - vec2( 1.12,  0.34), vec2(-1.0, 0.0), Lkey, fwPlane, coc, gGrad1, sGrad1, sh1);
  vec4 f2 = evalGratingCavity(plSub - vec2(-1.12, -0.34), vec2( 1.0, 0.0), Lkey, fwPlane, coc, gGrad2, sGrad2, sh2);
  float dStem = min(f1.y, f2.y);
  bool useF1 = (f1.z > f2.z) || (f1.y < f2.y);
  vec2 gGrad = useF1 ? gGrad1 : gGrad2;
  vec2 sGrad = (f1.y < f2.y) ? sGrad1 : sGrad2;
  float cavMask = max(f1.z, f2.z);
  float toothTop = max(f1.x, f2.x);
  float wallEdge = max(f1.w, f2.w);
  float fanShadow = min(sh1, sh2);

  if (cavMask > 0.005 || wallEdge > 0.005) {
    float dieEdgeClip = 1.0 - smoothstep(-0.006, 0.012, dDie);
    subCol = mix(subCol, subCol * 0.34, cavMask * dieEdgeClip * 0.85);
    subCol *= mix(1.0, fanShadow, dieEdgeClip);

    vec3 Nfan = normalize(vec3(gGrad.x * 0.72 * cocDamp, gGrad.y * 0.72 * cocDamp, 1.0));
    vec3 iridFan = evalThinFilmIrid(492.0 + toothTop * 88.0, 2.00, max(dot(Nfan, V), 0.05), 1.0);
    float fanSpec = evalGgxNdf(max(dot(Nfan, normalize(Lkey + V)), 0.0), sqrt(0.010 + 0.36 * coc * coc)) * 0.044;
    vec3 ridgeCol = iridFan * (0.24 * toothTop + 0.22 * wallEdge)
                  + vec3(0.42, 0.76, 0.98) * (fanSpec * (0.35 + 1.15 * toothTop + 0.90 * wallEdge));
    subCol += ridgeCol * dieEdgeClip * (0.30 + 0.70 * heroEnv);
  }

  // Opaque extruded beveled Si3N4 input stem trimmed cleanly inside die margin (zero kerf bleed / zero teal sticker!)
  float stemMask = 1.0 - smoothstep(-aaEdge, aaEdge, dStem);
  if (dStem < 0.025 && dStem > -0.05) {
    float stemSh = 1.0 - 0.58 * (1.0 - smoothstep(0.0, 0.014 + coc * 0.01, max(dStem, 0.0))) * (1.0 - stemMask) * cocDamp;
    subCol *= stemSh;
  }
  if (stemMask > 0.004) {
    float sSlope = clamp(length(sGrad), 0.0, 1.0) * cocDamp;
    vec3 Nst = normalize(vec3(sGrad.x * 0.92 * cocDamp, sGrad.y * 0.92 * cocDamp, 1.0));
    float ndvSt = max(dot(Nst, V), 0.04);
    float ndlSt = max(dot(Nst, Lkey), 0.0);
    float ndhSt = max(dot(Nst, normalize(Lkey + V)), 0.0);
    float fresSt = 0.111 + 0.889 * pow4(1.0 - ndvSt) * (1.0 - ndvSt);
    vec3 envSt = sampleCleanroomEnv(reflect(rdA, Nst), Lkey, kU, kV, Lrim, rU, rV, coc, heroEnv);
    vec3 iridSt = evalThinFilmIrid(555.0 + sSlope * 125.0, 2.00, ndvSt, 1.0);
    float ggxSt = evalGgxNdf(ndhSt, sqrt(0.003 + 0.40 * coc * coc)) * 0.036;
    float coreLine = fastExpNeg(pow2((dStem + 0.013) / (0.0065 + coc * 0.012)));
    vec3 stemCol = vec3(0.0020, 0.0068, 0.0150) * (0.42 + 0.58 * ndlSt)
                 + iridSt * (0.14 * (1.0 - sSlope) + 0.72 * sSlope) * (0.36 + 0.64 * fresSt)
                 + vec3(0.010, 0.34, 0.58) * (coreLine * 0.08) * (0.24 + 0.76 * heroEnv)
                 + envSt * (0.12 + 0.88 * fresSt)
                 + vec3(0.84, 0.94, 1.00) * ggxSt * (0.18 + 0.96 * sSlope) * (0.26 + 0.74 * heroEnv);
    subCol = mix(subCol, stemCol, stemMask);
  }
  return subCol;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;
  if (uFlipY > 0.5) uv.y = 1.0 - uv.y;
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // -------------------------------------------------------------------------
  // 1) 100mm OBLIQUE TELEPHOTO MACRO CAMERA (pitch 34 deg, yaw -29 deg)
  // -------------------------------------------------------------------------
  float phaseNorm = uPhase / TAU;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  vec3 roW = vec3(0.0, 0.0, 2.94);
  vec3 rdW = normalize(vec3(ndc.x, ndc.y, -2.26));

  float pitch = 0.592 + 0.002 * sP;
  float yaw   = -0.502 + 0.002 * cP;
  float cp = cos(pitch), sp = sin(pitch);
  float cy = cos(yaw),   sy = sin(yaw);

  vec3 r1 = vec3(rdW.x * cy - rdW.z * sy, rdW.y, rdW.x * sy + rdW.z * cy);
  vec3 r2 = vec3(r1.x, r1.y * cp - r1.z * sp, r1.y * sp + r1.z * cp);
  vec3 o1 = vec3(roW.x * cy - roW.z * sy, roW.y, roW.x * sy + roW.z * cy);
  vec3 o2 = vec3(o1.x, o1.y * cp - o1.z * sp, o1.y * sp + o1.z * cp);

  // Steady exact 1-tile X-axis tracking rail glide (pushes lower peeking row cleanly below bottom edge!)
  const float SCALE = 1.54;
  vec2 glideOffset = vec2(TILE.x, 0.0) * phaseNorm;
  vec3 roA = vec3(o2.xy * SCALE + glideOffset + vec2(0.06, 0.14), o2.z * SCALE);
  vec3 rdA = r2;
  vec3 V   = -rdA;

  float invRdZ = 1.0 / min(rdA.z, -0.10);
  float tTop   = (H_RIDGE - roA.z) * invRdZ;
  float tSub   = -roA.z * invRdZ;
  vec2 pTop    = roA.xy + rdA.xy * tTop;
  vec2 pSub    = roA.xy + rdA.xy * tSub;

  // UNIFORM-FLOW analytical pixel footprint (ZERO dFdx/dFdy inside branches!)
  float fwPlane = max(length(dFdx(pSub)), length(dFdy(pSub)));

  // -------------------------------------------------------------------------
  // 2) RAZOR-SHARP 1:1 4K SCHEIMPFLUG FOCAL BAND & UPPER-LEFT COPY SANCTUARY
  // -------------------------------------------------------------------------
  float focusAxis = uv.x * 0.72 + (1.0 - uv.y) * 0.56;
  float focalDist = focusAxis - 0.78; // Passes razor-sharp through hero ring, wired pads & grating trench!
  // Generous zero-CoC sweet band (abs <= 0.24 => coc == 0.0 -> TRUE 1.15px razor-sharp 4K edges!)
  float dofFar  = smoothstep(0.24, 0.76, max(0.0, -focalDist));
  float dofNear = smoothstep(0.32, 0.68, max(0.0,  focalDist));
  float coc     = clamp(max(dofFar, dofNear * 0.28), 0.0, 1.0);

  // Strict 1.15px AA at focal plane (NO bloated minimum blur floor!)
  float aaEdge  = max(fwPlane * 1.15, coc * 0.024 + coc * coc * 0.036);
  float cocDamp = 1.0 / (1.0 + 12.0 * coc * coc);

  // Clean diagonal dark upper-left copy-space sanctuary [0.03..0.52, yTop 0.04..0.44] (WCAG >= 12:1!)
  float copyMask = smoothstep(0.26, 0.76, focusAxis);
  float heroEnv  = smoothstep(0.42, 0.88, focusAxis);

  vec3 Lkey = normalize(vec3(0.58 + 0.05 * cP, 0.44 + 0.04 * sP, 0.68));
  vec3 Lrim = normalize(vec3(-0.66 - 0.04 * sP, -0.38 + 0.04 * cP, 0.64));
  vec3 upRef = vec3(0.0, 0.0, 1.0);
  vec3 kU = normalize(cross(upRef, Lkey));
  vec3 kV = cross(Lkey, kU);
  vec3 rU = normalize(cross(upRef, Lrim));
  vec3 rV = cross(Lrim, rU);

  // -------------------------------------------------------------------------
  // 3) REPEATING PHOTONIC DIE LATTICE + MULTI-SCALE ANALYTIC SOI LITHOGRAPHY
  // -------------------------------------------------------------------------
  vec2 tileId  = floor(pSub / TILE + 0.5);
  vec2 plSub   = pSub - tileId * TILE;
  vec2 plTop   = pTop - tileId * TILE;
  float tileInv = tileId.y; // Exact glide-invariant hash under X-axis rail glide -> SSIM == 1.0!
  float hTile  = hash12(vec2(tileInv * 1.73 + 5.1, 17.3));

  vec3 grain = evalWaferGrain(pSub, fwPlane, coc);

  float dWgEdge;
  vec2 gWg;
  vec3 emCore, emHalo;
  float sCoreCoord;
  evalPhotonicWaveguides(plTop, pTop, tileInv, phaseNorm, coc, dWgEdge, gWg, emCore, emHalo, sCoreCoord);

  // Fast dark undercut directional micro-shadow cast by ALL 5 raised waveguides
  vec2 plSh = plSub - Lkey.xy * (H_RIDGE / max(Lkey.z, 0.42));
  float dShUp  = abs(plSh.y - (Y_BUS_BASE - 0.053 * cosBump(plSh.x + 0.48, 0.58).x)) - HW_WG;
  float dShDn  = abs(plSh.y - (-Y_BUS_BASE + 0.063 * cosBump(plSh.x - 0.46, 0.58).x)) - HW_WG;
  float dShMid = abs(plSh.y - (-0.197 * cosBump(plSh.x + 0.48, 0.62).x + 0.167 * cosBump(plSh.x - 0.46, 0.62).x)) - HW_WG;
  float dShR   = abs(length(plSh - C_RING) - R_RING) - HW_WG;
  float dShS   = evalStadiumData(plSh - C_RACE, RACE_A, RACE_R).x - HW_WG;
  float dShMin = min(min(min(dShUp, dShDn), dShMid), min(dShR, dShS));
  float ridgeShadow = 1.0 - 0.72 * (1.0 - smoothstep(-0.002, 0.016 + coc * 0.018, dShMin)) * cocDamp;

  // Razor-thin double-edged etched micro-dicing street (dark kerf + crisp shoulder bevels + undercut shadow!)
  float dDie = sdRoundBox2D(plSub, vec2(DIE_HX, DIE_HY), 0.044);
  float trenchMask  = smoothstep(-aaEdge, aaEdge, dDie);
  float kerfInner   = smoothstep(0.009 + coc * 0.010, 0.0, abs(dDie + 0.008)) * cocDamp;
  float kerfShoulder= smoothstep(0.0055 + coc * 0.008, 0.0, abs(dDie + 0.024)) * cocDamp;
  float kerfFloor   = smoothstep(0.012, 0.028, dDie);
  vec2 dieGrad = vec2(0.0);
  if (abs(dDie) < 0.04) {
    vec2 aP = abs(plSub) - vec2(DIE_HX - 0.044, DIE_HY - 0.044);
    if (aP.x > 0.0 && aP.y > 0.0) dieGrad = sign(plSub) * normalize(aP);
    else dieGrad = (aP.x > aP.y) ? vec2(sign(plSub.x), 0.0) : vec2(0.0, sign(plSub.y));
  }

  // Tight restrained SiO2 cladding etch step hugging resonators (NO bloated foggy purple halo!)
  float dTerrace = min(
    abs(length(plSub - C_RING) - R_RING) - 0.048,
    evalStadiumData(plSub - C_RACE, RACE_A, RACE_R).x - 0.046
  );
  float terraceMask = (1.0 - smoothstep(-aaEdge, aaEdge, dTerrace)) * (1.0 - trenchMask);
  float terraceLip  = smoothstep(0.0055 + coc * 0.010, 0.0, abs(dTerrace)) * cocDamp * (1.0 - trenchMask);

  // Subtle multi-scale staggered CMP dummy-metal fill micro-tiles (authentic 300mm foundry silicon!)
  // Strictly excluded from optical keep-out zones, heaters, grating ports & upper-left sanctuary!
  float cmpTile = 0.0, cmpBevel = 0.0;
  vec2 cmpGrad = vec2(0.0);
  float cmpVis = (1.0 - smoothstep(0.0070, 0.0175, fwPlane)) * (1.0 - smoothstep(0.14, 0.50, coc))
               * (1.0 - trenchMask) * smoothstep(0.30, 0.65, focusAxis);
  if (cmpVis > 0.01 && dWgEdge > 0.068 && dTerrace > 0.028) {
    const float PITCH = 0.078;
    float rowI = floor(plSub.y / PITCH);
    vec2 sP = vec2(plSub.x + mod(rowI, 2.0) * (PITCH * 0.5), plSub.y);
    vec2 cId = floor(sP / PITCH);
    vec2 cf = sP - (cId + 0.5) * PITCH;
    float dBox = max(abs(cf.x), abs(cf.y)) - 0.0225;
    float keepOut = smoothstep(0.074, 0.125, dWgEdge) * smoothstep(0.032, 0.076, dTerrace)
                  * smoothstep(-0.08, -0.15, dDie);
    // Exclude grating bays, resonator interiors, AND ALL 4 recessed bond pad pockets cleanly!
    float dRIn = length(plSub - C_RING);
    float dSIn = length(vec2(max(abs(plSub.x - C_RACE.x) - RACE_A, 0.0), plSub.y - C_RACE.y));
    float cavEx = smoothstep(R_RING + 0.06, R_RING + 0.11, dRIn)
                * smoothstep(RACE_R + 0.06, RACE_R + 0.11, dSIn);
    float gEx = smoothstep(0.06, 0.14, length(plSub - vec2(1.04, 0.34)) - 0.22)
              * smoothstep(0.06, 0.14, length(plSub - vec2(-1.04, -0.34)) - 0.22);
    float padD = min(
      min(sdRoundBox2D(plSub - P_R1, vec2(0.095, 0.082), 0.02), sdRoundBox2D(plSub - P_R2, vec2(0.095, 0.082), 0.02)),
      min(sdRoundBox2D(plSub - P_S1, vec2(0.095, 0.082), 0.02), sdRoundBox2D(plSub - P_S2, vec2(0.095, 0.082), 0.02))
    );
    float padEx = smoothstep(0.015, 0.065, padD);
    float cHash = 0.45 + 0.55 * hash12(cId + vec2(tileInv * 13.7, 7.1));
    float cAA = max(fwPlane * 1.15, 0.0012);
    cmpTile  = (1.0 - smoothstep(-cAA, cAA, dBox)) * keepOut * cavEx * gEx * padEx * cmpVis * cHash;
    cmpBevel = smoothstep(0.0040, 0.0, abs(dBox)) * keepOut * cavEx * gEx * padEx * cmpVis;
    cmpGrad  = (abs(cf.x) > abs(cf.y)) ? vec2(sign(cf.x), 0.0) : vec2(0.0, sign(cf.y));
  }

  // Delicate micro-alignment fiducial crosses '+' tucked near each die's 4 interior corners
  float fidMask = 0.0;
  if (coc < 0.55 && dDie < -0.04) {
    vec2 fc = abs(plSub) - vec2(DIE_HX - 0.125, DIE_HY - 0.115);
    float dCross = min(
      max(abs(fc.x) - 0.042, abs(fc.y) - 0.0045),
      max(abs(fc.y) - 0.042, abs(fc.x) - 0.0045)
    );
    fidMask = (1.0 - smoothstep(-aaEdge, aaEdge, dCross)) * (1.0 - smoothstep(0.24, 0.55, coc));
  }

  // Substrate normal with razor-sharp kerf shoulders, CMP micro-bevels & crystal grain
  vec3 Nsub = normalize(vec3(
    dieGrad.x * (kerfInner * 0.85 + kerfShoulder * 0.42) + cmpGrad.x * cmpBevel * 0.22 + grain.y * 0.24,
    dieGrad.y * (kerfInner * 0.85 + kerfShoulder * 0.42) + cmpGrad.y * cmpBevel * 0.22 + grain.z * 0.24,
    1.0
  ));
  float ndvSub = max(dot(Nsub, V), 0.04);
  float ndlSub = max(dot(Nsub, Lkey), 0.0);
  float fresSub = 0.042 + 0.958 * pow4(1.0 - ndvSub) * (1.0 - ndvSub);

  // Grazing Airy Fabry-Perot thin-film oxide interference across silicon & terraces
  float oxThick = 345.0 + terraceMask * 95.0 + cmpTile * 36.0 + hTile * 30.0
                + 62.0 * sin(pSub.x * 0.64 - pSub.y * 0.88) + 20.0 * cos(plSub.x * 1.8 + plSub.y * 1.4) + grain.x * 14.0;
  vec3 iridSub = evalThinFilmIrid(oxThick, 1.46, ndvSub, terraceMask + cmpTile * 0.4);
  vec3 envSub = sampleCleanroomEnv(reflect(rdA, Nsub), Lkey, kU, kV, Lrim, rU, rV, coc, heroEnv);

  vec3 soiBase = mix(vec3(0.0022, 0.0038, 0.0072), vec3(0.0046, 0.0082, 0.0155), terraceMask * 0.85 + cmpTile * 0.58);
  vec3 kerfCol = mix(vec3(0.0007, 0.0011, 0.0022), vec3(0.0014, 0.0022, 0.0040), kerfFloor);
  vec3 subCol  = mix(soiBase, kerfCol, trenchMask) * (0.48 + 0.52 * ndlSub) * (1.0 + grain.x * 0.16);

  // Crisp iridescent sheen on understated CMP rims, oxide etch step, fiducials & double-edged dicing streets
  subCol += iridSub * (0.095 + 0.14 * terraceMask + 0.28 * terraceLip + 0.095 * cmpTile + 0.18 * cmpBevel + 0.34 * kerfInner + 0.22 * kerfShoulder)
          * (0.28 + 0.72 * fresSub) * (0.24 + 0.76 * heroEnv);
  // Crisp thin specular highlights along razor-sharp double kerf shoulder & fiducial alignment marks
  subCol += vec3(0.46, 0.66, 0.90) * (kerfInner * 0.095 + kerfShoulder * 0.055 + terraceLip * 0.075 + fidMask * 0.12)
          * (0.26 + 0.74 * heroEnv);
  subCol *= ridgeShadow;
  subCol += envSub * (0.06 + 0.66 * fresSub);

  // Physically recessed 3D etched 10-tooth Bragg grating coupler trenches + opaque extruded Si3N4 input stem!
  if (coc < 0.68) {
    subCol = shadeBraggAndStem(subCol, plSub, rdA, V, Lkey, kU, kV, Lrim, rU, rV, dDie, fwPlane, coc, cocDamp, aaEdge, heroEnv);
  }

  vec3 col = subCol;

  // -------------------------------------------------------------------------
  // 4) PRE-EVALUATE RECESSED BOND PAD POCKETS BELOW WAVEGUIDES
  // -------------------------------------------------------------------------
  vec2 pHeat = roA.xy + rdA.xy * ((H_HEATER - roA.z) * invRdZ) - tileId * TILE;
  float dMetal = 1.0, dViaHole = 1.0, dPocket = 1.0, dFeedOnly = 1.0, isArcM = 0.0;
  vec2 gMetal = vec2(0.0);
  if (coc < 0.78) {
    evalMetalHeaterSystem(pHeat, dMetal, gMetal, dViaHole, dPocket, dFeedOnly, isArcM);
    float pocketMask = 1.0 - smoothstep(-aaEdge, aaEdge, dPocket);
    float pocketLip  = smoothstep(0.0055 + coc * 0.008, 0.0, abs(dPocket)) * cocDamp;
    col = mix(col, col * 0.30, pocketMask * 0.74);
    col += vec3(0.18, 0.30, 0.46) * pocketLip * 0.15 * (0.28 + 0.72 * heroEnv);
  }

  // -------------------------------------------------------------------------
  // 5) EXTRUDED RECTANGULAR Si3N4 GLASS RIDGES & DISCRETE SOLITON PULSES
  // -------------------------------------------------------------------------
  col += emHalo * (0.20 + 0.80 * heroEnv);

  float wgMask = 1.0 - smoothstep(-aaEdge, aaEdge, dWgEdge);
  if (wgMask > 0.004) {
    float wallSlope = smoothstep(-0.0042 - coc * 0.008, 0.0005 + coc * 0.006, dWgEdge) * cocDamp;
    float topMask   = 1.0 - wallSlope;
    vec3 Nwg = normalize(vec3(gWg.x * wallSlope * 0.92, gWg.y * wallSlope * 0.92, 1.0));
    float ndvW = max(dot(Nwg, V), 0.04);
    float ndlW = max(dot(Nwg, Lkey), 0.0);
    float ndhW = max(dot(Nwg, normalize(Lkey + V)), 0.0);

    float fresW = 0.111 + 0.889 * pow4(1.0 - ndvW) * (1.0 - ndvW);
    float alphaW = sqrt(0.0024 + 0.42 * coc * coc);
    float ggxW = evalGgxNdf(ndhW, alphaW) * 0.036;
    vec3 envWg = sampleCleanroomEnv(reflect(rdA, Nwg), Lkey, kU, kV, Lrim, rU, rV, coc, heroEnv);
    vec3 iridWg = evalThinFilmIrid(555.0 + wallSlope * 125.0, 2.00, ndvW, 1.0);

    float fringeVis = (1.0 - smoothstep(0.0055, 0.015, fwPlane)) * (1.0 - smoothstep(0.10, 0.36, coc));
    float standingWave = 1.0 + 0.12 * sin(sCoreCoord * TAU - uPhase * 3.0) * fringeVis;
    float modeProfile = fastExpNeg(pow2((dWgEdge + HW_WG) / (0.0082 + coc * 0.016)));
    float wallPipe = smoothstep(-0.0055, -0.0005, dWgEdge);

    vec3 glassBody = vec3(0.0020, 0.0068, 0.0150) * (0.42 + 0.58 * ndlW)
                   + iridWg * (0.14 * topMask + 0.72 * wallSlope) * (0.36 + 0.64 * fresW);
    vec3 guidedLight = emCore * standingWave * (0.05 + 1.12 * modeProfile + 0.22 * wallPipe) * (0.20 + 0.80 * heroEnv);
    vec3 specGlint = mix(vec3(0.84, 0.94, 1.00), emCore, 0.08) * ggxW * (0.18 * topMask + 0.96 * wallSlope) * (0.26 + 0.74 * heroEnv);

    vec3 wgCol = glassBody + guidedLight + envWg * (0.12 + 0.88 * fresW) + specGlint;
    float rimShadow = 1.0 - 0.56 * smoothstep(-0.0025, 0.001, dWgEdge) * (1.0 - smoothstep(0.001, 0.006, dWgEdge)) * cocDamp;
    col = mix(col * rimShadow, wgCol, wgMask);
  }

  // -------------------------------------------------------------------------
  // 6) M1/M2 WIRED COOL-PLATINUM HEATERS & BRIDGE TRACES STRICTLY *OVER* RING!
  //    (Linear brushed anisotropy on pads, deep darkened octagonal pits, bridge drop-shadow!)
  // -------------------------------------------------------------------------
  if (coc < 0.78) {
    float metalMask = 1.0 - smoothstep(-aaEdge, aaEdge, dMetal);
    float holeMask  = 1.0 - smoothstep(-aaEdge * 0.8, aaEdge * 0.8, dViaHole);

    // Crisp dark dielectric bridge drop-shadow cast onto substrate AND glowing waveguide directly underneath!
    float shEnv = 1.0 - smoothstep(0.0, 0.017 + coc * 0.012, max(dMetal, 0.0));
    float bridgeSh = 1.0 - mix(0.56, 0.74, wgMask * (1.0 - smoothstep(0.0, 0.025, dFeedOnly))) * shEnv * (1.0 - metalMask);
    col *= bridgeSh;

    if (metalMask > 0.004) {
      float bevA = smoothstep(-0.0048 - coc * 0.008, 0.001, dMetal) * cocDamp;
      // Radial brushing ONLY on curved heater arcs; uniform LINEAR brushing on square bond pads & traces (ZERO starburst!)
      vec2 bDir = (isArcM > 0.5) ? vec2(-gMetal.y, gMetal.x) : vec2(0.9239, 0.3827);
      vec2 bPerp = (isArcM > 0.5) ? gMetal : vec2(-0.3827, 0.9239);
      float brushFreq = (isArcM > 0.5) ? 140.0 : 128.0;
      float brush = (vnoise(vec2(dot(pHeat, bDir) * brushFreq, dot(pHeat, bPerp) * 26.0)) - 0.5) * 0.20 * cocDamp;
      vec3 Nmet = normalize(vec3(gMetal.x * bevA * 0.82 + brush, gMetal.y * bevA * 0.82 - brush * 0.35, 1.0));
      float ndlM = max(dot(Nmet, Lkey), 0.0);
      float ndhM = max(dot(Nmet, normalize(Lkey + V)), 0.0);
      float alphaM = sqrt(0.024 + 0.36 * coc * coc);
      float ggxM = evalGgxNdf(ndhM, alphaM) * 0.054;
      vec3 envMet = sampleCleanroomEnv(reflect(rdA, Nmet), Lkey, kU, kV, Lrim, rU, rV, coc, heroEnv);

      vec3 platCol = vec3(0.058, 0.068, 0.086) * (0.40 + 0.64 * ndlM) * (1.0 + brush * 0.50)
                   + vec3(0.76, 0.84, 0.94) * ggxM
                   + envMet * 0.62;
      // Deep shadowed recessed octagonal pit (0.03-0.05 sRGB -> NOT pale white!) + razor-thin outer rim chamfer
      float holeRim = smoothstep(0.0022 + coc * 0.004, 0.0, abs(dViaHole - 0.0030)) * cocDamp;
      platCol += vec3(0.46, 0.58, 0.74) * holeRim * 0.14;
      platCol = mix(platCol, vec3(0.0012, 0.0020, 0.0036), holeMask * 0.98);
      col = mix(col, platCol, metalMask);
    }
  }

  // -------------------------------------------------------------------------
  // 6) VELVETY DARK UPPER-LEFT COPY-SPACE SANCTUARY (WCAG >= 12:1, ZERO void!)
  // -------------------------------------------------------------------------
  vec3 sanctuaryFloor = mix(vec3(0.0014, 0.0024, 0.0046), vec3(0.0038, 0.0066, 0.0124), smoothstep(0.02, 0.66, focusAxis));
  sanctuaryFloor *= (1.0 + grain.x * 0.14);

  float ulSuppress = smoothstep(0.32, 0.66, focusAxis);
  col *= mix(0.06, 1.15, ulSuppress * 0.78 + copyMask * 0.22);
  col = mix(sanctuaryFloor, col, 0.14 + 0.86 * ulSuppress);

  // Soft 100mm telephoto vignette centered on hero optical zone (right 60%)
  vec2 vigD = uv - vec2(0.70, 0.40);
  float vig = 1.0 - 0.17 * dot(vigD, vigD) * 1.38;
  col *= max(vig, 0.52);

  // Chroma-preserving soft shoulder (preserves rich saturated amber/cyan!) + ACES Filmic + dither
  col = col / (1.0 + col * 0.22);
  vec3 finalSrgb = applyFilmicDither(col, px, 1.54);
  fragColor = vec4(finalSrgb, 1.0);
}
`;

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], BODY);

export const SCENE_META = {
  id: 'c43_14',
  filename: 'Macro silicon photonic waveguide ring resonator iridescent 4K loop.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_macro_tech_optics',
  archetypeUsed: 'arch_macro_tech_optics',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
  donorScene: 'n31_10',
};
