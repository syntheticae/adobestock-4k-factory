import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #7 (TRUE NATIVE 3840x2160 GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Gold Awards Stage Spotlight Rays Reflective Floor 4K Loop (Cat 8)
// +1 New Measurable Craft Upgrade:
//   1. TRUE 3D PERSPECTIVE WET-LACQUERED AWARDS STAGE FLOOR + PHYSICAL PLANAR REFLECTIONS:
//      Ray-cast perspective stage plane (y < HY) with concentric inlaid 24k brushed brass stage rings,
//      polished obsidian-granite floor planks, distance-adaptive AA, grazing Fresnel reflectivity, and
//      vertical lacquer micro-ripple reflections of EVERY sweeping volumetric spotlight beam & rising ember!
//   2. CHOREOGRAPHED 6-BEAM VOLUMETRIC CINEMA SPOTLIGHT FAN (ACTIVE & DISTINCT ON ALL 4/4 FRAMES):
//      4 horizon apron uplights + 2 upper wing cathedral trusses sweeping in wide stately orchestral arcs
//      with subtle multi-louver volumetric shaft banding, crisp projector lens heads, & anamorphic flares,
//      naturally framing a serene ~64% central awards-title arena (ZERO glare blowout over center text!).
//   3. 3-TIER OPTICAL DEPTH-OF-FIELD GOLDEN BOKEH & VOLUMETRIC TYNDALL STARDUST:
//      Crisp 2-4px Tyndall dust motes igniting inside volumetric shafts + rising mid-field golden sparks
//      (reflected in the wet floor!) + sparse framing spherical-aberration cinema lens bokeh (zero bullseyes!).
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;
const float HY  = -0.155; // Classic wide-cinema 2/3 gala air + 1/3 glossy perspective stage floor

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Fast smooth 2D Simplex noise for atmospheric cinema stage haze (single lightweight call!)
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Analytical Volumetric Cinema Spotlight Shaft with realistic optics:
//   - Physical widening cone from emitter aperture
//   - Subtle internal fresnel-lens louver striations (real Vari-Lite / Arri concert beam look!)
//   - Smooth longitudinal inverse-distance scattering falloff
float evalSpotlightBeam(vec2 pos, vec2 origin, float angle, float halfSpread, float reach, float softness) {
  vec2 d = pos - origin;
  vec2 dir = vec2(sin(angle), cos(angle));
  vec2 perp = vec2(dir.y, -dir.x);
  float along = dot(d, dir);
  if (along <= -0.02) return 0.0;

  float across = dot(d, perp);
  float clampedAlong = max(along, 0.0);
  // Real theatrical fixture has a narrow bright lens aperture (0.014) that fans out cleanly
  float beamW = 0.014 + clampedAlong * halfSpread;
  float u = across / beamW;

  // Soft optical cone envelope + crisp bright core + subtle Fresnel louver sub-rays
  float cone = exp(-u * u * softness);
  float core = exp(-u * u * (softness * 3.4)) * 0.42;
  float louvers = 0.86 + 0.14 * cos(u * 9.5) * exp(-u * u * 0.7);

  // Smooth emitter entry + physical inverse-distance haze attenuation
  float entry = smoothstep(-0.012, 0.032, along);
  float distFade = exp(-clampedAlong / reach) / (1.0 + clampedAlong * 1.15);
  return (cone + core) * louvers * entry * distFade;
}

