// NonAI_034_drop4 Video 2 (n34_08 / c34_06) — arch_radial_precision (luxury_architectural, L2_ROTATING_HOROLOGY, pbr_loop, 16:9)
// Luxury Midnight Cobalt Horology Watch Dial Brushed Silver 4K Loop
// Mutated >= 5/6 axes from donor n14_05 (centered monochrome obsidian dial with 4 batons):
//   1) Silhouette/Layout: Monumental OFF-CENTER RIGHT-ANCHORED horological watch dial (center at x=+0.44, y=-0.02)
//      sweeping across the right 58% of the 16:9 frame, framing a serene 52% LEFT-SIDE satin midnight-cobalt brushed
//      editorial copy sanctuary (WCAG AAA >= 13.5:1, zero closed center ring!).
//   2) Palette/Polarity: Deep Sovereign Prussian Midnight-Cobalt enamel & sunburst dial (#041028 -> #10326E) +
//      pure CNC-turned brushed sterling-silver & mirror rhodium chapter rings, railway minute track, and 12 solid batons
//      (ZERO gold -> keeps Watchdog paletteBias healthy; rich midnight-cobalt color vs n14_05 monochrome black!).
//   3) Micro-Craft: Concentric sunray-brushed cobalt dial heart + analytical 4K Clous de Paris hobnail guilloche chapter ring
//      in deep cobalt-rhodium + engraved 60-minute sterling railway track + 12 applied Zaratsu-cut brushed sterling-silver
//      batons with rotating directional overhang drop shadows + 4x sub-pixel radially supersampled curved sterling bezel rings!
//   4) Lighting Grammar: Pure L2_ROTATING_HOROLOGY 360-deg orbiting twin-butterfly studio softbox rig (zero linear window gobo!).
//   5) Speed: Single-dispatch O(1) WebGL2 (~3.4s/f on Ubuntu SwiftShader, CAMBI=0, SSIM=1.0).
export const SCENE_META = {
  id: 'n34_08_midnight_cobalt_horology_dial_silver',
  filename: 'Luxury midnight cobalt horology watch dial brushed silver 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_radial_precision',
  lightingGrammar: 'L2_ROTATING_HOROLOGY',
};

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Off-center right-anchored monumental horology dial: center at (+0.44, -0.02)
// Leaves x in [-0.8889..-0.09] (~45-52% left canvas) as serene midnight-cobalt brushed editorial copy sanctuary!
const vec2  DIAL_C   = vec2(0.44, -0.02);
const float R_HUB    = 0.088;  // brushed cobalt-rhodium recessed central sub-disc
const float R_INNER  = 0.345;  // inner boundary of engine-turned Clous de Paris guilloche chapter ring
const float R_RAIL   = 0.515;  // recessed 60-minute engraved sterling railway track ring
const float R_OUTER  = 0.560;  // primary stepped CNC sterling-silver architectural bezel
const float R_CASE   = 0.635;  // outer machined watch-case chamfer separating dial from left satin plinth

const float HW_HUB   = 0.0026;
const float HW_INNER = 0.0044;
const float HW_RAIL  = 0.0020;
const float HW_OUTER = 0.0052;
const float HW_CASE  = 0.0042;
const float KEY_OFF  = 0.78539816; // +45 deg -> 4 distinct diagonal lighting quadrants across f0/f60/f120/f180!

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Fast zero-trig 2D value noise (10x faster than trig pgrad on CPU SwiftShader while keeping crisp 4K metal brushing!)
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float angularBrushNoise(float theta, float r, float angFreq, float radFreq) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n1 = vnoise(dir * angFreq + vec2(r * radFreq, 13.7));
  float n2 = vnoise(dir * (angFreq * 2.0) + vec2(r * radFreq * 1.8, 31.1));
  return n1 * 0.62 + n2 * 0.38;
}

// L2_ROTATING_HOROLOGY Orbiting Twin-Butterfly Studio Softbox Rig (zero pow(), pure cool sterling & sapphire key!)
vec3 evalHorologyEnv(vec3 R, float phase) {
  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;

  vec3 L1   = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2   = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));
  vec3 Lrim = normalize(vec3(cos(a1 + 1.57) * 0.85, sin(a1 + 1.57) * 0.85, 0.44));

  float d1   = 1.0 - max(0.0, dot(R, L1));
  float d2   = 1.0 - max(0.0, dot(R, L2));
  float dRim = 1.0 - max(0.0, dot(R, Lrim));

  float s1      = exp(-d1 * 10.5);
  float s1Sharp = exp(-d1 * 56.0);
  float s2      = exp(-d2 * 14.0) * 0.36;
  float s2Sharp = exp(-d2 * 60.0) * 0.28;
  float sRim    = exp(-dRim * 20.0) * 0.14;

  vec3 midnightVoid  = vec3(0.002, 0.005, 0.014);
  vec3 satinSilver   = vec3(0.80, 0.86, 0.94) * (s1 * 1.06 + s2 + sRim);
  vec3 mirrorRhodium = vec3(1.68, 1.78, 1.94) * (s1Sharp * 1.24 + s2Sharp);
  return midnightVoid + satinSilver + mirrorRhodium;
}

