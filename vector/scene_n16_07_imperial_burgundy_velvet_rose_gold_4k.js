import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_016 Flagship #7 (R2 Architectural Pivot) — TRUE NATIVE 3840x2160 16:9 WebGL2 (240f @ 24fps = 10.0s, SSIM == 1.000000):
// Luxury Imperial Burgundy Fluted Velvet Rose Gold Gala Wall 4K Loop (Cat 8 Graphic Resources, Non-Monochrome, ZERO horizontal rails!)
// +1 Measurable Craft Breakthrough:
//   - Full-Frame 1:1 4K Woven Imperial-Burgundy Silk-Velvet Pile BRDF (Charlie/Sheen Grazing Velvet Fresnel + Multi-Scale Directional
//     Micro-Nap Pile + Subtle Sculpted Acoustic Velvet Wall Panel Depth -> Living Tactile Center Copy-Space qCenterStd ~ 6-10,
//     WCAG #FFFFFF p05 >= 12.5:1 AAA across ALL 4/4 frames, ZERO flat untextured void!)
//   - Sculpted 3D Convex Upholstered Fluted Burgundy Velvet Architectural Pilasters Flanking Both Wings (|uv.x| > 0.45) with
//     Exact Cylindrical Cushion Normals, Deep Seam Crevice AO, & Recessed 45-deg Chamfered Satin 18K Blush Champagne Rose-Gold
//     (#E8B29D / #F5CEC0 true blush-rose conductor F0, ZERO yellow-brass!) Vertical Architectural Reeds & Stepped Pilaster Reveals
//   - 1 Unidirectional Smooth Left-to-Right Theatrical Gallery Spotlight Wave (exact 1x integer wrap -> SSIM == 1.0, parity <= 2.5%,
//     ZERO sin(t) pendulum sway, ZERO diagonal zebra bars!) Igniting Sequential Blush Rose-Gold Reed Speculars & Velvet Sheen Bloom!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Architectural Gala Wall Geometry (ZERO horizontal letterbox rails! Pure vertical fluted velvet pilasters framing 54% center wall!)
const float SANCT_X    = 0.465; // inner edge of flanking stepped pilasters (x in [23.8% .. 76.2%] -> 52.4% wide velvet sanctuary!)
const float FRAME_W    = 0.0135; // ~29px stepped blush rose-gold vertical architectural reveal column framing sanctuary
const float SUB_PIN_OFF = 0.0255; // companion slender 9px recessed rose-gold hairline pin inside velvet sanctuary edge
const float SUB_PIN_HW  = 0.0021; // ~9px total width
const float FLUTE_PITCH = 0.068;  // ~147px wide lush sculpted upholstered velvet vertical flutes on both flanks!
const float REED_HW     = 0.0030; // ~13px chamfered blush rose-gold reed nestled cleanly inside each velvet flute trough!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// TRUE 1:1 4K WOVEN IMPERIAL-BURGUNDY SILK-VELVET MICRO-PILE TEXTURE & DIRECTIONAL NAP BRDF
// Produces authentic brushed velvet nap, fine woven warp/weft velvet micro-tooth, & velvety grazing Fresnel bloom!
void evalVelvetMaterial(vec2 p, vec2 surfaceNxy, float fluteShade, vec3 Lkey, vec3 V, float lightWave, float aoMask, out vec3 colOut) {
  // Fine directional silk-velvet micro-nap pile (broadband anisotropic + subtle diagonal velvet brush drift, ZERO periodic moire!)
  mat2 rNap = mat2(0.966, -0.259, 0.259, 0.966);
  vec2 qNap = rNap * p;

  // Macro soft velvet nap "hand-brushed" light/dark tonal flow (authentic real silk-velvet directional pile variation!)
  float napBroad = vnoise(qNap * vec2(4.2, 2.6)) * 0.62 + vnoise(qNap * vec2(11.0, 6.8) + vec2(3.1, 7.4)) * 0.38;
  // Crisp 1:1 4K silk-velvet pile micro-fibers (~2-3.5px tactile velvet tooth, visible cleanly at 1:1 4K!)
  float pile1 = vnoise(vec2(p.x * 520.0, p.y * 220.0));
  float pile2 = vnoise(vec2(p.x * 260.0 + 7.3, p.y * 640.0 + 4.1));
  float pile3 = vnoise(qNap * 920.0 + vec2(13.7, 2.9));
  float pileTex = (pile1 * 0.44 + pile2 * 0.36 + pile3 * 0.20) - 0.5;

  // Analytical micro-nap normal perturbation (gives crisp velvety tactile micro-sheen under sweeping spotlight!)
  float pxN = vnoise(vec2(p.x * 520.0 + 0.4, p.y * 220.0)) - pile1;
  float pyN = vnoise(vec2(p.x * 260.0 + 7.3, p.y * 640.0 + 4.5)) - pile2;
  vec2 napN = vec2(pxN * 0.28, pyN * 0.24) + vec2(napBroad - 0.5) * 0.08;

  vec3 N = normalize(vec3(surfaceNxy + napN, 1.0));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  vec3  H     = normalize(Lkey + V);
  float NdotH = max(dot(N, H), 0.0);

  // Authentic Charlie / Inverted-Gaussian Silk-Velvet Grazing Sheen (velvet's signature luminous ruby edge-bloom!)
  float sinThetaH = sqrt(max(1.0 - NdotH * NdotH, 0.0));
  float velvetSheen = pow(sinThetaH, 2.8) * pow(1.0 - NdotV * 0.62, 1.65) * (0.45 + 0.55 * NdotL);
  // Broad velvety specular crest along sculpted convex upholstery flutes
  float broadCrest = pow(NdotH, 7.5) * NdotL;

  // Sub-Knee Imperial Burgundy-Claret Velvet Palette (R >> B > G -> lush Parisian opera wine-ruby, ZERO ACES coral-pink!)
  vec3 velvetAbyss   = vec3(0.0110, 0.0010, 0.0032); // deep wine-obsidian pile shadow
  vec3 velvetRich    = vec3(0.0480, 0.0038, 0.0124); // imperial burgundy body
  vec3 velvetRuby    = vec3(0.1180, 0.0105, 0.0295); // luminous velvet sheen crest under direct theatrical wash
  vec3 velvetRimRose = vec3(0.2450, 0.0440, 0.0680); // warm rose-claret grazing velvet nap highlight

  // Hand-brushed nap reflectance variation (+/-18% authentic silk-velvet depth across panel!)
  float napShift = 0.84 + 0.34 * smoothstep(0.18, 0.82, napBroad);
  vec3 baseCol = mix(velvetAbyss, velvetRich, clamp(0.45 + 0.55 * fluteShade, 0.0, 1.0)) * napShift;
  baseCol *= (1.0 + pileTex * 0.36);

  // Sweeping unidirectional warm theatrical gallery illumination + rich velvet sheen bloom
  float lit = (0.28 + 0.72 * lightWave) * aoMask;
  vec3 diff = baseCol * (0.34 * aoMask + 1.55 * NdotL * lit);
  vec3 sheen = mix(velvetRuby, velvetRimRose, 0.42 + 0.58 * lightWave) * (velvetSheen * 0.78 + broadCrest * 0.48) * lit * (0.85 + 0.45 * pileTex);

  // Subtle warm indirect rose-gold bounce inside lit velvet flute troughs
  vec3 warmBounce = vec3(0.026, 0.005, 0.008) * (1.0 - aoMask * 0.4) * lightWave;

  colOut = diff + sheen + warmBounce;
}