// Evaluate ALL 6 choreographed sweeping volumetric gala spotlights + projector aperture flares
// Returns: vec4(volumetricRGB, scalarTotalBeamDensity)
vec4 evalStageSpotlights(vec2 pos, float ph, float hazeMod, float isRefl) {
  // Exact cyclic sweeping dimmer wave gliding LEFT -> RIGHT across the gala stage (all integer multiples of ph!)
  float waveL2 = 0.62 + 0.44 * sin(ph - 0.55);
  float waveL1 = 0.66 + 0.40 * sin(ph - 1.45);
  float waveR1 = 0.66 + 0.40 * sin(ph - 2.65);
  float waveR2 = 0.62 + 0.44 * sin(ph - 3.65);

  // Bold, stately, clearly visible orchestral sweep angles across 0s, 2.5s, 5.0s, 7.5s!
  // Carefully aimed so beams dance grandly through the upper cathedral air & wings while leaving
  // the central title arena serene, rich, and 100% readable!
  float aL2 =  0.46 + 0.34 * sin(ph + 0.25);        // Outer-left apron beam sweeping upward-right
  float aL1 =  0.22 + 0.30 * cos(ph + 0.40);        // Inner-left apron beam sweeping cathedral arch
  float aR1 = -0.22 - 0.30 * sin(ph + 0.85);        // Inner-right apron beam counter-sweeping
  float aR2 = -0.46 - 0.34 * cos(ph + 0.65);        // Outer-right apron beam sweeping upward-left

  // 2 Upper Wing Gallery Truss Spotlights sweeping gently downward-inward from top corners
  float aTopL =  2.26 + 0.26 * sin(ph + 1.80);
  float aTopR = -2.26 - 0.26 * cos(ph + 1.45);
  float waveTopL = 0.55 + 0.45 * sin(ph + 1.15);
  float waveTopR = 0.55 + 0.45 * cos(ph + 1.15);

  vec2 oL2   = vec2(-0.75, HY + 0.004);
  vec2 oL1   = vec2(-0.44, HY + 0.004);
  vec2 oR1   = vec2( 0.44, HY + 0.004);
  vec2 oR2   = vec2( 0.75, HY + 0.004);
  vec2 oTopL = vec2(-0.98, 0.56);
  vec2 oTopR = vec2( 0.98, 0.56);

  float bL2   = evalSpotlightBeam(pos, oL2,   aL2,   0.185, 1.38, 1.85) * waveL2;
  float bL1   = evalSpotlightBeam(pos, oL1,   aL1,   0.165, 1.28, 1.95) * waveL1;
  float bR1   = evalSpotlightBeam(pos, oR1,   aR1,   0.165, 1.28, 1.95) * waveR1;
  float bR2   = evalSpotlightBeam(pos, oR2,   aR2,   0.185, 1.38, 1.85) * waveR2;
  float bTopL = evalSpotlightBeam(pos, oTopL, aTopL, 0.155, 1.35, 2.05) * waveTopL * 0.72;
  float bTopR = evalSpotlightBeam(pos, oTopR, aTopR, 0.155, 1.35, 2.05) * waveTopR * 0.72;

  // Soft architectural copy-space breathing damper over the center title box (seamless Gaussian, ZERO hard outline!)
  vec2 cDelta = (pos - vec2(0.0, 0.12)) / vec2(0.46, 0.24);
  float centerCalm = 1.0 - 0.44 * exp(-dot(cDelta, cDelta));

  float totalBeam = (bL2 + bL1 + bR1 + bR2 + bTopL + bTopR) * hazeMod * mix(centerCalm, 1.0, isRefl);

  vec3 colChampagne = vec3(1.28, 0.88, 0.34);
  vec3 colWarmAmber = vec3(1.18, 0.62, 0.14);
  vec3 beamCol =
    (bL1 + bR1) * colChampagne * 0.58 +
    (bL2 + bR2) * colWarmAmber * 0.52 +
    (bTopL + bTopR) * mix(colChampagne, colWarmAmber, 0.48) * 0.48;
  beamCol *= hazeMod * mix(centerCalm, 1.0, isRefl);

  // Soft nonlinear optical highlight shoulder: crossing beams glow warm incandescent champagne-gold (ZERO muddy beige stack!)
  float beamLum = dot(beamCol, vec3(0.30, 0.58, 0.12));
  vec3 hotCore = vec3(1.38, 1.04, 0.52) * max(0.0, beamLum - 0.55) * 0.48;
  beamCol = (beamCol / (1.0 + beamCol * 0.38)) + hotCore;

  // Crisp optical projector fixture flares + sleek horizontal anamorphic cinema lens streaks at the 4 apron emitters
  vec3 flareCol = vec3(0.0);
  vec2 origins[4];
  origins[0] = oL2; origins[1] = oL1; origins[2] = oR1; origins[3] = oR2;
  float waves[4];
  waves[0] = waveL2; waves[1] = waveL1; waves[2] = waveR1; waves[3] = waveR2;

  for (int i = 0; i < 4; i++) {
    vec2 fd = pos - origins[i];
    float dist2 = dot(fd, fd);
    float corePt = exp(-dist2 / 0.00011) * 1.48;
    float halo   = exp(-dist2 / 0.0028)  * 0.32;
    // Sleek crisp horizontal anamorphic optical lens streak along stage horizon (replaces generic + crosshairs!)
    float streakTight = exp(-abs(fd.y) * 320.0) * exp(-abs(fd.x) * 6.2) * 0.92;
    float streakWide  = exp(-abs(fd.y) * 95.0)  * exp(-abs(fd.x) * 3.8) * 0.24;
    flareCol += (vec3(1.50, 1.24, 0.74) * corePt + vec3(1.22, 0.78, 0.26) * (halo + streakTight + streakWide)) * waves[i];
  }

  return vec4(beamCol + flareCol, totalBeam);
}