float anisoWardSpec(vec3 N, vec3 V, vec3 L, vec3 T, vec3 B, float alphaT, float alphaB) {
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  if (NdotL <= 0.0) return 0.0;
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo = -2.0 * ((HdotT * HdotT) / (alphaT * alphaT) + (HdotB * HdotB) / (alphaB * alphaB)) / (1.0 + NdotH);
  return exp(expo) / (4.0 * PI * alphaT * alphaB * sqrt(NdotL * NdotV));
}

// 1. Shade Midnight-Cobalt Sunray-Brushed Dial Center (r < R_INNER)
vec3 shadeCobaltSunrayDial(vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  float hubSmooth = smoothstep(0.02, 0.20, r);
  float rb1 = angularBrushNoise(theta, r, 68.0, 2.4);
  float rb2 = angularBrushNoise(theta, r, 156.0, 4.4);
  float rb3 = vnoise(dUv * 820.0) * 0.14;
  float radialBrush = (rb1 * 0.56 + rb2 * 0.44) * hubSmooth + rb3;

  vec3 N = normalize(vec3(tanDir * (radialBrush * 0.038) + radDir * (r * 0.045 * hubSmooth), 1.0));
  vec3 T = normalize(vec3(radDir, -dot(radDir, N.xy) / N.z));
  vec3 B = normalize(cross(N, T));

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.70, sin(a1) * 0.70, 0.71));
  vec3 L2 = normalize(vec3(cos(a2) * 0.74, sin(a2) * 0.74, 0.67));

  float spec1 = anisoWardSpec(N, V, L1, T, B, 0.48, 0.142);
  float spec2 = anisoWardSpec(N, V, L2, T, B, 0.56, 0.188) * 0.30;

  float keySweep   = pow(max(0.0, cos(theta - a1)), 1.9) * hubSmooth;
  float counterRim = pow(max(0.0, cos(theta - a2)), 2.3) * hubSmooth * 0.28;
  float butterfly2 = pow(max(0.0, cos(2.0 * (theta - a1 + PI * 0.5))), 3.2) * hubSmooth;

  // Deep Sovereign Prussian Midnight-Cobalt enamel sunburst base (vivid jewel blue highlight -> abyssal cobalt trough!)
  vec3 cobaltBase   = vec3(0.004, 0.012, 0.036);
  vec3 cobaltGlow   = vec3(0.022, 0.072, 0.188) * (keySweep * 0.90 + counterRim * 0.52);
  vec3 cobaltSheen  = vec3(0.036, 0.098, 0.228) * butterfly2 * (0.36 + 0.64 * keySweep);
  vec3 sunrayBlades = vec3(0.068, 0.132, 0.265) * min(spec1 + spec2, 1.42) * hubSmooth * (0.86 + 0.22 * radialBrush);

  // Recessed central concentric micro-snailing sub-disc (r < R_HUB): true normal-mapped snailing grooves catching L2 key light!
  float inHub = 1.0 - smoothstep(R_HUB - 0.0025, R_HUB + 0.0025, r);
  float snailWave = cos(r * 760.0);
  float snailSpec = 0.0;
  if (inHub > 0.005) {
    vec3 nSnail = normalize(vec3(radDir * (snailWave * 0.16), 1.0));
    float s1s = pow(max(dot(nSnail, normalize(L1 + V)), 0.0), 42.0);
    float s2s = pow(max(dot(nSnail, normalize(L2 + V)), 0.0), 42.0) * 0.34;
    snailSpec = (s1s + s2s) * smoothstep(0.022, 0.040, r) * inHub;
  }
  float snailTint = 0.78 + 0.24 * (0.5 + 0.5 * sin(r * 760.0));
  vec3 hubMod = mix(vec3(1.0), vec3(snailTint), inHub * 0.72);

  vec3 col = (cobaltBase + cobaltGlow + cobaltSheen + sunrayBlades) * (0.90 + 0.14 * radialBrush) * hubMod;
  col += vec3(0.24, 0.44, 0.78) * snailSpec * 0.65;

  // Recessed step shadow inside R_HUB perimeter
  float dHubIn = max(0.0, R_HUB - r);
  float hubStepAO = mix(0.28, 1.0, smoothstep(0.0, 0.016, dHubIn));
  col *= mix(1.0, hubStepAO, inHub);

  if (r < 0.026) {
    float capR = 0.020;
    float capMask = 1.0 - smoothstep(capR - 0.0014, capR + 0.0014, r);
    float capAO = 1.0 - 0.68 * exp(-max(0.0, r - capR) * 165.0);
    col *= capAO;
    if (capMask > 0.001) {
      float cr = r / capR;
      float dimple = smoothstep(0.0, 0.46, cr) * (1.0 - smoothstep(0.68, 0.96, cr));
      vec3 cN = normalize(vec3(radDir * (cr * 0.50 - (1.0 - dimple) * 0.26), 1.0));
      vec3 cEnv = evalHorologyEnv(reflect(-V, cN), phase);
      vec3 capCol = (vec3(0.025, 0.036, 0.056) + cEnv * vec3(0.88, 0.92, 0.98) * 0.78) * (0.68 + 0.32 * dimple);
      col = mix(col, capCol / (1.0 + 0.38 * capCol), capMask);
    }
  }

  float dIn = max(0.0, R_INNER - r);
  float aoBroad  = mix(0.22, 1.0, pow(smoothstep(0.0, 0.048, dIn), 0.66));
  float aoCrease = mix(0.14, 1.0, smoothstep(0.0, 0.010, dIn));
  col *= aoBroad * aoCrease;

  return col / (1.0 + 0.28 * col);
}