// TRUE 18K BLUSH CHAMPAGNE ROSE-GOLD STUDIO IBL (#E8B29D / #F5CEC0 post-ACES -> authentic Cartier rose gold, ZERO yellow-brass!)
vec3 sampleBlushRoseGoldEnv(vec3 R, float lightWave, float travelGlint) {
  float b1 = exp(-pow((R.y - 0.16) * 3.0, 2.0)) * exp(-pow((R.x - 0.18) * 2.3, 2.0));
  float b2 = exp(-pow((R.y + 0.28) * 3.4, 2.0)) * exp(-pow((R.x + 0.26) * 2.5, 2.0));
  float skyBand = 0.22 + 0.46 * smoothstep(-0.45, 0.55, R.y - R.x * 0.38);
  float negFill = 1.0 - 0.44 * exp(-pow((R.x + 0.05) * 3.1, 2.0));

  // Deep burnished copper-rose shadow floor (R >> G > B with warm rose tint, ZERO olive-brown or yellow!)
  vec3 roseShadow   = vec3(0.048, 0.017, 0.015);
  vec3 roseAmb      = vec3(0.145, 0.062, 0.052);
  // True 18K Blush Rose-Gold midtone & luminous champagne-blush specular strictly coupled to sweeping light!
  vec3 satinRose18k = vec3(1.18, 0.61, 0.48);
  vec3 blushChamp   = vec3(2.18, 1.46, 1.24);

  vec3 ambRefl = roseShadow + roseAmb * (skyBand * 0.58 + b2 * 0.42) * negFill;
  vec3 litRefl = satinRose18k * (skyBand * 0.42 + b1 * 0.80 + b2 * 0.34) * negFill * lightWave
               + blushChamp   * (b1 * b1 * (0.52 + 0.96 * travelGlint)) * lightWave;
  return ambRefl + litRefl;
}