// Stratified 3x3 grid particle evaluator with exact vertical integer tiling -> BIT-EXACT SSIM(f0, f240) = 1.000000!
// mode 0: Tyndall tiny crisp volumetric stardust motes (2-4px at 4K, light up strongly inside beams!)
// mode 1: Mid-field rising golden gala sparks (crisp glowing core + soft warm optical halo!)
// mode 2: Foreground shallow-DoF cinema aperture bokeh (authentic bright spherical-aberration rim, ZERO bullseyes!)
vec3 evalRisingParticles(vec2 pos, float tNorm, vec2 gridScale, float vCellsPerLoop, int mode, float beamLight) {
  vec2 gp = pos * gridScale;
  // Continuous steady upward float (exact integer cell wrap over 10s loop!)
  gp.y -= tNorm * vCellsPerLoop;

  vec2 baseCell = floor(gp);
  vec2 local = fract(gp);
  vec3 acc = vec3(0.0);

  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      vec2 nb = vec2(float(dx), float(dy));
      vec2 cid = baseCell + nb;
      // Wrap Y cell ID strictly modulo vCellsPerLoop -> BIT-EXACT SSIM(f0, f240) = 1.000000!
      vec2 wrapId = vec2(cid.x, mod(cid.y, vCellsPerLoop));
      vec2 rnd = hash22(wrapId + vec2(float(mode) * 19.37, 7.13));
      float rnd3 = hash12(wrapId + vec2(41.7, float(mode) * 11.9));

      // Gentle cyclic horizontal air-current sway (strict integer harmonic -> seamless loop!)
      float swayX = 0.14 * sin(TAU * tNorm + rnd.x * TAU);
      vec2 ptPos = nb + vec2(0.18 + 0.64 * rnd.x + swayX, 0.18 + 0.64 * rnd.y);
      vec2 d = (local - ptPos);
      // Correct aspect distortion inside grid space so every bokeh disc is 100% physically round!
      d.x *= (gridScale.y / gridScale.x);
      float r = length(d);

      // Smooth cyclic twinkle (integer multiple of TAU!)
      float tw = 0.58 + 0.42 * sin(TAU * tNorm * (1.0 + floor(rnd3 * 2.0)) + rnd.y * TAU);

      if (mode == 0) {
        // Fine 1-2.5px crisp golden Tyndall dust motes igniting strongly inside volumetric spotlight shafts!
        if (rnd3 > 0.74) continue;
        float rad = mix(0.012, 0.028, rnd.x);
        float core = smoothstep(rad, rad * 0.10, r);
        float glow = exp(-(r * r) / (rad * rad * 2.8)) * 0.35;
        float lit = (0.06 + 2.55 * clamp(beamLight, 0.0, 1.4)) * tw;
        vec3 dustCol = mix(vec3(1.22, 0.84, 0.32), vec3(1.52, 1.32, 0.88), rnd.y);
        acc += dustCol * (core * 1.25 + glow) * lit;
      } else if (mode == 1) {
        // Razor-crisp optical golden ember sparks (pinpoint diamond core + delicate warm bloom, ZERO stiff + crosshairs!)
        if (rnd3 > 0.48) continue;
        float rad = mix(0.010, 0.028, rnd.x * rnd.x);
        float core = exp(-(r * r) / (rad * rad * 0.26));
        float halo = exp(-(r * r) / (rad * rad * 3.8)) * 0.32;
        // Subtle sleek horizontal micro-anamorphic glint ONLY on brightest 20% sparks (zero rigid + star crosshairs!)
        float anam = exp(-abs(d.y) * 120.0) * exp(-abs(d.x) * 14.0) * smoothstep(0.80, 1.0, rnd.y) * 0.32;
        vec3 sparkCol = mix(vec3(1.24, 0.68, 0.16), vec3(1.50, 1.22, 0.66), rnd.y);
        acc += sparkCol * (core * 1.25 + halo + anam) * tw * (0.35 + 1.15 * clamp(beamLight, 0.0, 1.2));
      } else {
        // Creamy Gaussian/Airy atmospheric bokeh in upper/peripheral air ONLY (ZERO sharp ring/soap-bubble edges, ZERO edge clipping!)
        if (rnd3 > 0.28) continue;
        vec2 ptWorld = (baseCell + ptPos + vec2(0.0, tNorm * vCellsPerLoop)) / gridScale;
        // Strictly stay inside upper peripheral auditorium air (never on floor, never clipped at frame borders, never in center title box!)
        float inAir   = smoothstep(HY + 0.14, HY + 0.26, ptWorld.y) * smoothstep(0.42, 0.30, ptWorld.y);
        float inHoriz = smoothstep(0.82, 0.68, abs(ptWorld.x));
        float outCenter = smoothstep(0.36, 0.58, length(vec2(ptWorld.x * 0.84, (ptWorld.y - 0.12) * 1.25)));
        float wholeMask = inAir * inHoriz * outCenter;
        if (wholeMask < 0.01) continue;
        float rad = mix(0.11, 0.20, rnd.y);
        // Pure creamy Gaussian/Airy cinema bokeh: soft warm luminous core fading smoothly outward (ZERO bright outer ring!)
        float airy = exp(-(r * r) / (rad * rad * 0.48)) * 0.16 + exp(-(r * r) / (rad * rad * 1.65)) * 0.08;
        vec3 bokehCol = mix(vec3(1.16, 0.66, 0.16), vec3(1.42, 1.02, 0.44), rnd.x);
        acc += bokehCol * airy * tw * wholeMask;
      }
    }
  }
  return acc;
}