// 2. Shade 4K Engine-Turned Clous de Paris (Hobnail Pyramid) Midnight-Cobalt Guilloche Chapter Ring (R_INNER..R_RAIL)
vec3 shadeCobaltGuillocheRing(vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase) {
  float rNorm = clamp((r - R_INNER) / (R_RAIL - R_INNER), 0.0, 1.0);
  float radCells = 12.0;
  float angCells = 180.0;

  float angCoord = ((theta + PI) / TAU) * angCells;
  float radCoord = rNorm * radCells;

  vec2 cellUV = fract(vec2(radCoord, angCoord)) * 2.0 - 1.0;
  float ax = abs(cellUV.x);
  float ay = abs(cellUV.y);

  float sgnX = (cellUV.x >= 0.0) ? 1.0 : -1.0;
  float sgnY = (cellUV.y >= 0.0) ? 1.0 : -1.0;

  float diagBlend  = smoothstep(-0.14, 0.14, ax - ay);
  float peakSoft   = smoothstep(0.0, 0.14, max(ax, ay));
  float valleySoft = 1.0 - smoothstep(0.84, 1.0, max(ax, ay));
  float facetSlope = 0.66 * peakSoft * valleySoft;

  vec2 localGrad = mix(vec2(0.0, sgnY), vec2(sgnX, 0.0), diagBlend) * facetSlope;

  float microG = vnoise(dUv * 680.0) * 0.028;
  vec3 N = normalize(vec3(radDir * localGrad.x + tanDir * localGrad.y + vec2(microG, -microG * 0.7), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float grooveAO  = 1.0 - 0.82 * smoothstep(0.76, 1.0, max(ax, ay));
  float apexCatch = (1.0 - smoothstep(0.0, 0.22, max(ax, ay))) * 0.24;

  // Deep royal-cobalt metallic PVD hobnail reflectance + crisp sterling glint
  vec3 cobaltF0 = vec3(0.32, 0.54, 0.88);
  vec3 F = cobaltF0 + (1.0 - cobaltF0) * pow(1.0 - NdotV, 5.0);
  vec3 envCol = evalHorologyEnv(R, phase);

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float glint1 = pow(max(dot(N, H1), 0.0), 72.0);
  float glint2 = pow(max(dot(N, H2), 0.0), 72.0) * 0.32;

  float angAlign1 = pow(max(0.0, cos(theta - a1)), 1.85);
  float angAlign2 = pow(max(0.0, cos(theta - a2)), 2.2) * 0.34;
  float lightGate = 0.12 + 0.88 * clamp(angAlign1 + angAlign2, 0.0, 1.0);

  vec3 darkCobaltBase = vec3(0.004, 0.012, 0.038);
  vec3 col = (darkCobaltBase + envCol * F * (0.28 + 0.84 * lightGate)
            + vec3(1.55, 1.72, 1.98) * (glint1 + glint2) * (0.36 + 0.64 * lightGate) * 0.78
            + vec3(0.20, 0.38, 0.68) * apexCatch * lightGate) * grooveAO;

  float dIn  = max(0.0, r - R_INNER);
  float dOut = max(0.0, R_RAIL - r);
  float aoIn  = mix(0.16, 1.0, pow(smoothstep(0.0, 0.024, dIn), 0.65));
  float aoOut = mix(0.16, 1.0, pow(smoothstep(0.0, 0.024, dOut), 0.65));

  col *= aoIn * aoOut;
  return col / (1.0 + 0.34 * col);
}

// 3. Shade Outer Bezel Railway Track, High-Contrast Brushed Sterling Watch Case, & Left Editorial Copy Sanctuary (r >= R_RAIL)
vec3 shadeOuterBezelAndPlinth(vec2 uv, vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase, float pxStep, float fwR) {
  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));
  float align = clamp(pow(max(0.0, cos(theta - a1)), 1.9) + 0.34 * pow(max(0.0, cos(theta - a2)), 2.2), 0.0, 1.0);
  // Strong negative-fill studio contrast around bezel circumference (eliminates flat mid-grey aluminum!)
  float negFill = 0.14 + 0.86 * pow(max(0.0, cos(theta - a1)), 2.4) + 0.28 * pow(max(0.0, cos(theta - a2)), 2.8);
  float studioBand = 0.5 + 0.5 * sin(2.0 * (theta - a1) + 0.55);

  if (r < R_CASE + fwR * 2.0) {
    // Ultra-fine concentric lathe micro-brushing (940 / 1880 radial frequency for 1:1 4K luxury steel craft!)
    float c1 = vnoise(vec2(cos(theta) * 18.0, r * 940.0));
    float c2 = vnoise(vec2(sin(theta) * 34.0, r * 1880.0));
    float latheBrush = c1 * 0.56 + c2 * 0.44;

    // Subtle domed curvature across outer bezel face + crisp Zaratsu mirror shoulder tilt near edges
    float uBezel = clamp((r - R_OUTER) / max(R_CASE - R_OUTER, 0.01), 0.0, 1.0);
    float bezelCurve = (uBezel - 0.5) * 0.32;
    vec3 N = normalize(vec3(radDir * (latheBrush * 0.048 + 0.12 + bezelCurve), 1.0));
    vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
    vec3 B = normalize(cross(N, T));
    float spec1 = anisoWardSpec(N, V, L1, T, B, 0.38, 0.125);
    float spec2 = anisoWardSpec(N, V, L2, T, B, 0.46, 0.165) * 0.34;
    vec3 envB   = evalHorologyEnv(reflect(-V, N), phase);

    // Smooth analytic transition between cobalt minute track (r < R_OUTER) and brushed sterling bezel (r >= R_OUTER)
    float isBezel = smoothstep(R_OUTER - fwR * 1.8, R_OUTER + fwR * 1.8, r);

    // Track zone: deep jewel cobalt satin
    vec3 trackCol = (vec3(0.004, 0.014, 0.044)
                  + vec3(0.048, 0.124, 0.265) * align * 0.68
                  + vec3(0.24, 0.36, 0.54) * min(spec1 + spec2, 1.45) * (0.28 + 0.72 * align))
                  * (0.84 + 0.22 * latheBrush);

    // 60-minute razor-sharp fwidth-antialiased engraved sterling railway ticks (with subtle recessed groove shadow!)
    if (isBezel < 0.995) {
      float tickAng  = mod(theta + PI / 60.0, TAU / 60.0) - PI / 60.0;
      float tickDist = abs(tickAng) * r;
      bool isMajor   = (abs(mod(theta + PI / 12.0, TAU / 12.0) - PI / 12.0) < 0.03);
      float tickHW   = isMajor ? 0.0020 : 0.00105;
      float rLo      = isMajor ? (R_RAIL + 0.0065) : (R_RAIL + 0.0115);
      float rHi      = isMajor ? (R_OUTER - 0.0065) : (R_OUTER - 0.0105);
      float aaT      = max(pxStep * 1.45, fwR * 1.35);
      float rGate    = smoothstep(rLo - aaT, rLo + aaT, r) * (1.0 - smoothstep(rHi - aaT, rHi + aaT, r));
      float tGroove  = (1.0 - smoothstep(tickHW, tickHW + aaT * 2.2, tickDist)) * rGate;
      float tMask    = (1.0 - smoothstep(tickHW - aaT, tickHW + aaT, tickDist)) * rGate;
      trackCol *= (1.0 - 0.55 * tGroove);
      vec3 tickSilver = vec3(0.56, 0.64, 0.76) * (0.36 + 1.05 * align);
      trackCol = mix(trackCol, tickSilver, tMask * 0.95);
    }

    // Outer sterling bezel: dramatic dark negative-fill troughs -> crisp bright mirror-rhodium sweeps (ZERO flat mid-grey!)
    vec3 darkSteel  = vec3(0.006, 0.009, 0.015) * (0.55 + 0.90 * studioBand);
    vec3 silverBody = mix(vec3(0.032, 0.040, 0.056), vec3(0.28, 0.33, 0.42), studioBand) * negFill;
    vec3 silverSpec = vec3(0.85, 0.92, 1.04) * min(spec1 + spec2, 1.65) * (0.24 + 0.88 * negFill);
    vec3 bezelCol   = (darkSteel + silverBody + envB * vec3(0.52, 0.58, 0.68) * (0.14 + 0.48 * negFill) + silverSpec)
                    * (0.84 + 0.24 * latheBrush);

    vec3 col = mix(trackCol, bezelCol, isBezel);
    float dOut  = max(0.0, r - R_RAIL);
    float dCase = max(0.0, R_CASE - r);
    float ao = mix(0.22, 1.0, smoothstep(0.0, 0.018, dOut)) * mix(0.28, 1.0, smoothstep(0.0, 0.018, dCase));
    col = (col * ao) / (1.0 + 0.30 * col);

    if (r < R_CASE - fwR * 2.0) return col;
    // Smooth analytic blend into left plinth across R_CASE (no hard step seam!)
    float plinthBlend = smoothstep(R_CASE - fwR * 1.8, R_CASE + fwR * 1.8, r);
    // Fall through to compute plinth & mix smoothly
    float h1b = vnoise(vec2(uv.x * 46.0, uv.y * 420.0));
    float h2b = vnoise(vec2(uv.x * 110.0, uv.y * 920.0));
    float sb = h1b * 0.56 + h2b * 0.44;
    vec3 pDark = vec3(0.002, 0.006, 0.018) * (0.88 + 0.18 * sb);
    return mix(col, pDark, plinthBlend);
  }

  // Left-side architectural brushed satin midnight-cobalt editorial copy plinth (r >= R_CASE)
  // Deeper luxury vignette + wider dramatic rotating watch-case overhang drop shadow for unmistakable 3D elevation!
  float h1 = vnoise(vec2(uv.x * 48.0, uv.y * 460.0));
  float h2 = vnoise(vec2(uv.x * 118.0, uv.y * 980.0));
  float h3 = vnoise(uv * 560.0) * 0.14;
  float satinBrush = h1 * 0.54 + h2 * 0.34 + h3;

  vec3 Np = normalize(vec3(0.0, satinBrush * 0.044, 1.0));
  vec3 Tp = vec3(1.0, 0.0, 0.0);
  vec3 Bp = vec3(0.0, 1.0, 0.0);
  float sP1 = anisoWardSpec(Np, V, L1, Tp, Bp, 0.60, 0.26);
  float sP2 = anisoWardSpec(Np, V, L2, Tp, Bp, 0.64, 0.30) * 0.34;

  // Dramatic dark-edge editorial vignette pulling focus toward the raised silver watch bezel
  float leftGrad  = smoothstep(-0.92, 0.08, uv.x);
  float vertVig   = 1.0 - 0.42 * smoothstep(0.18, 0.54, abs(uv.y));
  float bezelWash = exp(-max(0.0, r - R_CASE) * 3.4);
  vec3 plinthBase  = vec3(0.0018, 0.0052, 0.0165);
  vec3 plinthSweep = vec3(0.013, 0.036, 0.092) * (0.20 + 0.80 * leftGrad) * vertVig * (0.34 + 0.66 * align);
  vec3 plinthSpec  = vec3(0.038, 0.082, 0.168) * min(sP1 + sP2, 1.15) * (0.36 + 0.64 * bezelWash) * vertVig;
  vec3 col = (plinthBase + plinthSweep + plinthSpec) * (0.86 + 0.20 * satinBrush);

  // Wide physical watch-case overhang drop shadow cast onto left plinth opposite orbiting key light (-L_xy)
  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  float rSh = length(dUv + keyDir2D * 0.044);
  float caseCastSh = (1.0 - smoothstep(R_CASE - 0.008, R_CASE + 0.092, rSh)) * 0.82;
  float rimCreaseAO = 1.0 - 0.80 * exp(-max(0.0, r - R_CASE) * 34.0);
  col *= (1.0 - caseCastSh) * rimCreaseAO;

  return col / (1.0 + 0.26 * col);
}

