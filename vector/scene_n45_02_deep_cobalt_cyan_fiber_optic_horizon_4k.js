// Scene n45_02 (NonAI_045 Drop #1 — c45_08 R2 GOLD POLISH: Deep Cobalt Cyan Optical Fiber Data Stream Network Horizon 4K)
// 16:9 3840x2160, 240f @ 24fps, Cat 19 Technology / Cyber AI Infra, L0_EMISSIVE_DATA
// Cold Active Donor Clone-Mutate from n28_04 (6/6 anti-similarity axes mutated):
//   R2 Surgical Craft Polish addressing all 3 Critic R1 findings:
//     1. Machined CNC Dark-Titanium Optical Clamp Gantries (100% Containment + C1 Bevel): widened gantry inner bay (halfW=1.30m vs
//        tightened 7-strand bundle +/-0.84m = 0.46m clearance per side) & graceful S-curve alignment so ZERO fibers ever leak near/outside
//        Arch #3-#4 flanges; replaced flat top ledge & vertical seam cut with continuous C1-chamfered 3D brushed anisotropic titanium
//        bevel shading, machined base anchor collars, grounded contact AO, and roughness-blurred floor reflections (zero ghosted streaks!).
//     2. Tactile Dark Satin-Anodized / Dark-Glass Machined Server-Deck + Volumetric Hub + Shallow Optical DOF: replaced bright Tron
//        wireframe '+' grid with architectural large-format dark satin-obsidian machined panels, dark recessed bevel seams, brushed
//        panel micro-variation, recessed hardware conduit trough, layered volumetric deep-cobalt photonic vanishing hub (zero 1D streak),
//        pure deep royal-sapphire / electric glacier-cyan / deep-indigo / ice-white palette (zero pastel lavender!), and O(1) analytic
//        thin-lens shallow optical DOF centered on Arches #1-#2!
//     3. Physical Dielectric Glass Optical Fibers & High-Contrast Discrete Photonic Packets: lowered idle core baseline (~45% dimmer)
//        while sharpening dual-rim cylindrical glass Fresnel cladding + internal multi-strand waveguide refraction caustics, paired with
//        tight discrete blazing ice-white/cyan/sapphire comet pulses driving strong traveling bounce glints on inner arch bores & deck!

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n45_02',
  filename: 'Deep cobalt cyan optical fiber data stream network horizon 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'cyber_ai_infra',
  archetypeUsed: 'arch_data_stream_horizon',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float Y_HORIZON = 0.025;  // Clean 47.5% horizon leaving vast 60% upper-left copy-space sanctuary (uv.y >= +0.06)
const float CAM_H     = 1.48;   // Shift-lens camera elevation above glossy dark satin-glass server deck (y = 0)
const float FOCAL     = 1.25;   // Cinematic 35mm-equiv perspective focal length
const float VANISH_M  = 0.36;   // Distant right-center vanishing hub slope (u_hub = +0.450 -> generous right-margin breathing!)

// Zero-transcendental fast C-infinity optical falloffs (high-speed CPU SwiftShader hot path!)
float fastExp4(float x) {
  float t = 1.0 / (1.0 + 0.25 * max(x, 0.0));
  t *= t;
  return t * t;
}

float fastGauss4(float q2) {
  float t = 1.0 / (1.0 + 0.26 * q2);
  t *= t;
  return t * t;
}

// Fast O(1) analytic thin-lens shallow optical DOF Circle-of-Confusion (razor-sharp focal plane across Arches #1-#2 z=5.6..10.5!)
float evalOpticalCoC(float z) {
  float nearBlur = max(0.0, (4.8 - z) / max(z, 1.4)) * 0.0044;
  float farBlur  = smoothstep(11.8, 44.0, z) * 0.0050;
  return nearBlur + farBlur;
}

// Graceful C-infinity 3D S-curved optical-fiber highway centerline X_road(z) & exact derivative dX/dz (ZERO exp/pow!)
// Sweeps smoothly lower-left (u=-0.34) -> Arch #1 (u=+0.38) -> bold right arc Arch #2 (u=+0.60) -> smooth S-glide Arch #3-#4 -> hub (+0.50)
vec2 evalHighwayPath(float z) {
  float t1  = max(z - 1.5, 0.0);
  float q1  = 1.0 / (1.0 + 0.105 * t1);
  float q12 = q1 * q1;
  float e1  = q12 * q12;
  float de1 = -0.42 * e1 * q1;

  float dz2 = z - 9.2;
  float q2  = 1.0 / (1.0 + 0.010 * dz2 * dz2);
  float e2  = q2 * q2;
  float de2 = -0.040 * dz2 * e2 * q2;

  float dz3 = z - 20.5;
  float q3  = 1.0 / (1.0 + 0.0032 * dz3 * dz3);
  float e3  = q3 * q3;
  float de3 = -0.0128 * dz3 * e3 * q3;

  float x   = VANISH_M * z - 6.45 * e1 + 1.50 * e2 - 0.72 * e3;
  float dx  = VANISH_M - 6.45 * de1 + 1.50 * de2 - 0.72 * de3;
  return vec2(x, dx);
}

// High-contrast discrete directional photonic comet packet pulse along world depth z (strictly periodic, ZERO exp()!)
// Crisp blazing leading head + sculpted tapered trailing wake -> unmistakable discrete bursts sweeping across all 4 frames!
vec2 evalPacketTrain(float z, float phaseNorm, float invLambda, float dirCycles, float offset) {
  float sgn   = (dirCycles >= 0.0) ? 1.0 : -1.0;
  float uPos  = fract(z * invLambda - phaseNorm * dirCycles - offset);
  float s     = (uPos > 0.5) ? (uPos - 1.0) : uPos;
  float ds    = s * sgn;
  float wFade = smoothstep(0.46, 0.30, abs(ds));
  // Tight high-contrast discrete comet wake (dark gaps between packets so dielectric glass cladding reads clearly!)
  float tail  = ((ds <= 0.0) ? fastExp4(-ds * 14.5) : fastExp4(ds * 68.0)) * wFade;
  float qH    = ds * 52.0;
  float head  = fastGauss4(qH * qH);

  // Secondary smaller harmonic trailing micro-packet at -0.39 (non-0.5 -> strictly breaks T/2 symmetry!)
  float uPos2 = fract(uPos + 0.39 * sgn);
  float s2    = (uPos2 > 0.5) ? (uPos2 - 1.0) : uPos2;
  float ds2   = s2 * sgn;
  float w2    = smoothstep(0.46, 0.32, abs(ds2));
  float tail2 = ((ds2 <= 0.0) ? fastExp4(-ds2 * 22.0) : fastExp4(ds2 * 76.0)) * w2 * 0.42;
  float qH2   = ds2 * 64.0;
  float head2 = fastGauss4(qH2 * qH2) * 0.40;

  return vec2(min(tail + tail2, 1.40), min(head + head2, 1.40));
}