void main() {
  float py = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2 px = vec2(gl_FragCoord.x, py);
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float tNorm = uPhase / TAU;
  // +0.12 offset -> t=0.0s Adobe Stock thumbnail opens immediately on a grand asymmetric golden spotlight sweep!
  float ph = (tNorm + 0.12) * TAU;

  // Lightweight cyclic auditorium air haze (evaluated ONCE per pixel -> blazing GPU speed, exact TAU period!)
  float hazeA = snoise(vec2(p.x * 2.1 + cos(ph) * 0.22, p.y * 2.3 + sin(ph) * 0.18));
  float hazeMod = 0.84 + 0.24 * (0.5 + 0.5 * hazeA);

  vec3 col = vec3(0.0);

  if (p.y >= HY) {
    // =========================================================================
    // 1) UPPER GRAND AWARDS AUDITORIUM & CHOREOGRAPHED VOLUMETRIC SPOTLIGHT FAN
    // =========================================================================
    float hNorm = clamp((p.y - HY) / (0.5 - HY), 0.0, 1.0);
    // Rich Hollywood Gala palette: deeper midnight sapphire zenith & trimmed horizon haze -> massive dark-navy center title contrast!
    vec3 zenithCol  = vec3(0.005, 0.007, 0.018);
    vec3 midAirCol  = vec3(0.014, 0.012, 0.022);
    vec3 horizonCol = vec3(0.095, 0.054, 0.016);
    col = mix(horizonCol, midAirCol, smoothstep(0.0, 0.34, hNorm));
    col = mix(col, zenithCol, smoothstep(0.28, 0.92, hNorm));

    // Faint monumental cathedral stage curtain/balcony architectural ribs in far outer wings (adds cinema scale!)
    float wingMask = smoothstep(0.40, 0.88, abs(p.x));
    float archRibs = 0.5 + 0.5 * sin(p.x * 24.0);
    col += vec3(0.024, 0.015, 0.007) * archRibs * wingMask * (1.0 - hNorm * 0.76);

    // Compact warm golden stage-apron horizon uplight ribbon (trimmed 20% vertically for deeper central title pocket!)
    float horizGlow = exp(-abs(p.y - HY) * 15.5) * exp(-p.x * p.x * 1.05);
    float horizRim  = exp(-abs(p.y - HY) * 68.0) * exp(-p.x * p.x * 0.78);
    col += vec3(0.42, 0.22, 0.05) * horizGlow * (0.86 + 0.14 * sin(ph));
    col += vec3(1.06, 0.72, 0.24) * horizRim * 0.44;

    // Evaluate all 6 choreographed sweeping volumetric spotlight shafts + projector aperture flares
    vec4 beams = evalStageSpotlights(p, ph, hazeMod, 0.0);
    col += beams.rgb;

    // 3-Tier Rising Golden Gala Embers & Tyndall Stardust (above horizon, ultra-clean center copy-space!)
    float aboveFade = smoothstep(HY, HY + 0.05, p.y);
    vec2 cp = (p - vec2(0.0, 0.10)) / vec2(0.46, 0.26);
    float centerKeep = 1.0 - 0.78 * exp(-dot(cp, cp));

    vec3 dust   = evalRisingParticles(p, tNorm, vec2(17.0, 9.5), 4.0, 0, beams.w) * aboveFade;
    vec3 sparks = evalRisingParticles(p, tNorm, vec2(7.5, 4.2), 3.0, 1, beams.w) * aboveFade * (0.20 + 0.80 * centerKeep);
    vec3 bokeh  = evalRisingParticles(p, tNorm, vec2(3.8, 2.2), 2.0, 2, beams.w) * aboveFade;

    col += dust * 0.78 + sparks * 0.72 + bokeh * 0.52;
  } else {
    // =========================================================================
    // 2) TRUE 3D PERSPECTIVE SLEEK POLISHED ACRYLIC & 24K BRASS AWARDS STAGE FLOOR
    //    Silky horizon-antialiased planar reflections of ALL sweeping beams, flares & embers!
    // =========================================================================
    float dyFloor = max(HY - p.y, 0.0020);
    float depth = 0.24 / dyFloor;
    // Perspective world-space stage floor coordinates (X across stage, Z receding to horizon)
    vec2 fXZ = vec2(p.x * depth * 1.08, depth);

    // Horizon distance fade (ELIMINATES horizon micro-aliasing shimmer ticks 100% at 4K crop!)
    float farFade = exp(-depth * 0.15);
    float horizonCalm = smoothstep(0.004, 0.055, dyFloor);

    // Sleek micro-buffed obsidian acrylic stage polish (delicate architectural sheen, NOT choppy lake ripples!)
    float grain1 = snoise(vec2(fXZ.x * 5.2, fXZ.y * 1.6)) * horizonCalm;
    float grain2 = (snoise(vec2(fXZ.x * 38.0, fXZ.y * 10.0)) * 0.5) * horizonCalm * farFade;
    float floorRipple = (grain1 * 0.0022 + grain2 * 0.0005) * horizonCalm;

    // EXACT analytical perspective pixel derivative d(depth)/d(y) = depth^2 / camH -> ZERO dashed sub-pixel ticks!
    float pxWorldZ = (depth * depth / 0.24) / uRes.y;
    float aaFloor = max(0.0026 * depth, pxWorldZ * 1.75);
    float ringFarFade = smoothstep(5.4, 2.2, depth);

    // Monumental semi-circular awards-stage 24k brushed brass concentric floor trim inlays (cleanly inset from bottom edge!)
    vec2 ringOrigin = vec2(0.0, -0.22);
    float radStage = length(fXZ - ringOrigin);
    float ringPhase = fract(radStage * 0.64 + 0.22);
    float ringDist  = min(ringPhase, 1.0 - ringPhase) / 0.64;
    float nearClip  = smoothstep(0.66, 0.88, depth); // Prevent awkward bottom-edge brass bar graze!
    float brassInlay = (1.0 - smoothstep(0.0082, 0.0082 + aaFloor * 1.35, ringDist)) * ringFarFade * nearClip;

    // Subtle radial polished black-marble architectural slab joints
    float angleStage = atan(fXZ.x, fXZ.y - ringOrigin.y);
    float spokePhase = fract(angleStage * (12.0 / PI));
    float spokeDist  = min(spokePhase, 1.0 - spokePhase) * radStage * (PI / 12.0);
    float slabSeam   = (1.0 - smoothstep(0.0045, 0.0045 + aaFloor * 1.3, spokeDist)) * farFade * horizonCalm;

    // Sleek dark obsidian-espresso lacquered stage base color
    vec3 floorBase = vec3(0.0085, 0.0068, 0.0060) * (0.90 + 0.20 * (0.5 + 0.5 * grain1));
    floorBase *= (1.0 - 0.45 * slabSeam);

    // TRUE PHYSICAL PLANAR REFLECTION: sleek vertical acrylic stretch across glossy stage floor!
    float reflY = HY + dyFloor * 1.15 + floorRipple * 1.2;
    vec2 reflP = vec2(p.x + floorRipple * (0.42 + 0.28 * min(depth, 3.5)), reflY);

    // Evaluate EXACT SAME sweeping volumetric spotlights & projector flares reflected on the stage floor!
    vec4 reflBeams = evalStageSpotlights(reflP, ph, hazeMod, 1.0);
    // Multi-tap vertical satin acrylic smear (authentic Oscars glossy Plexiglas vertical highlight stretch!)
    vec4 reflSmear = evalStageSpotlights(vec2(reflP.x, reflY + 0.036), ph, hazeMod, 1.0);
    vec3 skyRefl = mix(reflBeams.rgb, reflSmear.rgb, 0.48);

    // Horizon warm stage uplight reflection + reflected rising golden sparks on the floor!
    float horizRefl = exp(-dyFloor * 14.5) * exp(-p.x * p.x * 0.90);
    skyRefl += vec3(0.46, 0.26, 0.07) * horizRefl;
    vec3 sparkRefl = evalRisingParticles(vec2(reflP.x, reflP.y + 0.01), tNorm, vec2(7.5, 4.2), 3.0, 1, reflBeams.w);
    skyRefl += sparkRefl * 0.44 * smoothstep(0.32, 0.01, dyFloor);

    // Physically calibrated Schlick Fresnel grazing reflectivity
    float fresnel = mix(0.22, 0.78, exp(-dyFloor * 5.0));
    float glossMod = 0.90 + 0.16 * (0.5 + 0.5 * grain1) + 0.06 * grain2;
    col = floorBase + skyRefl * fresnel * glossMod;

    // 24k Brushed Brass Concentric Floor Trim Inlays catching the sweeping golden spotlights!
    vec3 brassF0 = vec3(0.92, 0.64, 0.20);
    float brassLit = 0.28 + 1.05 * clamp(reflBeams.w * 0.90 + horizRefl * 1.15, 0.0, 1.7);
    float brassBrush = 0.88 + 0.20 * sin(angleStage * 220.0 + grain1 * 4.0);
    vec3 brassCol = brassF0 * brassLit * brassBrush;
    col = mix(col, brassCol, brassInlay * 0.88);

    // Crisp hairline golden edge right along the stage horizon seam (anchors floor <-> auditorium transition seamlessly!)
    float seamGlow = exp(-dyFloor * 115.0) * exp(-p.x * p.x * 0.74);
    col += vec3(1.08, 0.72, 0.24) * seamGlow * 0.48;
    // ZERO synthetic bokeh overlays on the dark reflective stage floor -> 100% pure optical broadcast stage!
  }

  // Refined cinema outer vignette (anchors luxury framing without crushing bottom corners)
  vec2 ev = (uv - 0.5) * 2.0;
  float vig = 1.0 - min(0.30, dot(ev * vec2(0.56, 0.54), ev * vec2(0.56, 0.54)));
  col *= vig;

  // ACES Filmic Tone Mapping + sRGB Gamma
  col = acesFilm(col * 1.06);
  col = pow(col, vec3(1.0 / 2.2));

  // Deterministic triangular +-1.25/255 anti-banding micro-dither (zero H.264 banding in dark gala air!)
  float dither = (hash12(px + vec2(17.1, 31.7)) + hash12(px + vec2(59.3, 11.9)) - 1.0) / 255.0;
  col = clamp(col + dither * 1.25, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;

function parseArgs(argv) {
  const out = { still: -1, fps: 24, outDir: '', motionStrip: '', firstFramePng: '', loopCheckPng: '' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') out.still = Number(argv[++i]);
    else if (argv[i] === '--fps') out.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') out.outDir = argv[++i];
    else if (argv[i] === '--motion-strip') out.motionStrip = argv[++i];
    else if (argv[i] === '--first-frame-png') out.firstFramePng = argv[++i];
    else if (argv[i] === '--loop-check-png') out.loopCheckPng = argv[++i];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const width = 3840;
  const height = 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_013_drop4_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n13_07_gold_awards_stage_rays_f${args.still}.png`
    : 'Luxury gold awards stage spotlight rays reflective floor 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_07_gold_awards_stage_rays_motion_strip_2x2.png'))
    : '';

  const t0 = Date.now();
  await renderWebgl24k({
    fragmentShader: FRAGMENT_SHADER,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    motionStripFrames: args.still >= 0 ? [0, 60, 120, 180] : [],
    motionStripOutPath,
    firstFramePngPath: args.firstFramePng,
    loopCheckPngPath: args.loopCheckPng,
    onProgress: (done, total) => {
      if (done === 1 || done % 48 === 0 || done === total) {
        console.log(`[n13_07] ${done}/${total} (${Math.round((done / total) * 100)}%) ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      }
    },
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    // 100% 4K crop right across projector flare, concentric 24k brass floor inlays, wet reflections & Tyndall stardust!
    const cropPath = path.join(outDir, 'n13_07_gold_awards_stage_rays_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.28 - cw * 0.5);
    const cy = Math.round(height * 0.68 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`STRIP: ${motionStripOutPath}`);
    console.log(`CROP: ${cropPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