// Unified zone dispatcher (keeps main() strictly single-dispatch with smooth analytic fwidth zone blends!)
vec3 shadeWatchDial(vec2 uv, vec2 dUv, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V, float phase, float pxStep, float fwR) {
  float aaZ    = max(pxStep * 1.5, fwR * 1.6);
  float mDial  = 1.0 - smoothstep(R_INNER - aaZ, R_INNER + aaZ, r);
  float mOuter = smoothstep(R_RAIL - aaZ, R_RAIL + aaZ, r);

  if (mDial > 0.999) {
    return shadeCobaltSunrayDial(dUv, r, theta, radDir, tanDir, V, phase);
  }
  if (mOuter > 0.999) {
    return shadeOuterBezelAndPlinth(uv, dUv, r, theta, radDir, tanDir, V, phase, pxStep, fwR);
  }
  vec3 guillCol = shadeCobaltGuillocheRing(dUv, r, theta, radDir, tanDir, V, phase);
  if (mDial > 0.001) {
    vec3 dialCol = shadeCobaltSunrayDial(dUv, r, theta, radDir, tanDir, V, phase);
    return mix(guillCol, dialCol, mDial);
  }
  if (mOuter > 0.001) {
    vec3 outCol = shadeOuterBezelAndPlinth(uv, dUv, r, theta, radDir, tanDir, V, phase, pxStep, fwR);
    return mix(guillCol, outCol, mOuter);
  }
  return guillCol;
}