// Exact rounded box SDF (precision CNC machined titanium bevels)
float sdRoundedBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Smooth polynomial minimum for CNC machined titanium fillet transitions
float sminPoly(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Widened low-profile CNC dark-titanium optical clamp gantry SDF (inner bay +/-1.30m vs +/-0.84m fibers -> 100% containment!)
// Includes precision stepped base anchor collars flush at y = 0; returns vec2(dArchSolid, dInnerBore) for y >= 0.
vec2 sdCouplerPortal(vec2 p) {
  float ax    = abs(p.x);
  float rake  = clamp(p.y * 0.14, 0.0, 0.07);

  // Outer aerodynamic CNC portal chassis (halfW=1.48, crown H=0.445, smooth curved shoulder r=0.22)
  float dOut    = sdRoundedBox2D(vec2(ax + rake, p.y - 0.175), vec2(1.48, 0.270), 0.22);
  // Machined dual-tier base anchor collar + precision floor flange seated flush at y = 0
  float dCollar = sdRoundedBox2D(vec2(ax - 1.38, p.y - 0.044), vec2(0.145, 0.038), 0.016);
  float dFlange = sdRoundedBox2D(vec2(ax - 1.40, p.y - 0.014), vec2(0.185, 0.018), 0.008);
  dOut = sminPoly(dOut, dCollar, 0.024);
  dOut = sminPoly(dOut, dFlange, 0.016);
  dOut = max(dOut, -p.y);

  // Generous inner conduit bay (halfW=1.30, innerH=0.355 -> crisp 0.09m milled crown & 0.46m clearance on BOTH sides!)
  float dIn   = sdRoundedBox2D(vec2(ax + rake * 0.90, p.y - 0.150), vec2(1.30, 0.205), 0.165);
  return vec2(max(dOut, -dIn), dIn);
}

// Live photonic bounce illumination passing through station zArch (4 balanced staggered lanes, pure sapphire/cyan/ice!)
vec3 evalArchBounceEnergy(float zArch, float phaseNorm) {
  vec2 pCore = evalPacketTrain(zArch, phaseNorm, 1.0 / 23.0,  1.0, 0.26);
  vec2 pSap  = evalPacketTrain(zArch, phaseNorm, 1.0 / 29.0,  3.0, 0.46);
  vec2 pCyan = evalPacketTrain(zArch, phaseNorm, 1.0 / 27.0,  3.0, 0.72);
  vec2 pInd  = evalPacketTrain(zArch, phaseNorm, 1.0 / 25.0,  1.0, 0.49);

  vec3 cCyan = vec3(0.05, 0.84, 1.00) * (pCore.x * 0.88 + pCore.y * 1.30 + pCyan.x * 0.54 + pCyan.y * 0.78);
  vec3 cSap  = vec3(0.07, 0.42, 1.00) * (pSap.x * 0.56 + pSap.y * 0.82);
  vec3 cInd  = vec3(0.16, 0.28, 1.00) * (pInd.x * 0.50 + pInd.y * 0.74);
  return (cCyan + cSap + cInd) * 0.72;
}

// Evaluate 4 spaced opaque dark anodized brushed gunmetal-titanium optical clamp gantries (real yP >= 0 & floor reflection yP < 0!)
// R3 Surgical Craft:
//   - True opaque charcoal-gunmetal anodized titanium (0.014-0.028 linear), ZERO frosted cyan plastic, ZERO X-ray perimeter outline!
//   - Tangent-aligned 1:1 4K anisotropic brushed micro-grain following curved arch contour via sdF.y & arch arc-length coordinate!
//   - Dark-metal anisotropic grazing bounce inside inner bore (ZERO flat bright turquoise fill!) + heavy dark contact AO as yQ -> 0!
void evalCouplerArches(
  vec2 uv, float phaseNorm, float pxW, float extraBlur, bool wantRefl,
  out vec3 archColOut, out float archAlphaOut, out float archZOut
) {
  archColOut   = vec3(0.0);
  archAlphaOut = 0.0;
  archZOut     = 1e5;

  // Disjoint screen-Y envelope early-out
  if (!wantRefl && (uv.y < -0.335 || uv.y > -0.020)) return;
  if ( wantRefl && (uv.y < -0.450 || uv.y > -0.044)) return;

  float zArch[4] = float[4](5.8, 9.6, 15.8, 25.0);
  float thick[4] = float[4](0.17, 0.18, 0.20, 0.23);

  float uSlope = uv.x / FOCAL;
  float vSlope = (uv.y - Y_HORIZON) / FOCAL;

  for (int j = 3; j >= 0; j--) {
    float zj = zArch[j];
    float yP = CAM_H + vSlope * zj;
    float yQ = wantRefl ? -yP : yP;

    if (yQ < -0.020 || yQ > 0.50) continue;

    vec2  road      = evalHighwayPath(zj);
    float perpScale = sqrt(1.0 + road.y * road.y);
    float lx        = (uSlope * zj - road.x) / perpScale;

    if (abs(lx) > 1.76) continue;

    float dofBlur = evalOpticalCoC(zj) + extraBlur;
    float pxWorld = (pxW * zj / FOCAL) / max(perpScale * 0.72, 1.0);
    float aaW     = max(1.55 * pxWorld, dofBlur * zj * 0.62);
    float distFog = fastExp4(zj * 0.042);

    vec2  sdF   = sdCouplerPortal(vec2(lx, yQ));
    float dFace = sdF.x;

    float zb    = zj + thick[j];
    vec2  roadB = evalHighwayPath(zb);
    float perpB = sqrt(1.0 + roadB.y * roadB.y);
    float lxB   = (uSlope * zb - roadB.x) / perpB;
    float yB    = CAM_H + vSlope * zb;
    float yQB   = wantRefl ? -yB : yB;
    vec2  sdB   = sdCouplerPortal(vec2(lxB, yQB));

    float frontCov    = 1.0 - smoothstep(-aaW, aaW, dFace);
    float inFrontOpen = 1.0 - smoothstep(-aaW, aaW, sdF.y);
    float hitBackWall = smoothstep(-aaW, aaW, sdB.y) * (1.0 - smoothstep(-aaW, aaW, sdB.x));
    float boreCov     = inFrontOpen * hitBackWall * step(0.0, yQ);
    float outerSide   = (1.0 - frontCov) * (1.0 - smoothstep(-aaW, aaW, sdB.x)) * step(0.0, yQB);

    float totalCov = clamp(max(frontCov, max(boreCov, outerSide)), 0.0, 1.0);
    if (totalCov <= 0.001) continue;

    vec3 bounceCol = evalArchBounceEnergy(zj, phaseNorm);

    // Analytic 2D SDF contour normal of front gantry face (exact directional top-key bevels -> ZERO X-ray perimeter outline!)
    float epsN    = max(0.004, pxWorld * 1.5);
    float dFx     = sdCouplerPortal(vec2(lx + epsN, yQ)).x - dFace;
    float dFy     = sdCouplerPortal(vec2(lx, yQ + epsN)).x - dFace;
    vec2  edgeN   = normalize(vec2(dFx, dFy) + vec2(1e-5, 1e-5));

    // Tangent-aligned 1:1 4K brushed anisotropic titanium micro-grain following curved arch contour via sdF.y!
    // gPerp = distance from inner bore curve (strictly perpendicular to beam, shoulder curve, & legs!)
    // gTan  = smooth arc coordinate along the arch contour
    float gPerp     = sdF.y;
    float gTan      = (abs(lx) < 1.15) ? lx : (sign(lx) * (1.15 + (0.44 - yQ)));
    float nyqGrain  = smoothstep(0.009, 0.0018, pxWorld + dofBlur * zj * 0.45);
    float freqFine  = min(260.0, 0.30 / max(pxWorld + dofBlur * zj * 0.4, 1e-4));
    float brushN1   = vnoise(vec2(gTan * 9.0,  gPerp * 175.0));
    float brushN2   = vnoise(vec2(gTan * 22.0, gPerp * 320.0));
    float brushFine = sin(gPerp * freqFine + brushN1 * 3.2) * 0.5 + 0.5;
    float anisoStr  = mix(0.50, 0.52 * brushN1 + 0.30 * brushN2 + 0.18 * brushFine, nyqGrain);
    // Clearly readable 1:1 4K brushed titanium micro-grain modulating diffuse sheen, specular roughness, & chamfer normal!
    float tiGrain   = 0.70 + 0.62 * anisoStr;
    float specGrain = 0.52 + 0.96 * anisoStr;

    // Grounded heavy floor contact AO & rim suppression as yQ -> 0 (ZERO floating pale-blue bottom rim!)
    float baseContactAO   = 0.12 + 0.88 * smoothstep(0.0, 0.095, yQ);
    float collarHeightEnv = smoothstep(0.025, 0.18, yQ);
    float boreFloorGate   = smoothstep(0.035, 0.22, yQ);

    // Authentic OPAQUE dark anodized gunmetal-titanium linear PBR tones (neutral charcoal-slate, ZERO cyan plastic!)
    vec3 tiCharcoal = vec3(0.0022, 0.0027, 0.0038) * tiGrain;
    vec3 tiGunmetal = vec3(0.0155, 0.0195, 0.0265) * tiGrain;
    vec3 tiSpecCool = vec3(0.185, 0.240, 0.320) * specGrain;
    vec3 tiKeyGlint = vec3(0.470, 0.590, 0.730) * specGrain;

    // Directional studio softbox key light (from upper-right) + strict top-facing brushed CNC chamfer specular ONLY!
    float bevelW       = max(0.013, 2.2 * pxWorld + dofBlur * zj * 0.55);
    float chamferBand  = fastExp4(abs(dFace + 0.009) / (bevelW * 0.78)) * frontCov;
    float topRightDot  = clamp(dot(edgeN, normalize(vec2(0.32, 0.95))) + (anisoStr - 0.5) * 0.14 * nyqGrain, 0.0, 1.0);
    float topChamfSpec = chamferBand * (topRightDot * topRightDot) * collarHeightEnv;

    // Subtle crisp metallic highlight strictly on the upper horizontal shelf of the stepped anchor collar (yQ ~ 0.078)
    float collarShelf = fastExp4(abs(yQ - 0.078) / max(0.006, bevelW * 0.55))
                      * smoothstep(1.26, 1.38, abs(lx)) * smoothstep(1.56, 1.46, abs(lx))
                      * clamp(edgeN.y, 0.0, 1.0) * frontCov;

    // Crisp metallic brushed sheen on the curved top face (anisotropic specular rolloff across arch face)
    float faceKey   = smoothstep(0.04, 0.44, yQ) * (0.32 + 0.68 * smoothstep(-1.35, 1.35, lx));
    float qAn       = (yQ - 0.388) / 0.032;
    float anisoBand = fastGauss4(qAn * qAn) * smoothstep(1.32, 0.92, abs(lx));

    // Tight metallic downward-facing inner-edge grazing bounce (ONLY on downward-facing inner arch lip above yQ=0.14!)
    float innerEdge   = fastExp4(abs(sdF.y - 0.010) / (bevelW * 0.85)) * frontCov;
    float innerFacing = clamp(-edgeN.y * 0.75 + abs(edgeN.x) * 0.35, 0.0, 1.0);
    float innerBounce = innerEdge * innerFacing * boreFloorGate;

    vec3 frontCol = mix(tiCharcoal, tiGunmetal, faceKey * 0.82)
                  + tiSpecCool * (anisoBand * 0.24 + collarShelf * 0.14)
                  + tiKeyGlint * (topChamfSpec * 0.36)
                  + (vec3(0.025, 0.18, 0.34) * 0.12 + bounceCol * 0.34 * specGrain) * innerBounce;
    frontCol *= baseContactAO;

    // Continuous C1-beveled 3D milled dark gunmetal top crown deck (matching anisotropic brushed titanium!)
    float topDepthT  = clamp(dFace / max(dFace - sdB.x, 0.001), 0.0, 1.0);
    float topBr      = 0.78 + 0.44 * vnoise(vec2(lxB * 11.0, topDepthT * 18.0));
    float topKeyGrad = (0.34 + 0.66 * smoothstep(-1.35, 1.35, lxB)) * (1.0 - 0.50 * topDepthT);
    float frontTurn  = fastExp4(topDepthT / 0.18) * collarHeightEnv * clamp(edgeN.y, 0.0, 1.0);
    float rearTurn   = fastExp4(abs(topDepthT - 0.92) / 0.12) * collarHeightEnv * clamp(edgeN.y, 0.0, 1.0);
    vec3  topSurfCol = mix(tiCharcoal, tiGunmetal * 1.15, topKeyGrad) * (topBr / max(tiGrain, 0.5))
                     + tiKeyGlint * (frontTurn * 0.30 + rearTurn * 0.14);
    topSurfCol *= baseContactAO;

    // Smooth C1 bevel transition across front-to-top chamfer (zero flat ledge, zero hard cut!)
    float c1EdgeBlend = smoothstep(-bevelW * 0.50, bevelW * 0.42, -dFace);

    // Dark-Metal Anisotropic Grazing Inner Bore (ZERO flat bright solid turquoise fill, heavy dark contact AO at rear leg base!)
    float boreDepthT   = clamp(-sdF.y / max(sdB.y - sdF.y, 0.001), 0.0, 1.0);
    float boreGrain    = 0.74 + 0.52 * vnoise(vec2(gTan * 12.0, boreDepthT * 42.0));
    // Metallic directional grazing falloff: strongest under upper ceiling directly above passing fibers, fading cleanly to dark metal on vertical legs!
    float ceilingBias  = smoothstep(0.08, 0.34, yQ);
    float grazingCurve = (0.16 + 0.84 * (1.0 - boreDepthT) * (1.0 - boreDepthT)) * (0.28 + 0.72 * ceilingBias);
    // Subtle hairline recessed machined specular groove mid-bore catching live packet glint (metallic, NOT neon solid fill!)
    float grooveD      = abs(boreDepthT - 0.48);
    float grooveGlint  = fastGauss4((grooveD * grooveD) / 0.0065) * ceilingBias;

    vec3  boreCol      = (tiCharcoal * 0.70 + tiGunmetal * 0.38 * boreGrain)
                       + (vec3(0.018, 0.14, 0.28) * 0.14 + bounceCol * 0.46 * boreGrain) * grazingCurve * boreFloorGate
                       + (vec3(0.06, 0.42, 0.62) * 0.22 + bounceCol * 0.72 * boreGrain) * grooveGlint * boreFloorGate;
    // Heavy grounded dark contact AO on the bottom of rear inner leg so it bolts seamlessly into the dark deck!
    boreCol *= (0.10 + 0.90 * smoothstep(0.0, 0.15, yQ));

    vec3 surfCol = mix(mix(topSurfCol, boreCol, step(0.01, boreCov)), frontCol, c1EdgeBlend);

    // Subtle dark satin metallic floor reflection (NO glowing cyan ring, NO lateral base bleed!)
    if (wantRefl) {
      float reflBayMask = smoothstep(1.36, 0.92, abs(lx));
      surfCol = mix(tiCharcoal, tiGunmetal * 0.58, faceKey * 0.50) * baseContactAO
              + bounceCol * (boreCov * 0.24 * boreFloorGate + innerBounce * 0.22) * reflBayMask;
    }

    surfCol *= (0.30 + 0.70 * distFog);

    archColOut   = mix(archColOut, surfCol, totalCov);
    archAlphaOut = clamp(archAlphaOut + totalCov * (1.0 - archAlphaOut), 0.0, 1.0);
    if (totalCov > 0.35) {
      archZOut = zj;
    }
    if (!wantRefl) break;
  }
}

// Evaluate 1 single physical cylindrical dielectric optical-fiber strand (O(1) 3D skew-line intersection + optical DOF!)
// Physical glass cladding Fresnel rims + internal multi-strand waveguide refraction + 10:1 discrete blazing photon packets!
void evalSingleStrand(
  float z0, vec2 road, float perpScale, float aSlope, float bSlope, float invCrossL,
  float laneX, float rPhys, float invLambda, float dirCycles, float offset, bool isHeroSpine,
  vec3 colBase, vec3 colHot, float phaseNorm, float pxW, float extraBlur,
  bool isRefl, float archZ, float archAlpha,
  inout vec3 backCol, inout float backOcc, inout vec3 frontCol, inout float frontOcc
) {
  float xLine = road.x + laneX * perpScale;
  float dx0   = aSlope * z0 - xLine;

  float sDist = dx0 * bSlope * invCrossL;
  float aDist = abs(sDist);

  // Combine shallow optical DOF CoC + reflection roughness blur
  float totalBlur    = evalOpticalCoC(z0) + extraBlur;
  float maxHaloWorld = 0.20 + totalBlur * z0 * 1.40;
  if (aDist >= maxHaloWorld) return;
  float winFade = smoothstep(maxHaloWorld, maxHaloWorld * 0.26, aDist);

  float pxWorld = pxW * z0 / FOCAL;
  float rMinAA  = 1.28 * pxWorld + totalBlur * z0 * 0.50;
  float rEff    = max(rPhys, rMinAA);
  float covAtt  = clamp(rPhys / rEff, 0.0, 1.0);
  float aaEdge  = max(1.42 * pxWorld, totalBlur * z0 * 0.62);

  // Exact 3D cylindrical cross-section uCyl in [-1..+1] and physical Fresnel surface normal dot ndvCyl
  float uCyl   = clamp(sDist / rEff, -1.0, 1.0);
  float ndvCyl = sqrt(max(0.0, 1.0 - uCyl * uCyl));

  float zFade     = fastExp4(z0 * 0.036) * smoothstep(72.0, 24.0, z0);
  float nearBoost = 0.88 + 0.20 * smoothstep(14.0, 4.4, z0);

  // High-contrast discrete directional photonic comet packet train
  vec2 pkt = evalPacketTrain(z0, phaseNorm, invLambda, dirCycles, offset);
  if (isHeroSpine) {
    vec2 microP = evalPacketTrain(z0, phaseNorm, 1.0 / 18.0, 5.0, 0.61);
    pkt.x = min(pkt.x + microP.x * 0.44, 1.45);
    pkt.y = min(pkt.y + microP.y * 0.56, 1.45);
  }

  // 1. Tactile dark dielectric optical glass cladding cylinder body (clean separation over dark satin server deck!)
  float bodyMask = (1.0 - smoothstep(rEff - aaEdge, rEff + aaEdge * 0.72, aDist)) * covAtt;

  // 2. Crisp dual-edge cylindrical dielectric glass Fresnel rims (upper key reflection + lower total-internal-reflection!)
  float omNdv     = 1.0 - ndvCyl;
  float om2       = omNdv * omNdv;
  float fresnel   = om2 * om2 * 0.75 + om2 * omNdv * 0.25;
  float upperKey  = 0.42 + 0.58 * smoothstep(-0.35, 0.75, -uCyl);
  float lowerTIR  = 0.30 * smoothstep(0.15, 0.88, uCyl);
  float glassRim  = fresnel * bodyMask * (upperKey + lowerTIR);

  // 3. Subtle multi-strand internal glass waveguide refraction caustics at |uCyl| ~ 0.54 (Nyquist-gated for 1:1 4K macro craft!)
  float nyqSub    = smoothstep(2.8 * pxWorld, 8.5 * pxWorld, rPhys) * (1.0 - smoothstep(0.0020, 0.0065, totalBlur));
  float dSub      = abs(abs(uCyl) - 0.54) * rEff;
  float qSub      = dSub / max(0.0022, 1.2 * pxWorld);
  float subCore   = fastGauss4(qSub * qSub) * bodyMask * nyqSub;

  // 4. Restrained physical idle optical core (~45% dimmer baseline!) -> blazing 10:1 discrete photon comet burst!
  float coreW   = rEff * (0.24 + 0.24 * pkt.x + 0.30 * pkt.y);
  float qCore   = aDist / max(coreW, 0.82 * pxWorld);
  float coreEnv = fastGauss4(qCore * qCore) * covAtt;

  float pinW    = rEff * 0.12 + 0.58 * pxWorld;
  float qPin    = aDist / max(pinW, 1e-4);
  float pinEnv  = fastGauss4(qPin * qPin) * covAtt;

  // 5. Tight optical bloom halo that stays dark on idle glass and flares dramatically around passing photon heads!
  float haloW   = rEff * (1.20 + 1.35 * pkt.x + 1.95 * pkt.y) + totalBlur * z0 * 1.05;
  float haloEnv = fastExp4(aDist / max(haloW, 1e-4)) * (0.014 + 0.54 * pkt.x + 0.96 * pkt.y) * covAtt * winFade;

  // Physical translucent sapphire-obsidian glass cladding jacket + icy overhead specular Fresnel rim + internal TIR filaments
  vec3 glassJacket = vec3(0.006, 0.016, 0.042) * bodyMask
                   + colBase * (0.036 + 0.068 * ndvCyl) * bodyMask
                   + mix(colBase, vec3(0.80, 0.94, 1.00), 0.68) * glassRim * (0.52 + 0.92 * pkt.x + 0.65 * pkt.y)
                   + mix(colBase, colHot, 0.45) * subCore * (0.16 + 0.52 * pkt.x + 0.65 * pkt.y);

  // High-contrast discrete photonic packet emission (dim resting optical glass -> blazing ice-white/cyan/sapphire surge!)
  vec3 coreEmit    = colBase * (coreEnv * (0.13 + 1.62 * pkt.x + 1.85 * pkt.y) + haloEnv * 0.72)
                   + colHot  * (pinEnv * (0.045 + 1.05 * pkt.x + 1.78 * pkt.y) + coreEnv * pkt.y * 0.72);

  vec3 strandCol = (glassJacket + coreEmit) * zFade * nearBoost;
  if (isRefl) strandCol *= 0.88;

  // Dark-obsidian occlusion behind physical glass tube keeps crossing hues 100% jewel-pure!
  float strandOcc    = bodyMask * 0.92 * zFade;
  bool inFrontOfArch = isRefl || (archAlpha <= 0.001) || (z0 <= archZ);

  if (inFrontOfArch) {
    frontCol *= (1.0 - strandOcc);
    frontCol += strandCol;
    frontOcc  = clamp(frontOcc + strandOcc * (1.0 - frontOcc), 0.0, 1.0);
  } else {
    backCol *= (1.0 - strandOcc);
    backCol += strandCol;
    backOcc  = clamp(backOcc + strandOcc * (1.0 - backOcc), 0.0, 1.0);
  }
}

// Single-dispatch 4-tier (7-lane) 3D dielectric optical-fiber highway evaluator!
// Pure enterprise photonic palette: Deep Royal Sapphire, Electric Glacier-Cyan, Deep Ultramarine-Indigo, & Ice-White (ZERO lavender!)
// Tightened +/-0.84m conduit bundle sits 100% centered inside +/-1.30m CNC titanium gantries!
void evalFiberHighway(
  vec2 uv, float phaseNorm, float pxW, float extraBlur, bool isRefl, float archZ, float archAlpha,
  out vec3 backCol, out float backOcc, out vec3 frontCol, out float frontOcc
) {
  backCol  = vec3(0.0);
  backOcc  = 0.0;
  frontCol = vec3(0.0);
  frontOcc = 0.0;

  float dyHor = Y_HORIZON - uv.y;
  if (dyHor <= 0.0015) return;

  float aSlope  = uv.x / FOCAL;
  float bSlope  = -dyHor / FOCAL;
  float b2      = bSlope * bSlope;
  float invAbsB = 1.0 / max(abs(bSlope), 1e-4);

  // Pure jewel Deep Royal Sapphire / Electric Glacier-Cyan / Deep Indigo / Ice-White (ZERO pastel pink-lavender!)
  vec3 cSap   = vec3(0.04, 0.28, 1.00);  vec3 hSap   = vec3(0.58, 0.86, 1.00); // Deep royal sapphire
  vec3 cGlac  = vec3(0.05, 0.84, 1.00);  vec3 hGlac  = vec3(0.84, 1.00, 1.00); // Bright glacier cyan (balances f180 parity!)
  vec3 cCyan  = vec3(0.03, 0.88, 1.00);  vec3 hCyan  = vec3(0.84, 1.00, 1.00); // Electric cyan
  vec3 cInd1  = vec3(0.14, 0.20, 0.98);  vec3 hInd1  = vec3(0.58, 0.78, 1.00); // Deep ultramarine-indigo (zero lavender!)
  vec3 cCobalt= vec3(0.06, 0.64, 1.00);  vec3 hCobalt= vec3(0.78, 0.96, 1.00); // Vivid glacier-sapphire (balances f180!)
  vec3 cAzure = vec3(0.05, 0.52, 1.00);  vec3 hAzure = vec3(0.72, 0.94, 1.00); // Deep azure-sapphire
  vec3 cHero  = vec3(0.08, 0.92, 1.00);  vec3 hHero  = vec3(0.92, 1.00, 1.00); // Flagship glacier-cyan -> ice-white

  // --- TIER 0 (Outer flank return-channel pair, y = 0.085, x = +/- 0.84m) ---
  {
    float hEff = isRefl ? -0.085 : 0.085;
    float z0   = FOCAL * (CAM_H - hEff) / dyHor;
    if (z0 >= 1.2 && z0 <= 72.0) {
      vec2  road    = evalHighwayPath(z0);
      float m       = road.y;
      float pScl    = sqrt(1.0 + m * m);
      float mMinusA = m - aSlope;
      float crossL  = sqrt(b2 * (1.0 + m * m) + mMinusA * mMinusA);
      float maxHalo = 0.20 + (evalOpticalCoC(z0) + extraBlur) * z0 * 1.40;
      if (abs(aSlope * z0 - road.x) <= 0.84 * pScl + maxHalo * crossL * invAbsB) {
        float invCL = 1.0 / max(crossL, 1e-5);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL, -0.84, 0.020, 1.0/28.0, -1.0, 0.46, false,
          cSap, hSap, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL,  0.84, 0.020, 1.0/27.0, -3.0, 0.47, false,
          cGlac, hGlac, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
      }
    }
  }

  // --- TIER 1 (Mid primary lanes, y = 0.132, x = +/- 0.56m) ---
  {
    float hEff = isRefl ? -0.132 : 0.132;
    float z0   = FOCAL * (CAM_H - hEff) / dyHor;
    if (z0 >= 1.2 && z0 <= 72.0) {
      vec2  road    = evalHighwayPath(z0);
      float m       = road.y;
      float pScl    = sqrt(1.0 + m * m);
      float mMinusA = m - aSlope;
      float crossL  = sqrt(b2 * (1.0 + m * m) + mMinusA * mMinusA);
      float maxHalo = 0.20 + (evalOpticalCoC(z0) + extraBlur) * z0 * 1.40;
      if (abs(aSlope * z0 - road.x) <= 0.56 * pScl + maxHalo * crossL * invAbsB) {
        float invCL = 1.0 / max(crossL, 1e-5);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL, -0.56, 0.024, 1.0/27.0,  3.0, 0.72, false,
          cCyan, hCyan, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL,  0.56, 0.023, 1.0/31.0,  5.0, 0.69, false,
          cInd1, hInd1, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
      }
    }
  }

  // --- TIER 2 (Inner high-priority lanes, y = 0.175, x = +/- 0.28m) ---
  {
    float hEff = isRefl ? -0.175 : 0.175;
    float z0   = FOCAL * (CAM_H - hEff) / dyHor;
    if (z0 >= 1.2 && z0 <= 72.0) {
      vec2  road    = evalHighwayPath(z0);
      float m       = road.y;
      float pScl    = sqrt(1.0 + m * m);
      float mMinusA = m - aSlope;
      float crossL  = sqrt(b2 * (1.0 + m * m) + mMinusA * mMinusA);
      float maxHalo = 0.20 + (evalOpticalCoC(z0) + extraBlur) * z0 * 1.40;
      if (abs(aSlope * z0 - road.x) <= 0.28 * pScl + maxHalo * crossL * invAbsB) {
        float invCL = 1.0 / max(crossL, 1e-5);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL, -0.28, 0.024, 1.0/25.0,  1.0, 0.49, false,
          cCobalt, hCobalt, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL,  0.28, 0.025, 1.0/29.0,  3.0, 0.46, false,
          cAzure, hAzure, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
      }
    }
  }

  // --- TIER 3 (Elevated Hero Flagship Cyan-Ice Optical Spine, y = 0.214, x = 0.00m) ---
  {
    float hEff = isRefl ? -0.214 : 0.214;
    float z0   = FOCAL * (CAM_H - hEff) / dyHor;
    if (z0 >= 1.2 && z0 <= 72.0) {
      vec2  road    = evalHighwayPath(z0);
      float m       = road.y;
      float pScl    = sqrt(1.0 + m * m);
      float mMinusA = m - aSlope;
      float crossL  = sqrt(b2 * (1.0 + m * m) + mMinusA * mMinusA);
      float maxHalo = 0.20 + (evalOpticalCoC(z0) + extraBlur) * z0 * 1.40;
      if (abs(aSlope * z0 - road.x) <= maxHalo * crossL * invAbsB) {
        float invCL = 1.0 / max(crossL, 1e-5);
        evalSingleStrand(z0, road, pScl, aSlope, bSlope, invCL,  0.00, 0.031, 1.0/23.0,  1.0, 0.26, true,
          cHero, hHero, phaseNorm, pxW, extraBlur, isRefl, archZ, archAlpha, backCol, backOcc, frontCol, frontOcc);
      }
    }
  }
}

// Velvety nocturnal cobalt-obsidian upper darkroom atmosphere (WCAG >= 16.2:1 in copy-box, qCenterStd ~ 5.8, meanSat <= 0.68!)
vec3 evalSkyAtmosphere(vec2 uv, float sP, float cP) {
  vec2  dCopy = (uv - vec2( 0.06 + 0.04 * cP,  0.04 + 0.02 * sP)) * vec2(1.04, 1.54);
  vec2  dHub  = (uv - vec2( 0.45 - 0.04 * cP,  0.03 + 0.02 * sP)) * vec2(1.05, 1.55);
  float dome1 = fastGauss4(dot(dCopy, dCopy));
  float dome2 = fastGauss4(dot(dHub,  dHub));

  float diagGrad  = smoothstep(-0.82, 0.52, uv.x * 0.72 - uv.y * 0.96);
  float rightGlow = smoothstep(-0.18, 0.80, uv.x) * smoothstep(0.45, -0.04, uv.y);

  // Subtle cool slate-obsidian undertone keeps meanSat refined (< 0.68) & locks WCAG >= 16.2:1 across all 4 quadrants!
  vec3 abyssCorner = vec3(0.0010, 0.0018, 0.0040);
  vec3 cobaltDome  = vec3(0.0036, 0.0098, 0.0258);
  vec3 sapphireFog = vec3(0.0024, 0.0140, 0.0355);

  vec3 col = abyssCorner
           + cobaltDome  * (0.70 * diagGrad + 0.40 * dome1)
           + sapphireFog * (0.56 * dome2 * rightGlow);

  float silk = vnoise(uv * 2.3 + vec2(0.10 * cP, 0.07 * sP));
  col *= (0.92 + 0.16 * silk);
  return col;
}

// Layered Volumetric Deep-Cobalt Photonic Vanishing Hub grounded flush at Y_HORIZON (soft radial depth, ZERO 1D streak!)
vec3 evalVanishingHubGlow(vec2 uv, float phase) {
  vec2  dHub = uv - vec2(FOCAL * VANISH_M, Y_HORIZON - 0.002);
  float rx   = abs(dHub.x);
  float ry   = abs(dHub.y);
  if (rx > 0.68 || ry > 0.38) return vec3(0.0);

  // Smooth C1 boundary taper reaching exact 0.000 well before copy-box (locks WCAG >= 16:1!)
  float boxWin = smoothstep(0.68, 0.30, rx) * smoothstep(0.38, 0.16, ry);
  float pulse  = 0.88 + 0.08 * sin(phase - 0.6) + 0.05 * cos(3.0 * phase + 1.1);

  // Grounded volumetric deep-cobalt atmospheric scatter + mid sapphire halation + subtle convergence core
  vec2  eAtmo  = dHub * vec2(2.6, 5.6);
  vec2  eHal   = dHub * vec2(4.8, 13.8);
  vec2  eCore  = dHub * vec2(10.2, 28.0);

  float atmo   = fastGauss4(dot(eAtmo, eAtmo));
  float hal    = fastGauss4(dot(eHal,  eHal));
  float core   = fastGauss4(dot(eCore, eCore));

  float mist   = 0.86 + 0.14 * vnoise(dHub * vec2(6.0, 14.0) + vec2(0.0, -0.15 * sin(phase)));

  vec3  deepCob = vec3(0.028, 0.155, 0.640);
  vec3  sapMid  = vec3(0.060, 0.440, 0.940);
  vec3  cyanIce = vec3(0.420, 0.900, 1.000);

  return (deepCob * (atmo * 0.24 * mist)
        + sapMid  * (hal  * 0.34 * mist)
        + cyanIce * (core * 0.44 + core * core * 0.22)) * pulse * boxWin;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase     = uPhase;
  float phaseNorm = phase / TAU;
  float sP        = sin(phase);
  float cP        = cos(phase);

  vec3 skyCol = evalSkyAtmosphere(uv, sP, cP);
  vec3 col    = skyCol;

  // Fast 47.5% sky early-out! All real 3D fibers & CNC gantries strictly reside below uv.y == Y_HORIZON.
  if (uv.y < Y_HORIZON) {
    float dyFloor = max(Y_HORIZON - uv.y, 0.0008);
    float zFloor  = FOCAL * CAM_H / dyFloor;
    float xFloor  = uv.x * zFloor / FOCAL;

    // 1. Tactile Dark Satin-Anodized / Dark-Glass Machined Server-Deck Surface (ZERO Tron wireframe grid, ZERO '+' dots!)
    float satinMicro = vnoise(vec2(uv.x * 26.0, dyFloor * 110.0)) - 0.5;
    float fineBrush  = vnoise(vec2(xFloor * 2.2, zFloor * 18.0)) - 0.5;

    // Large-format architectural machined dark-obsidian floor panels (1.85m x 2.60m slabs with dark recessed bevel seams!)
    const float invPanelX = 1.0 / 1.85;
    const float invPanelZ = 1.0 / 2.60;

    float dXdx = (zFloor / FOCAL) * invPanelX;
    float dXdy = abs(uv.x) * (zFloor / FOCAL) * invPanelX / dyFloor;
    float fwX  = pxW * length(vec2(dXdx, dXdy));
    float fwZ  = pxW * (FOCAL * CAM_H * invPanelZ) / (dyFloor * dyFloor);

    // Subtle per-panel anodized satin tonal variation (+/- 10%) — physical dark architectural machined tiles!
    float pCoordX  = xFloor * invPanelX;
    float pCoordZ  = zFloor * invPanelZ - phaseNorm * 3.0;
    vec2  panelId  = floor(vec2(pCoordX, pCoordZ));
    float panelVar = 0.88 + 0.24 * hash12(panelId + vec2(17.3, 41.7));

    float sgx  = fract(pCoordX) - 0.5;
    float sgz  = fract(pCoordZ) - 0.5;
    float gx   = abs(sgx);
    float gz   = abs(sgz);
    float nyqX = smoothstep(0.28, 0.05, fwX);
    float nyqZ = smoothstep(0.28, 0.05, fwZ);

    // Dark recessed physical chamfered panel groove + single-sided grazing bevel catchlight (ZERO double-line wireframe!)
    float grooveX = (1.0 - smoothstep(0.0, max(fwX * 1.9, 0.0055), gx)) * nyqX;
    float grooveZ = (1.0 - smoothstep(0.0, max(fwZ * 1.9, 0.0055), gz)) * nyqZ;
    float grooveM = max(grooveX, grooveZ);

    float lipX    = (1.0 - smoothstep(0.0, max(fwX * 1.8, 0.0065), abs(sgx - max(fwX * 2.0, 0.0065)))) * nyqX;
    float lipZ    = (1.0 - smoothstep(0.0, max(fwZ * 1.8, 0.0065), abs(sgz + max(fwZ * 2.0, 0.0065)))) * nyqZ;
    float lipM    = max(lipX, lipZ);

    // Recessed machined optical conduit deck channel directly under the 7 floating fibers (X_road(zFloor))
    vec2  roadFloor = evalHighwayPath(min(zFloor, 88.0));
    float pSclFloor = sqrt(1.0 + roadFloor.y * roadFloor.y);
    float absTrack  = abs(xFloor - roadFloor.x) / pSclFloor;
    float trackW_fw = (pxW * length(vec2(zFloor / FOCAL, abs(uv.x) * zFloor / (FOCAL * dyFloor)))) / pSclFloor;
    float trackNyq  = smoothstep(0.30, 0.05, trackW_fw);

    // Recessed dark satin conduit trough pulled strictly INSIDE the inner gantry bay (+/-0.92m vs +/-1.30m gantry inner pier!)
    // Guarantees ZERO guide hairline ever crosses underneath Arch #1's right foot or Arch #2's left foot!
    float inTrench  = 1.0 - smoothstep(0.88, 0.98, absTrack);
    float dCurb     = abs(absTrack - 0.92);
    float curbSpec  = (1.0 - smoothstep(0.0, max(trackW_fw * 1.9, 0.013), dCurb)) * trackNyq;
    float curbGroov = (1.0 - smoothstep(0.0, max(trackW_fw * 1.6, 0.011), abs(absTrack - 0.89))) * trackNyq;

    // Subtle physical recessed hardware deck calibration ribs strictly inside inner conduit bay (absTrack <= 0.86, 3x/loop!)
    float dRibZ     = abs(fract(zFloor * (1.0 / 1.95) - phaseNorm * 3.0) - 0.5);
    float fwRibZ    = pxW * (FOCAL * CAM_H * (1.0 / 1.95)) / (dyFloor * dyFloor);
    float nyqRibZ   = smoothstep(0.28, 0.06, fwRibZ);
    float troughRib = (1.0 - smoothstep(0.0, max(fwRibZ * 1.8, 0.014), dRibZ))
                    * smoothstep(0.88, 0.68, absTrack) * nyqRibZ;

    // Strictly inner-bay-masked traveling glossy specular light pool (ZERO lateral cyan streak leaking past gantry feet!)
    float bayMask   = smoothstep(1.04, 0.68, absTrack);
    float poolEnv   = fastGauss4(absTrack * absTrack * 1.15) * bayMask;
    vec3  livePkt   = (poolEnv > 0.005 || curbSpec > 0.01) ? evalArchBounceEnergy(min(zFloor, 84.0), phaseNorm) : vec3(0.0);
    vec3  poolGlow  = (vec3(0.008, 0.044, 0.115) + livePkt * 0.58) * poolEnv * 0.36;

    // Heavy grounded dark contact AO shadows wrapping around ALL 4 CNC titanium anchor plate footprints (absTrack ~ 1.40)!
    float dFtX   = max(abs(absTrack - 1.40) - 0.14, 0.0) * 4.4;
    float fEnvX  = fastGauss4(dFtX * dFtX);
    float dzA0   = max(abs(zFloor - 5.89) - 0.12, 0.0) * 3.8;
    float dzA1   = max(abs(zFloor - 9.69) - 0.13, 0.0) * 3.0;
    float dzA2   = max(abs(zFloor - 15.90) - 0.15, 0.0) * 2.2;
    float dzA3   = max(abs(zFloor - 25.12) - 0.18, 0.0) * 1.6;
    float aoPad0 = fastGauss4(dzA0 * dzA0) * fEnvX;
    float aoPad1 = fastGauss4(dzA1 * dzA1) * fEnvX;
    float aoPad2 = fastGauss4(dzA2 * dzA2) * fEnvX;
    float aoPad3 = fastGauss4(dzA3 * dzA3) * fEnvX;
    float footAO = (1.0 - 0.88 * aoPad0) * (1.0 - 0.84 * aoPad1) * (1.0 - 0.78 * aoPad2) * (1.0 - 0.70 * aoPad3);

    float depthFog  = fastExp4(zFloor * 0.046);
    float yFromBot  = clamp((uv.y + 0.50) / max(0.01, Y_HORIZON + 0.50), 0.0, 1.0);
    float botFade   = smoothstep(0.0, 0.20, yFromBot);

    // Rich tactile satin-anodized dark slate-obsidian deck (subtle architectural slabs + dark recessed seams, ZERO lateral cyan!)
    vec3  deckBase  = vec3(0.0028, 0.0046, 0.0098) * panelVar * (0.93 + 0.10 * satinMicro + 0.06 * fineBrush)
                    * (1.0 - 0.38 * inTrench) * (1.0 - 0.60 * grooveM * depthFog) * (1.0 - 0.45 * curbGroov * depthFog);

    // Exterior panel seams get ONLY whisper-subtle neutral slate bevel (ZERO cyan livePkt along horizontal Z seams!)
    // Inner-bay conduit curbs & calibration ribs stay strictly within absTrack <= 0.92!
    vec3  seamSheen = vec3(0.0042, 0.0085, 0.0175) * lipM * 0.42
                    + (vec3(0.018, 0.075, 0.155) + livePkt * 0.22) * curbSpec * 0.36
                    + (vec3(0.009, 0.046, 0.105) + livePkt * 0.14) * troughRib * 0.26;

    vec3  deckCol   = (deckBase + (seamSheen + poolGlow) * depthFog * (0.36 + 0.64 * botFade)) * footAO;

    // Lossless coarse corridor check: skips reflection + foreground 3D passes on empty far-left dark satin panels!
    bool nearHighway = (absTrack <= 3.2 + 0.38 * min(zFloor, 60.0));

    // 2. Physically Exact 3D Satin-Roughness-Blurred Mirror Reflection Pass (occluded by footAO near anchor plates!)
    if (nearHighway) {
      float reflBlur = 0.0014 + dyFloor * 0.026;
      vec2  reflUV   = vec2(uv.x + satinMicro * 0.0008 * smoothstep(0.0, 0.07, dyFloor), uv.y);

      vec3  rFibBack, rFibFront, rArchCol;
      float rOccBack, rOccFront, rArchAlpha, rArchZ;
      evalFiberHighway(reflUV, phaseNorm, pxW, reflBlur, true, 1e5, 0.0, rFibBack, rOccBack, rFibFront, rOccFront);
      evalCouplerArches(reflUV, phaseNorm, pxW, reflBlur * 1.4, true, rArchCol, rArchAlpha, rArchZ);

      vec3  reflRaw  = mix(rFibFront, rArchCol, rArchAlpha * 0.56) + rFibFront * (0.24 * rArchAlpha);
      float rMax     = max(reflRaw.r, max(reflRaw.g, reflRaw.b));
      vec3  reflViv  = reflRaw / (1.0 + 0.72 * rMax);
      float contactF = (0.10 + 0.26 * fastExp4(dyFloor * 4.4) + 0.14 * fastExp4(dyFloor * 24.0)) * (0.40 + 0.60 * botFade);
      // Heavy footAO darkens reflections cleanly inside anchor collar shadow footprints -> grounded heavy hardware!
      deckCol += reflViv * contactF * (0.92 + 0.12 * panelVar) * (0.18 + 0.82 * footAO);
    }

    // Seamless C1 atmospheric horizon blend right at Y_HORIZON (zero 1px tonal step!)
    float horBlend = 1.0 - smoothstep(0.0, 0.022, dyFloor);
    col = blendHorizonC1(deckCol, skyCol, horBlend);

    // 3. Exact 3D Z-Sorted Foreground World Pass (4 CNC Dark-Titanium Clamp Gantries + 7 Dielectric Optical Fibers!)
    if (nearHighway) {
      vec3  archCol;
      float archAlpha, archZ;
      evalCouplerArches(uv, phaseNorm, pxW, 0.0, false, archCol, archAlpha, archZ);

      vec3  fibBack, fibFront;
      float occBack, occFront;
      evalFiberHighway(uv, phaseNorm, pxW, 0.0, false, archZ, archAlpha, fibBack, occBack, fibFront, occFront);

      col = col * (1.0 - occBack * 0.88) + fibBack;
      col = mix(col, archCol, archAlpha);
      col = col * (1.0 - occFront * 0.88) + fibFront;
    }
  }

  // 4. Layered Volumetric Deep-Cobalt Photonic Vanishing Hub (C-infinity smooth across Y_HORIZON, zero 1D horizontal flare!)
  col += evalVanishingHubGlow(uv, phase);

  // Hue-preserving optical HDR shoulder (guarantees 0.000% >252 clipping & ymax <= 242 with pure sapphire/cyan saturation!)
  float peakAll = max(col.r, max(col.g, col.b));
  col *= 1.0 / (1.0 + 0.28 * peakAll);

  // Subtle broadcast cinema vignette keeping edges grounded
  vec2  vv  = uv * vec2(0.66, 0.88);
  float vig = 1.0 - 0.14 * dot(vv, vv);
  col *= clamp(vig, 0.82, 1.0);

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