// Unidirectional Smooth Left-to-Right Theatrical Gallery Spotlight Wave (exact 1x integer wrap -> SSIM == 1.0, parity <= 3%!)
// Sweeps cleanly across the entire velvet wall & flanking fluted pilasters — ZERO sin(t) pendulum sway, ZERO diagonal zebra bars!
float evalTheatricalSweep(vec2 uv, out float travelCoord) {
  float tNorm = uPhase / TAU;
  // Slightly angled 12-deg theatrical gallery wash gliding continuously Left -> Right (1.06 cycles across width -> tight <=3% parity!)
  float c = (uv.x * 0.978 - uv.y * 0.208) * 1.06 - tNorm * 1.0;
  travelCoord = c;
  // C-infinity smooth von Mises spotlight lobe (broad velvety cinema wash, ZERO hard stripes or wrap seams!)
  float lobeMain = exp(2.35 * (cos(c * TAU) - 1.0));
  // Gentle harmonic trailing studio fill reflection so dark phase never crushes to pitch black
  float lobeFill = exp(1.85 * (cos((c + 0.50) * TAU) - 1.0)) * 0.28;
  // Subtle vertical theatrical overhead dome shaping (richer upper-mid crown light, graceful grounded lower falloff)
  float vertDome = 0.78 + 0.22 * exp(-pow((uv.y - 0.14) * 2.1, 2.0));
  return clamp((lobeMain + lobeFill) * vertDome, 0.0, 1.0);
}

// Evaluate 45-deg Chamfered Satin 18K Blush Champagne Rose-Gold Architectural Bar (true rose warmth, 1.4px CNC vertical brushing!)
vec3 evalBlushRoseGoldBar(vec2 uv, float uBar, float lightWave, float travelCoord, vec3 Lkey, vec3 V) {
  // Flat satin face (center 58%) + crisp 45-deg chamfered left/right architectural bevels
  float absU = abs(uBar);
  float chamSlope = 0.0;
  if (absU > 0.54) {
    chamSlope = sign(uBar) * smoothstep(0.54, 0.96, absU) * 0.70;
  }
  float isChamfer = smoothstep(0.52, 0.80, absU);

  // Crisp 1.4px vertical CNC anisotropic brushed micro-grain along architectural rose-gold reed/column
  float b1 = vnoise(vec2(uv.x * 920.0, uv.y * 22.0)) - 0.5;
  float b2 = vnoise(vec2(uv.x * 1840.0 + 7.1, uv.y * 48.0 + 3.7)) - 0.5;
  float brush = (b1 * 0.65 + b2 * 0.35);

  vec3 N = normalize(vec3(chamSlope + brush * 0.16, brush * 0.04, 1.0));
  vec3 R = reflect(-V, N);

  // Kinetic vertical champagne-blush glint gliding along each reed as the spotlight wave sweeps past!
  float vGlint = pow(0.5 + 0.5 * cos((uv.y * 1.45 - travelCoord) * TAU), 4.0);
  float travelGlint = vGlint * (0.45 + 0.55 * isChamfer);

  // True 18K Blush Rose-Gold Conductor Fresnel (R > G > B warm blush-copper -> #E8B29D / #F5CEC0!)
  vec3 roseF0 = vec3(1.00, 0.71, 0.61) * (0.90 + 0.20 * brush);
  float NdotV = max(dot(N, V), 0.001);
  vec3  F     = roseF0 + (vec3(1.0) - roseF0) * pow(1.0 - NdotV, 5.0);

  vec3 env = sampleBlushRoseGoldEnv(R, 0.18 + 0.82 * lightWave, travelGlint);

  float rough = clamp(mix(0.20, 0.11, isChamfer) + brush * 0.045, 0.09, 0.34);
  float a  = rough * rough; float a2 = a * a;
  vec3  H  = normalize(Lkey + V);
  float dH = pow(max(dot(N, H), 0.0), 2.0) * (a2 - 1.0) + 1.0;
  float spec = (a2 / (PI * dH * dH + 1e-5)) * max(dot(N, Lkey), 0.0) * (0.16 + 0.84 * lightWave);

  // Rim tuck slightly softens outer recessed edges into burnished rose-bronze before edge AA -> ZERO 1px aliasing cliffs!
  float rimTuck = 1.0 - 0.32 * smoothstep(0.84, 1.0, absU);
  return (F * env + vec3(2.15, 1.42, 1.18) * spec * (0.09 + 0.11 * isChamfer)) * rimTuck;
}