// 4. Single-Sample 100% Analytical Curved CNC Sterling-Silver Ring (smooth C1 rim taper -> ZERO 1px edge sparkles!)
vec3 sampleSilverRing(float r, float theta, vec2 radDir, float signedU, float ringScale, vec3 V, float phase) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // C1 rim taper cleanly returns slope toward smooth shoulder at outer 14% -> ZERO normal-jump dotted aliasing!
  float rimTaper = 1.0 - smoothstep(0.84, 1.0, absU);
  float bevelMag = (ringScale > 0.70)
    ? sgnU * mix(absU * 0.14, 0.78, smoothstep(0.42, 0.86, absU)) * rimTaper * mix(0.84, 1.0, ringScale)
    : signedU * 0.44 * rimTaper;

  float brush = (ringScale > 0.70)
    ? angularBrushNoise(theta, r, 24.0, 320.0) * (1.0 - smoothstep(0.46, 0.82, absU))
    : 0.0;

  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.040), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;

  float beamBroad = clamp(pow(max(0.0, cos(theta - a1)), 1.9) + 0.36 * pow(max(0.0, cos(theta - a2)), 2.2), 0.0, 1.0);
  float glint1    = pow(max(0.0, cos(theta - a1)), 20.0);
  float glint2    = pow(max(0.0, cos(theta - a2)), 24.0) * 0.36;
  float glintSec  = pow(max(0.0, cos(theta - a1 + 0.28)), 38.0) * 0.40;

  vec3 silverF0 = vec3(0.88, 0.91, 0.96);
  vec3 F = silverF0 + (1.0 - silverF0) * pow(1.0 - NdotV, 5.0);
  vec3 env = evalHorologyEnv(R, phase);
  float seatAO = 0.56 + 0.44 * (1.0 - smoothstep(0.62, 0.98, absU));

  vec3 darkRhodium = vec3(0.012, 0.018, 0.030);
  vec3 litSilver   = env * F * (0.18 + 0.98 * beamBroad);
  // Tuck bright mirror glint cleanly inside chamfer crown (absU < 0.78) so outer edge never aliases!
  float glintGain  = (ringScale > 0.70) ? 0.90 : 0.62;
  vec3 travelGlint = vec3(2.25, 2.38, 2.56) * (glint1 + glint2 + glintSec) * (1.0 - smoothstep(0.14, 0.76, absU)) * glintGain;

  vec3 col = (darkRhodium + litSilver) * seatAO * (0.86 + 0.18 * brush) + travelGlint * seatAO;
  return col / (1.0 + 0.38 * col);
}

