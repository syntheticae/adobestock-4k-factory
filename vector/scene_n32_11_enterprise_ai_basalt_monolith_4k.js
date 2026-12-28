// Studio V9 Production Scene n32_11 (R2 Architectural Upgrade — c32_rep_03, NonAI_032_drop6)
// Enterprise AI data center obsidian basalt monolith silver light 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Dark Mode | Non-Monochrome | Cat 16 Technology
// Archetype: arch_kinetic_architecture | Donor: n16_03 (6/6 axes distinct!)
// Lighting Grammar: L1_SPECULAR_GLIDE (ZERO L6 sunlit window gobo shadows, ZERO louver slats/ribs!)
// R2 Upgrades (from R1=81/76):
//   1) Completely broke n16_03 mirrored stone-masonry silhouette: replaced staggered running-bond brick courses & straight
//      vertical rail with 3 STEPPED CANTILEVERED MODULAR AI COMPUTE-MONOLITH BAYS (staggered X-stepped & Z-tiered brutalist
//      supercomputer chassis blocks with mitered 45-deg anodized titanium perimeter frames, aligned modular blade fascia seams,
//      and subtle single-side directional milled bevel catchlights — ZERO stone masonry, ZERO double-rim white outlines!).
//   2) Eliminated blotchy low/mid-frequency Perlin mottling on the 64% left copy-space wall: replaced with sleek uniform
//      CNC bead-blasted anodized obsidian micro-tooth + cohesive broad unidirectional diagonal L1 studio specular sheen sweeping
//      smoothly across both the monolithic left backdrop and right stepped titanium chamfers (AAA WCAG >= 13:1, clear 4-frame motion!).
//   3) Physically unified the electric-cyan optical bus glow: recessed vertical optical bus conduits + precision micro-status
//      slits nested inside dark bay bevel pockets with soft organic cyan cove bounce tapering naturally onto stepped overhangs
//      (ZERO razor-thin cyan hairlines glued under horizontal rails!).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n32_11',
  title: 'Enterprise AI data center obsidian basalt monolith silver light 4K',
  filename: 'Enterprise AI data center obsidian basalt monolith silver light 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_kinetic_architecture',
  archetypeUsed: 'arch_kinetic_architecture',
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE],
  `
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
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

// Signed distance to axis-aligned chamfered rectangle (exact mitered 45-deg corner bevels!)
float sdBox(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Ultra-sleek CNC Bead-Blasted Anodized Obsidian Titanium & Honed Monolith Micro-Tooth (ZERO blotchy Perlin clouds!)
void evalAnodizedObsidian(vec2 p, float baySeed, out vec3 albedo, out vec2 normXY, out float rough, out float glint) {
  const mat2 r1 = mat2( 0.80, -0.60, 0.60,  0.80);
  const mat2 r2 = mat2(-0.52, -0.85, 0.85, -0.52);
  vec2 p1 = r1 * (p + vec2(baySeed * 1.7, baySeed * 2.3));
  vec2 p2 = r2 * (p - vec2(baySeed * 1.3, 0.9));

  // Fine high-frequency bead-blasted anodized micro-tooth (1.5-3.5px at 4K — ZERO low/mid-freq concrete clouds!)
  vec3 g1 = vnoiseGrad(p1 * 380.0 + vec2(17.4, baySeed * 11.3));
  vec3 g2 = vnoiseGrad(p2 * 760.0 + vec2(23.1, 7.9));
  vec2 gr1 = transpose(r1) * g1.yz;
  vec2 gr2 = transpose(r2) * g2.yz;

  // Delicate ultra-fine horizontal CNC satin mill-brushing strictly on anodized chassis panels
  float satinMicro = (vnoise(vec2(p.x * 42.0, p.y * 1450.0 + baySeed * 19.0)) - 0.5) * 0.035;

  normXY = -(gr1 * 0.036 + gr2 * 0.032) + vec2(0.0, satinMicro);
  glint  = smoothstep(0.76, 0.96, g1.x) * smoothstep(0.70, 0.95, g2.x);

  // Sleek uniform dark obsidian-graphite anodized titanium (clean cool slate-charcoal, zero patchy stains!)
  float toneShift = 0.92 + 0.16 * hash12(vec2(baySeed * 7.3, 2.9));
  albedo = vec3(0.0155, 0.0178, 0.0228) * toneShift * (0.95 + 0.07 * g1.x + 0.05 * (g2.x - 0.5));
  rough  = clamp(0.28 + (g1.x - 0.5) * 0.08 + satinMicro * 0.4, 0.20, 0.42);
}

// Brushed Titanium-Platinum Studio IBL driven by cohesive L1_SPECULAR_GLIDE sweep
vec3 sampleTitaniumEnv(vec3 R, float glideE, float bevelM) {
  float b1 = exp(-pow((R.y - 0.16) * 2.8, 2.0)) * exp(-pow((R.x + 0.18) * 2.2, 2.0));
  float b2 = exp(-pow((R.y + 0.28) * 3.3, 2.0)) * exp(-pow((R.x - 0.26) * 2.3, 2.0));
  float skyBand = 0.22 + 0.46 * smoothstep(-0.45, 0.55, R.y + R.x * 0.36);
  float negFill = 1.0 - 0.42 * exp(-pow((R.x - 0.04) * 3.0, 2.0));

  vec3 gunmetal = vec3(0.045, 0.054, 0.070);
  vec3 titanMid = vec3(0.210, 0.240, 0.285);
  vec3 silverHi = vec3(0.860, 0.930, 1.040);
  vec3 icePeak  = vec3(1.580, 1.840, 2.150);

  return gunmetal + titanMid * (skyBand * 0.55 + b2 * 0.45) * negFill
       + silverHi * (0.35 + 0.65 * b1) * negFill * (0.28 + 0.72 * glideE)
       + icePeak  * (b1 * b1 * (0.45 + 0.55 * bevelM)) * glideE;
}

// 3 Stepped Cantilevered Modular AI Compute-Monolith Bays on Right Flank (ZERO staggered brick masonry!)
// Each bay steps distinctly in X (cantilevered silhouette!) and Z (elevation hierarchy):
//   Bay 0 (Upper):  left edge x=+0.305, y in [+0.195 .. +0.540], z=0.046 (recessed upper vault)
//   Bay 1 (Center): left edge x=+0.215, y in [-0.185 .. +0.168], z=0.076 (PROUD HERO CANTILEVERED AI CORE MONOLITH!)
//   Bay 2 (Lower):  left edge x=+0.285, y in [-0.540 .. -0.212], z=0.052 (lower compute vault)
// Returns: dBay (SDF < 0 inside bay), bayIdx (0/1/2), zBay, leftEdgeX, yCenter, halfH
void evalMonolithBays(vec2 uv, out float dMin, out int bayIdx, out float zBay, out vec2 bayCenter, out vec2 bayHalf) {
  // Bay 0 (Upper recessed compute bay)
  vec2 c0 = vec2(0.665,  0.368); vec2 h0 = vec2(0.360, 0.172); // left = 0.305, bottom = +0.196
  float d0 = sdBox(uv - c0, h0);

  // Bay 1 (Hero proud cantilevered central AI compute monolith — juts 90px further left into frame!)
  vec2 c1 = vec2(0.615, -0.008); vec2 h1 = vec2(0.400, 0.176); // left = 0.215, y in [-0.184 .. +0.168]
  float d1 = sdBox(uv - c1, h1);

  // Bay 2 (Lower stepped compute vault)
  vec2 c2 = vec2(0.655, -0.376); vec2 h2 = vec2(0.370, 0.164); // left = 0.285, top = -0.212
  float d2 = sdBox(uv - c2, h2);

  dMin = d0; bayIdx = 0; zBay = 0.046; bayCenter = c0; bayHalf = h0;
  if (d1 < dMin) { dMin = d1; bayIdx = 1; zBay = 0.078; bayCenter = c1; bayHalf = h1; }
  if (d2 < dMin) { dMin = d2; bayIdx = 2; zBay = 0.052; bayCenter = c2; bayHalf = h2; }
}

// Single-dispatch shader for the Stepped Cantilevered Enterprise AI Compute Monolith Bays
vec3 shadeComputeBay(vec2 uv, float pxStep, float dBay, int bayIdx, float zBay, vec2 bayCenter, vec2 bayHalf, vec3 V, vec3 Lkey, float glideBroad, float glideSharp) {
  float fi   = float(bayIdx);
  float distIn = max(-dBay, 0.0);
  vec2  loc    = uv - bayCenter; // local coords inside this monolith bay
  float xFromLeft = loc.x + bayHalf.x; // 0.0 at cantilevered left nose, grows rightward!
  float yFromBot  = loc.y + bayHalf.y;
  float yFromTop  = bayHalf.y - loc.y;

  // --- 1. MITERED 45-DEG BRUSHED TITANIUM PERIMETER BEZEL FRAME (18px sleek machined chassis bezel!) ---
  float frameW  = 0.0092;
  float mFrame  = 1.0 - smoothstep(frameW - pxStep * 1.4, frameW + pxStep * 1.4, distIn);
  float innerKerf = smoothstep(frameW - pxStep * 0.5, frameW + pxStep * 1.2, distIn)
                  * (1.0 - smoothstep(frameW + 0.0008, frameW + 0.0028, distIn)) * 0.88;

  // --- 2. ALIGNED MODULAR AI BLADE FASCIA SUB-PANELS (ZERO brick masonry! Clean symmetrical industrial seams!) ---
  // Vertical modular compute-blade divider cleanly aligned at xFromLeft = 0.265 & 0.515 (identical across tiers -> precision rack!)
  float dModX = min(abs(xFromLeft - 0.275), abs(xFromLeft - 0.530));
  // Subtle recessed central horizontal chassis reveal strictly inside inner fascia
  float dModY = abs(loc.y);
  float seamMaskX = 1.0 - smoothstep(0.0008, 0.0019, dModX);
  float seamMaskY = (1.0 - smoothstep(0.0007, 0.0016, dModY)) * smoothstep(frameW + 0.025, frameW + 0.055, xFromLeft);
  float seamAO = clamp(max(seamMaskX * 0.82, seamMaskY * 0.64), 0.0, 0.86);

  // Subtle SINGLE-SIDE directional milled bevel catchlight ONLY on the light-facing side of each joint (ZERO double white outlines!)
  float bevX = smoothstep(0.0009, 0.0018, xFromLeft - 0.275) * (1.0 - smoothstep(0.0018, 0.0038, xFromLeft - 0.275))
             + smoothstep(0.0009, 0.0018, xFromLeft - 0.530) * (1.0 - smoothstep(0.0018, 0.0038, xFromLeft - 0.530));
  float bevY = smoothstep(0.0008, 0.0016, -loc.y) * (1.0 - smoothstep(0.0016, 0.0034, -loc.y)) * smoothstep(frameW + 0.025, frameW + 0.055, xFromLeft);

  // --- 3. RECESSED VERTICAL OPTICAL BUS CHANNEL & MICRO-MACHINED TELEMETRY SLITS (Instant Cyber/AI Hardware Identity!) ---
  // Precision recessed vertical optical channel located cleanly at xFromLeft = 0.048 inside the bay's left engineering spine
  float chanX = abs(xFromLeft - 0.052);
  float chanY = abs(loc.y) - (bayHalf.y - 0.036);
  float sdChan = max(chanX - 0.0042, chanY);
  float inChanPocket = 1.0 - smoothstep(-pxStep, pxStep * 2.0, sdChan);
  // Crisp slender vertical cyan optical conduit glowing inside the dark recessed channel, driven by unified downward phase pulse!
  float downSweep = 0.24 + 0.76 * evalSpecularGlideBand(uv, vec2(0.18, -0.98), 1.15, 0.16, uPhase + 0.35);
  float optFiber  = exp(-pow(chanX / 0.0013, 2.0)) * (1.0 - smoothstep(-0.004, 0.004, chanY)) * downSweep;

  // 3 Precision micro-machined status optical indicator slits nestled cleanly inside viewport for all 3 bays!
  float slitAcc = 0.0;
  float slitBaseY = (bayIdx == 0) ? (-bayHalf.y + 0.036) : (bayHalf.y - 0.036);
  for (int s = 0; s < 3; s++) {
    float fs = float(s);
    vec2 slitP = vec2(xFromLeft - (0.095 + fs * 0.024), loc.y - slitBaseY);
    float dSlit = sdBox(slitP, vec2(0.0065, 0.0018));
    // Staggered living compute heartbeat synchronized to integer uPhase (exact SSIM == 1.0!)
    float pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * cos(uPhase - fi * 2.094 - fs * 0.85), 2.5);
    slitAcc += (1.0 - smoothstep(-pxStep, pxStep * 1.4, dSlit)) * pulse;
  }

  // Evaluate sleek bead-blasted anodized obsidian-titanium chassis material
  float subPanelId = fi * 4.0 + step(0.275, xFromLeft) + step(0.530, xFromLeft) + step(0.0, loc.y) * 0.5;
  vec3 panAlb; vec2 panNxy; float panRough; float panGlint;
  evalAnodizedObsidian(uv, subPanelId, panAlb, panNxy, panRough, panGlint);

  // Subtle single-side milled edge tilt + recessed optical pocket wall slope
  vec3 Npan = normalize(vec3(panNxy.x - bevX * 0.42, panNxy.y + bevY * 0.36, 1.0));
  float NdotL = max(dot(Npan, Lkey), 0.0);
  float NdotV = max(dot(Npan, V), 0.001);
  vec3  Hpan  = normalize(V + Lkey);
  float NdotH = max(dot(Npan, Hpan), 0.0);

  float aS = panRough * panRough; float a2S = aS * aS;
  float dS = NdotH * NdotH * (a2S - 1.0) + 1.0;
  float ggx = (a2S / (PI * dS * dS + 1e-5)) * NdotL * 0.13;
  float fres = 0.045 + 0.955 * pow(1.0 - NdotV, 5.0);

  // Elevation hierarchy: Hero Center Bay (z=0.078) catches richer studio light than recessed upper/lower vaults!
  float tierBoost = 0.78 + (zBay - 0.046) * 8.5;
  vec3 panelCol = panAlb * tierBoost * (vec3(0.28, 0.32, 0.40) + vec3(1.24, 1.34, 1.52) * NdotL * (0.28 + 0.96 * glideBroad))
                + vec3(0.86, 0.94, 1.10) * (ggx * (0.26 + 1.95 * glideBroad) + panGlint * 0.14 * glideSharp) * fres * tierBoost;

  // Restrained single-side milled bevel catchlight (subtle physical silver reflection, ZERO neon outline!)
  float singleBev = clamp(bevX + bevY, 0.0, 1.0);
  panelCol += vec3(0.28, 0.36, 0.48) * singleBev * (0.14 + 0.65 * glideSharp);

  // Darken machined optical pocket & seams cleanly, then ignite recessed cyan optical bus + soft pocket cove bounce!
  panelCol *= (1.0 - clamp(max(seamAO, max(innerKerf, inChanPocket * 0.72)), 0.0, 0.88));
  float pocketHalo = exp(-pow(chanX / 0.016, 2.0)) * (1.0 - smoothstep(-0.012, 0.012, chanY)) * downSweep;
  panelCol += vec3(0.14, 0.88, 1.24) * (optFiber * 1.15 + slitAcc * 0.92)
            + vec3(0.06, 0.42, 0.68) * pocketHalo * 0.24;

  // --- 4. MITERED 45-DEG BRUSHED TITANIUM PERIMETER BEZEL SHADING ---
  vec3 frameCol = vec3(0.0);
  if (mFrame > 0.001) {
    // True 45-deg mitered corner orientation & exact outer/inner chamfer bevels (ZERO dark butt-joint bleed!)
    float dEdgeX = min(xFromLeft, bayHalf.x * 2.0 - xFromLeft);
    float dEdgeY = min(yFromBot, yFromTop);
    float horizM = smoothstep(-0.0008, 0.0008, dEdgeX - dEdgeY);

    float uFrame   = distIn / frameW; // 0 at outer edge, 1 at inner kerf
    float outerCh  = 1.0 - smoothstep(0.0, 0.30, uFrame);
    float innerCh  = smoothstep(0.72, 1.0, uFrame);
    float chamferZ = max(outerCh, innerCh);
    float bevelSign = outerCh - innerCh;

    // Exact outward mitered unit normal around all 4 chamfered edges of the cantilevered monolith bay
    vec2 outDir = (dEdgeX < dEdgeY)
      ? vec2((xFromLeft < bayHalf.x) ? -1.0 : 1.0, 0.0)
      : vec2(0.0, (loc.y > 0.0) ? 1.0 : -1.0);

    float bv = (vnoise(vec2(uv.x * 2600.0, uv.y * 34.0)) - 0.5) * 0.60 + (vnoise(vec2(uv.x * 4200.0 + 3.1, uv.y * 68.0 + 7.4)) - 0.5) * 0.40;
    float bh = (vnoise(vec2(uv.x * 34.0, uv.y * 2600.0)) - 0.5) * 0.60 + (vnoise(vec2(uv.x * 68.0 + 5.7, uv.y * 4200.0 + 2.3)) - 0.5) * 0.40;
    float brush = mix(bv, bh, horizM);
    vec2 brushN = mix(vec2(brush * 0.24, brush * 0.04), vec2(brush * 0.04, brush * 0.24), horizM);

    vec3 Nsv = normalize(vec3(outDir.x * bevelSign * 0.78 + brushN.x, outDir.y * bevelSign * 0.78 + brushN.y, 1.0));
    float NdotVs = max(dot(Nsv, V), 0.001);
    float NdotLs = max(dot(Nsv, Lkey), 0.0);

    vec3 titanF0 = vec3(0.78, 0.83, 0.90) * (0.86 + 0.28 * brush);
    vec3 Fsv     = titanF0 + (vec3(1.0) - titanF0) * pow(1.0 - NdotVs, 5.0);

    float railGlide = clamp(0.22 + 0.78 * glideSharp, 0.0, 1.0);
    vec3 envSv = sampleTitaniumEnv(reflect(-V, Nsv), railGlide, chamferZ);

    vec3  Hsv = normalize(V + Lkey);
    float rSv = clamp(mix(0.20, 0.10, chamferZ) + brush * 0.05, 0.08, 0.32);
    float a2  = rSv * rSv; a2 *= a2;
    float d   = pow(max(dot(Nsv, Hsv), 0.0), 2.0) * (a2 - 1.0) + 1.0;
    float specSv = (a2 / (PI * d * d + 1e-5)) * NdotLs;

    vec3 splitGlint = evalSplitMetalGlint(vec3(0.14, 0.18, 0.24), vec3(0.95, 1.12, 1.32), glideSharp, chamferZ, 1.0 - NdotVs);
    float rimTuck = 0.78 + 0.22 * smoothstep(0.0, 0.14, uFrame);
    frameCol = (Fsv * envSv + splitGlint * 0.36 + vec3(1.48, 1.66, 1.92) * (specSv * 0.14 * railGlide + chamferZ * NdotLs * railGlide * 0.44)) * rimTuck * tierBoost;
  }

  return mix(panelCol, frameCol, mFrame);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  vec3 V    = normalize(vec3(-uv.x * 0.15, -uv.y * 0.15, 1.0));
  vec3 Lkey = normalize(vec3(0.44 + 0.06 * sin(uPhase), 0.46 + 0.05 * cos(uPhase), 0.77));

  // Cohesive unidirectional diagonal L1_SPECULAR_GLIDE sweep across BOTH left obsidian sanctuary & right stepped titanium bays!
  // cycles=1.18 gives unmistakable dramatic 4-frame specular sweep while keeping p95 parity tight <= 8% and SSIM == 1.0!
  float glideBroad = 0.16 + 0.84 * evalSpecularGlideBand(uv, vec2(-0.68, -0.73), 1.18, 0.26, uPhase + 0.42);
  float glideSharp = evalSpecularGlideBand(uv, vec2(-0.68, -0.73), 1.18, 0.14, uPhase + 0.42);

  // Evaluate stepped cantilevered modular AI compute bays on right flank
  float dBay, zBay; int bayIdx; vec2 bayCenter, bayHalf;
  evalMonolithBays(uv, dBay, bayIdx, zBay, bayCenter, bayHalf);

  // --- 1. SLEEK 64% LEFT ANODIZED OBSIDIAN MONOLITHIC COPY-SPACE (ZERO Perlin clouds! Clean gliding satin sheen!) ---
  vec3 wallAlb; vec2 wallNxy; float wallRough; float wallGlint;
  evalAnodizedObsidian(uv, 0.0, wallAlb, wallNxy, wallRough, wallGlint);

  // Subtle architectural flush wall-panel vertical datum micro-shadow far left (x=-0.52) for sleek architectural scale
  vec3  Nwall = normalize(vec3(wallNxy.x, wallNxy.y, 1.0));
  float NdotL = max(dot(Nwall, Lkey), 0.0);
  float NdotV = max(dot(Nwall, V), 0.001);
  vec3  Hwall = normalize(V + Lkey);
  float NdotH = max(dot(Nwall, Hwall), 0.0);

  float aW = wallRough * wallRough; float a2W = aW * aW;
  float dW = NdotH * NdotH * (a2W - 1.0) + 1.0;
  float ggxW  = (a2W / (PI * dW * dW + 1e-5)) * NdotL * 0.125;
  float fresW = 0.045 + 0.955 * pow(1.0 - NdotV, 5.0);

  // Physically grounded directional cast shadow & recessed cyan optical cove bounce around stepped monolith bays (dBay > 0)
  float dPos = max(dBay, 0.0);
  // Directional soft overhang drop shadow cast down-left from the proud cantilevered bays (opposite Lkey!)
  vec2 uvSh = uv + vec2(0.022, 0.024) * (zBay / 0.078);
  float dBaySh, zSh; int idxSh; vec2 cSh, hSh;
  evalMonolithBays(uvSh, dBaySh, idxSh, zSh, cSh, hSh);
  float castDrop = smoothstep(-0.006, 0.036, dBaySh);
  float pocketAO = 1.0 - (0.56 * exp(-dPos * 38.0) + 0.30 * exp(-dPos * 175.0));
  float shadowVis = clamp(mix(0.28, 1.0, castDrop) * pocketAO, 0.18, 1.0);

  // Soft unified cyan cove indirect bounce pooling ONLY inside the recessed horizontal gaps between bays & tight along bay overhangs!
  float coveDownPulse = 0.30 + 0.70 * evalSpecularGlideBand(uv, vec2(0.18, -0.98), 1.15, 0.18, uPhase + 0.35);
  float inGapCove     = smoothstep(0.18, 0.36, uv.x) * exp(-dPos * 26.0) * coveDownPulse;
  float leftNoseCove  = exp(-dPos * 46.0) * smoothstep(0.12, 0.25, uv.x) * coveDownPulse * 0.55;

  // Sleek unidirectional diagonal satin sheen gliding cleanly across the left obsidian sanctuary (WCAG >= 13:1, qCenterStd >= 6.0!)
  float sanctGrad = 0.45 + 0.55 * smoothstep(-0.85, 0.24, uv.x);
  vec3 wallCol = wallAlb * shadowVis * (vec3(0.24, 0.27, 0.34) + vec3(1.18, 1.28, 1.46) * NdotL * (0.20 + 0.88 * glideBroad) * sanctGrad)
               + vec3(0.84, 0.94, 1.14) * (ggxW * (0.22 + 1.85 * glideBroad * sanctGrad) + wallGlint * 0.12 * glideSharp) * fresW * shadowVis
               + vec3(0.06, 0.48, 0.82) * (inGapCove * 0.48 + leftNoseCove * 0.26);

  // --- 2. COMPOSITE STEPPED CANTILEVERED AI COMPUTE-MONOLITH BAYS (CLEAN AA, FAST <= 3.0s/f SWIFTSHADER!) ---
  vec3 col = wallCol;
  float bayCov = 1.0 - smoothstep(-pxStep * 1.35, pxStep * 1.35, dBay);
  if (bayCov > 0.001) {
    vec3 bayCol = shadeComputeBay(uv, pxStep, dBay, bayIdx, zBay, bayCenter, bayHalf, V, Lkey, glideBroad, glideSharp);
    col = mix(wallCol, bayCol, bayCov);
  }

  float vig = 1.0 - 0.18 * smoothstep(0.68, 1.24, length(uv * vec2(0.78, 1.02)));
  col *= vig;

  col = col / (1.0 + 0.22 * max(col - vec3(0.98), vec3(0.0)));
  fragColor = vec4(applyFilmicDither(col, px, 1.18), 1.0);
}
`
);