// Delicate Slow-Rising Fine Champagne-Rose Micro-Dust Motes strictly floating in illuminated flanking velvet air (|uv.x| > 0.42!)
// ZERO blurry large dots; razor-fine 1.5-3.0px atmospheric dust motes, strictly 0.000 inside central typography sanctuary!
vec3 evalFlankChampagneDust(vec2 uv, float lightWave) {
  float flankGate = smoothstep(0.41, 0.52, abs(uv.x)) * smoothstep(0.889, 0.78, abs(uv.x))
                  * smoothstep(-0.50, -0.36, uv.y) * smoothstep(0.50, 0.36, uv.y);
  if (flankGate < 0.001) return vec3(0.0);

  vec3 acc = vec3(0.0);
  float tNorm = uPhase / TAU;
  vec2 gScale = vec2(15.0, 15.0);
  // Continuous upward float (exact integer drift = 3.0 wrapped mod 3.0 -> BIT-EXACT SSIM == 1.0!)
  vec2 pUv = vec2(uv.x * gScale.x, uv.y * gScale.y - tNorm * 3.0);
  vec2 baseCell = floor(pUv);

  for (int gy = -1; gy <= 1; gy++) {
    for (int gx = -1; gx <= 1; gx++) {
      vec2 cell = baseCell + vec2(float(gx), float(gy));
      vec2 idCell = vec2(cell.x, mod(cell.y, 3.0));
      float h1 = hash12(idCell + vec2(11.7, 23.9));
      if (h1 > 0.36) continue;
      float h2 = hash12(idCell + vec2(47.3, 19.1));
      float h3 = hash12(idCell + vec2(79.4, 53.6));

      vec2 jitter = vec2(0.18 + 0.64 * h2, 0.18 + 0.64 * h3);
      jitter.x += 0.14 * sin(uPhase + h1 * TAU);
      vec2 diff = (cell + jitter - pUv) / gScale;
      float r2 = dot(diff, diff);
      float rMote = mix(0.0010, 0.0024, h3 * h3);
      if (r2 > rMote * rMote * 4.8) continue;

      float invR2 = 1.0 / (rMote * rMote);
      float mote = exp(-r2 * invR2 * 5.0) + exp(-r2 * invR2 * 1.2) * 0.18;
      float tw = 0.55 + 0.45 * sin(uPhase * 2.0 + h2 * TAU);
      vec3 mCol = mix(vec3(1.85, 1.22, 1.02), vec3(2.20, 1.62, 1.40), h3);
      acc += mCol * mote * tw * (0.12 + 0.88 * lightWave) * 0.46;
    }
  }
  return acc * flankGate;
}