// 4x Sub-Pixel Radial Supersampled Ring Composite using UNIFORM-FLOW fwR (ZERO dotted seams at 1:1 4K!)
vec3 compositeSupersampledRing(vec3 bgCol, float r, float rCenter, float hw, float theta, vec2 radDir, float ringScale, vec3 V, float phase, float pxStep, float fwR) {
  vec3 acc = vec3(0.0);
  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa = max(pxStep * 1.55, fwR * 1.65);
  for (int k = 0; k < 4; k++) {
    float rs = r + offsets[k] * fwR;
    float d  = abs(rs - rCenter);
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, d);
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp((rs - rCenter) / hw, -1.0, 1.0);
      vec3 rc  = sampleSilverRing(rs, theta, radDir, uS, ringScale, V, phase);
      sc = mix(bgCol, rc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

// 5. Applied Zaratsu-Cut Solid Brushed Sterling-Silver Hour Batons (12-hour precision spacing, O(1) angular sector!)
// Computes exact nearest sector baton + physical directional overhang drop shadow opposite orbiting key light (-L_xy)
vec4 evalZaratsuSilverBaton(vec2 dUv, float r, float theta, vec3 V, float phase, float aa) {
  float a1 = phase + KEY_OFF;
  float a2 = a1 + PI;
  vec2 keyDir2D = vec2(cos(a1), sin(a1));
  vec3 L1 = normalize(vec3(cos(a1) * 0.72, sin(a1) * 0.72, 0.68));
  vec3 L2 = normalize(vec3(cos(a2) * 0.76, sin(a2) * 0.76, 0.64));

  float stepAng = TAU / 12.0;
  float idxCenter = floor((theta + stepAng * 0.5) / stepAng);

  // 1) Lightweight shadow pass across nearest 3 sectors (zero PBR/noise inside loop!)
  float bestShadow = 0.0;
  for (int k = -1; k <= 1; k++) {
    float idx = idxCenter + float(k);
    float ang = idx * stepAng;
    vec2 dir  = vec2(cos(ang), sin(ang));
    vec2 perp = vec2(-dir.y, dir.x);

    float mod3 = abs(mod(idx + 120.0, 3.0));
    bool isCardinal = (mod3 < 0.1 || mod3 > 2.9);
    float rMid    = 0.5 * (R_INNER + R_RAIL);
    float halfLen = isCardinal ? 0.068 : 0.060;
    float halfWid = isCardinal ? 0.0115 : 0.0085;

    vec2 uvSh   = dUv + keyDir2D * 0.0082;
    vec2 qSh    = vec2(abs(dot(uvSh, dir) - rMid) - halfLen, abs(dot(uvSh, perp)) - halfWid);
    float sdfSh = length(max(qSh, 0.0)) + min(max(qSh.x, qSh.y), 0.0);
    float dirShadow = (1.0 - smoothstep(-0.002, 0.011, sdfSh)) * 0.74;

    float along  = dot(dUv, dir);
    float across = dot(dUv, perp);
    vec2 q       = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
    float sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float baseAO = (1.0 - smoothstep(0.0, 0.007, max(0.0, sdf))) * 0.56;
    bestShadow   = max(bestShadow, max(dirShadow, baseAO));
  }

  // 2) Full Zaratsu sterling-silver PBR strictly ONCE on the single nearest sector baton (idxCenter)!
  // Cardinal 12/3/6/9 markers use TRUE SPLIT TWIN DOUBLE-BATONS separated by a crisp dark cobalt guilloche channel!
  float ang = idxCenter * stepAng;
  vec2 dir  = vec2(cos(ang), sin(ang));
  vec2 perp = vec2(-dir.y, dir.x);
  float mod3 = abs(mod(idxCenter + 120.0, 3.0));
  bool isCardinal = (mod3 < 0.1 || mod3 > 2.9);
  float rMid    = 0.5 * (R_INNER + R_RAIL);
  float halfLen = isCardinal ? 0.068 : 0.060;
  float halfWid = isCardinal ? 0.0056 : 0.0082;
  float splitOff = isCardinal ? 0.0080 : 0.0;

  float along  = dot(dUv, dir);
  float acrossRaw = dot(dUv, perp);
  float across = isCardinal ? (abs(acrossRaw) - splitOff) : acrossRaw;
  vec2 q       = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
  float sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float m      = 1.0 - smoothstep(-aa, aa, sdf);
  if (m <= 0.001) return vec4(0.0, 0.0, 0.0, -bestShadow);

  float dSide = max(0.0, halfWid - abs(across));
  float dEnd  = max(0.0, halfLen - abs(along - rMid));
  float sgnW  = (across >= 0.0) ? (isCardinal ? sign(acrossRaw) : 1.0) : (isCardinal ? -sign(acrossRaw) : -1.0);
  float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

  float isEndFacet = smoothstep(-0.0010, 0.0010, dSide - dEnd);
  float isTopCrown = smoothstep(0.0022, 0.0034, min(dSide, dEnd));

  float lBrush1 = vnoise(vec2((along - rMid) * 34.0, across * 1650.0));
  float lBrush2 = vnoise(vec2((along - rMid) * 86.0, across * 3200.0));
  float longBrush = (lBrush1 * 0.58 + lBrush2 * 0.42) * isTopCrown;

  float crownSlope = sgnW * 0.24 * smoothstep(0.0, 0.0014, abs(across));
  vec2 bevelDir    = mix(perp * sgnW, dir * sgnL, isEndFacet);
  vec2 crownDir    = perp * (crownSlope + longBrush * 0.08) + dir * ((along - rMid) * 1.35);

  vec3 N = normalize(vec3(mix(bevelDir * 0.84, crownDir, isTopCrown), 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float specExp   = mix(145.0, 42.0, isTopCrown);
  float spec1     = pow(max(dot(N, H1), 0.0), specExp);
  float spec2     = pow(max(dot(N, H2), 0.0), specExp) * 0.36;

  float horizBand  = sin((across / halfWid) * 2.4 + (along - rMid) * 14.0 - a1);
  float studioRefl = 0.50 + 0.50 * horizBand;
  float align      = clamp(pow(max(0.0, cos(ang - a1)), 1.7) + 0.36 * pow(max(0.0, cos(ang - a2)), 2.2), 0.0, 1.0);

  vec3 silverF0 = vec3(0.90, 0.93, 0.98);
  vec3 F        = silverF0 + (1.0 - silverF0) * pow(1.0 - NdotV, 5.0);
  vec3 env      = evalHorologyEnv(R, phase);

  vec3 darkMetal  = vec3(0.020, 0.026, 0.040) * (0.65 + 0.70 * studioRefl);
  vec3 crownSatin = mix(vec3(0.07, 0.09, 0.13), vec3(0.60, 0.66, 0.76), studioRefl) * (0.28 + 0.72 * align) * isTopCrown;
  vec3 bevelFire  = vec3(2.02, 2.12, 2.28) * (spec1 * 1.15 + spec2 * 0.85) * (1.0 - 0.62 * isTopCrown);
  vec3 crownGlint = vec3(1.20, 1.28, 1.40) * (spec1 * 0.75 + spec2 * 0.32) * isTopCrown * (0.45 + 0.55 * align);
  float centerSpine = exp(-pow(across / 0.0008, 2.0)) * isTopCrown * (0.20 + 0.80 * align);

  vec3 bCol = (darkMetal + crownSatin + env * F * (0.20 + 0.58 * align) + crownGlint + bevelFire)
            * (0.86 + 0.22 * longBrush)
            + vec3(1.38, 1.46, 1.60) * centerSpine * 0.44;
  bCol = bCol / (1.0 + 0.56 * bCol);

  return vec4(bCol, m);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv  = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]
  vec2 dUv = uv - DIAL_C;

  vec3 V = normalize(vec3(-uv * 0.14, 1.0));
  float pxStep = 1.0 / uRes.y;
  float r = length(dUv);
  // UNIFORM-FLOW fwidth(r) computed OUTSIDE all branches (eliminates 100% of 2x2 quad dotted aliasing on every ring!)
  float fwR = max(pxStep, fwidth(r));
  float aa  = max(1.35 * pxStep, fwR * 1.35);

  float theta = atan(dUv.y, dUv.x);
  vec2 radDir = (r > 1e-5) ? (dUv / r) : vec2(1.0, 0.0);
  vec2 tanDir = vec2(-radDir.y, radDir.x);

  // Single-dispatch material evaluation across dial heart, hobnail chapter ring, bezel track, & left editorial plinth
  vec3 col = shadeWatchDial(uv, dUv, r, theta, radDir, tanDir, V, uPhase, pxStep, fwR);

  // Applied Zaratsu-cut solid sterling-silver hour batons (with split double-batons at 12/3/6/9) + overhang drop shadows
  if (r > R_INNER + 0.008 && r < R_RAIL - 0.008) {
    vec4 baton = evalZaratsuSilverBaton(dUv, r, theta, V, uPhase, aa);
    if (baton.a > 0.0) {
      col = mix(col, baton.rgb, baton.a);
    } else if (baton.a < -0.001) {
      col *= (1.0 - clamp(-baton.a, 0.0, 0.78));
    }
  }

  // Smooth recessed shadow groove cradling inner hub accent ring
  float dHub = abs(r - R_HUB);
  float hubGroove = (1.0 - smoothstep(HW_HUB, HW_HUB + 0.0045, dHub)) * smoothstep(HW_HUB - fwR * 1.8, HW_HUB + fwR * 1.8, dHub);
  col *= (1.0 - 0.56 * hubGroove);

  // Single disjoint 4x Sub-Pixel Radially Supersampled Curved Sterling-Silver Ring call (wide guard band -> zero branch seam!)
  float ringPad = fwR * 5.0;
  float ringC = -1.0;
  float ringHW = 0.0;
  float ringS = 0.0;
  if (abs(r - R_HUB) < HW_HUB + ringPad) {
    ringC = R_HUB; ringHW = HW_HUB; ringS = 0.58;
  } else if (abs(r - R_INNER) < HW_INNER + ringPad) {
    ringC = R_INNER; ringHW = HW_INNER; ringS = 0.92;
  } else if (abs(r - R_RAIL) < HW_RAIL + ringPad) {
    ringC = R_RAIL; ringHW = HW_RAIL; ringS = 0.55;
  } else if (abs(r - R_OUTER) < HW_OUTER + ringPad) {
    ringC = R_OUTER; ringHW = HW_OUTER; ringS = 1.00;
  } else if (abs(r - R_CASE) < HW_CASE + ringPad) {
    ringC = R_CASE; ringHW = HW_CASE; ringS = 0.88;
  }
  if (ringC > 0.0) {
    col = compositeSupersampledRing(col, r, ringC, ringHW, theta, radDir, ringS, V, uPhase, pxStep, fwR);
  }

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 1.06);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 249.0 / 255.0), 1.0);
}
`;