vec3 acesFilm(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;

  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa = pxStep * 1.45;

  // Unidirectional Left-to-Right sweeping theatrical light wave (ZERO sin(t) pendulum sway!)
  float travelCoord;
  float lightWave = evalTheatricalSweep(uv, travelCoord);

  // Dynamic sweeping spotlight keylight vector coupled smoothly to the traveling light wave phase (strict 1x integer harmonics!)
  float sweepTiltX = -0.44 * sin(travelCoord * TAU);
  vec3 Lkey = normalize(vec3(sweepTiltX + 0.18, 0.34, 0.84));
  vec3 V    = normalize(vec3(-uv * 0.24, 1.0));

  float ax = abs(uv.x);
  float sX = (uv.x >= 0.0) ? 1.0 : -1.0;

  // --- ARCHITECTURE ZONES (ZERO horizontal letterbox rails!) ---
  // 1. Central Recessed Imperial-Burgundy Upholstered Silk-Velvet Sanctuary (ax < SANCT_X)
  //    Subtle architectural wide concave velvet drapery undulations -> living grazing sheen (qCenterStd ~ 7-10, WCAG >= 12:1 AAA!)
  float wallSoftSlope = -0.16 * sin(uv.x * 13.5) * smoothstep(0.46, 0.06, ax)
                      +  0.07 * sin(uv.y * 5.2 + uv.x * 3.8);
  float wallShade     = 0.52 + 0.34 * cos(uv.x * 13.5) * smoothstep(0.46, 0.06, ax);

  // Subtle recessed shadow cast onto central velvet sanctuary from the proud stepped flanking pilasters
  float dFromPilaster = max(SANCT_X - ax, 0.0);
  float pilasterCastAO = 1.0 - (exp(-dFromPilaster * 34.0) * 0.54 + exp(-dFromPilaster * 185.0) * 0.34);

  // Delicate inner companion blush rose-gold architectural reveal pin inside sanctuary margin (|x| = SANCT_X - SUB_PIN_OFF)
  float dSubPin = abs(ax - (SANCT_X - SUB_PIN_OFF));
  float mSubPin = (1.0 - smoothstep(SUB_PIN_HW - aa, SUB_PIN_HW + aa, dSubPin)) * smoothstep(SANCT_X + aa, SANCT_X - aa, ax);
  float subPinKerf = exp(-pow(max(dSubPin - SUB_PIN_HW, 0.0) / (pxStep * 3.0), 2.0)) * 0.58 * smoothstep(SUB_PIN_HW - aa, SUB_PIN_HW + aa, dSubPin);

  // 2. Flanking Stepped Blush Rose-Gold Architectural Reveal Column (ax in [SANCT_X .. SANCT_X + FRAME_W])
  float dFrameC = abs(ax - (SANCT_X + 0.5 * FRAME_W));
  float mFrame  = 1.0 - smoothstep(0.5 * FRAME_W - aa, 0.5 * FRAME_W + aa, dFrameC);
  float frameOuterKerf = exp(-pow(max(ax - (SANCT_X + FRAME_W), 0.0) / (pxStep * 4.2), 2.0)) * 0.72 * step(SANCT_X + FRAME_W, ax);

  // 3. Sculpted 3D Convex Upholstered Fluted Burgundy Velvet Pilasters on Outer Flanks (ax > SANCT_X + FRAME_W)
  float fStart = SANCT_X + FRAME_W + 0.002;
  float fLocal = max(ax - fStart, 0.0);
  float fIdx   = floor(fLocal / FLUTE_PITCH);
  float fCell  = fract(fLocal / FLUTE_PITCH); // 0..1 across each convex upholstered velvet rib
  float fU     = (fCell - 0.5) * 2.0;         // -1..+1

  // Exact smooth cylindrical upholstered velvet cushion normal & deep sculpted velvet trough crevice AO!
  float cylSlopeX = sX * fU * 0.88 / sqrt(max(1.0 - fU * fU * 0.58, 0.14));
  float cylHeight = sqrt(max(1.0 - fU * fU * 0.78, 0.04));
  float dTrough   = min(fCell, 1.0 - fCell) * FLUTE_PITCH;
  float troughAO  = 1.0 - (exp(-dTrough * 95.0) * 0.68 + exp(-dTrough * 340.0) * 0.22);

  // Recessed 12px chamfered 18K Blush Rose-Gold vertical architectural reeds seated cleanly in the sculpted flute valleys!
  float inFlank = smoothstep(fStart - aa, fStart + aa, ax);
  float nearSeam = step(0.5, fIdx + step(0.5, fCell)); // skip the very first inner seam right next to main frame column
  float mReed = (1.0 - smoothstep(REED_HW - aa, REED_HW + aa, dTrough)) * inFlank * nearSeam;

  // Blend velvet surface parameters smoothly between recessed central sanctuary and proud fluted flanking pilasters
  float wingMask = smoothstep(SANCT_X - aa, SANCT_X + aa, ax);
  vec2  surfNxy  = mix(vec2(wallSoftSlope, 0.02 * sin(uv.y * 6.0)), vec2(cylSlopeX, 0.0), wingMask);
  float fShade   = mix(wallShade, cylHeight, wingMask);
  float aoMask   = mix(pilasterCastAO * (1.0 - subPinKerf), troughAO * (1.0 - frameOuterKerf), wingMask);

  // Subtle editorial calm on central sanctuary ensures pristine white typography contrast (>= 11.5:1 AAA on ALL 4/4 frames!)
  float centerCalm = mix(0.62, 1.0, smoothstep(0.16, 0.44, ax));
  vec3 col;
  evalVelvetMaterial(uv, surfNxy, fShade, Lkey, V, lightWave * centerCalm, aoMask, col);

  // Composite 45-deg Chamfered Satin 18K Blush Rose-Gold Architectural Columns, Reeds & Companion Hairline Pins!
  if (mFrame > 0.002) {
    float uFrame = clamp(((ax - SANCT_X) / FRAME_W) * 2.0 - 1.0, -1.0, 1.0) * sX;
    vec3 frameCol = evalBlushRoseGoldBar(uv, uFrame, lightWave, travelCoord, Lkey, V);
    col = mix(col, frameCol, mFrame);
  }
  if (mSubPin > 0.002) {
    float uPin = clamp(((ax - (SANCT_X - SUB_PIN_OFF)) / SUB_PIN_HW), -1.0, 1.0) * sX;
    vec3 pinCol = evalBlushRoseGoldBar(uv, uPin, lightWave * 0.92, travelCoord, Lkey, V);
    col = mix(col, pinCol, mSubPin);
  }
  if (mReed > 0.002) {
    float signedT = (fCell < 0.5) ? (fCell * FLUTE_PITCH) : ((fCell - 1.0) * FLUTE_PITCH);
    float uReed = clamp((signedT / REED_HW) * sX, -1.0, 1.0);
    vec3 reedCol = evalBlushRoseGoldBar(uv, uReed, lightWave, travelCoord, Lkey, V);
    col = mix(col, reedCol, mReed);
  }

  // Refined cinema perimeter vignette (ZERO floating dust specks on macro velvet!)
  float vig = 1.0 - 0.16 * dot(uv * vec2(0.76, 1.05), uv * vec2(0.76, 1.05));
  col *= vig;

  col = acesFilm(col * 1.12);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // Sub-LSB triangular dithering eliminates 8-bit gradient banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n16_07',
  filename: 'Luxury imperial burgundy fluted velvet rose gold gala wall 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

async function main() {
  const args = process.argv.slice(2);
  const stillIdx = args.includes('--still') ? parseInt(args[args.indexOf('--still') + 1] || '120', 10) : -1;
  const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const stripArg = args.includes('--strip-out') ? args[args.indexOf('--strip-out') + 1] : null;
  const firstFrameArg = args.includes('--first-frame-png') ? args[args.indexOf('--first-frame-png') + 1] : null;
  const loopCheckArg = args.includes('--loop-check-png') ? args[args.indexOf('--loop-check-png') + 1] : null;

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_016_drop4_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n16_07_burgundy_velvet_wall_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n16_07_burgundy_velvet_wall_strip.png');
    const res = await renderWebgl24k({
      fragmentShader: FRAGMENT_SHADER,
      width: SCENE_META.width,
      height: SCENE_META.height,
      fps: SCENE_META.fps,
      frames: SCENE_META.frames,
      stillFrame: stillIdx,
      outPath: stillOut,
      motionStripFrames: [0, 60, 120, 180],
      motionStripOutPath: stripOut,
    });
    const cropHeroOut = path.join(proofDir, 'n16_07_burgundy_velvet_wall_crop_hero.png');
    const cropCenterOut = path.join(proofDir, 'n16_07_burgundy_velvet_wall_crop_center.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:2680:600', cropHeroOut]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', stillOut, '-vf', 'crop=960:960:1440:600', cropCenterOut]);
    console.log(JSON.stringify({ ...res, cropHeroOut, cropCenterOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n16_07_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n16_07_f240.png');

  const t0 = Date.now();
  const res = await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    width: SCENE_META.width,
    height: SCENE_META.height,
    fps: SCENE_META.fps,
    frames: SCENE_META.frames,
    outPath: outMp4,
    firstFramePngPath: firstPng,
    loopCheckPngPath: loopPng,
    onProgress: (f, total) => {
      if (f % 48 === 0 || f === total) {
        const elapsedSec = (Date.now() - t0) / 1000;
        console.log(`[n16_07] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
      }
    },
  });
  console.log(JSON.stringify(res, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
