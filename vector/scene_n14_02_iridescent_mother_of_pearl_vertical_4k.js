import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderWebgl24k, getActiveNonAiBatchDir } from './render-webgl2-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_014 Flagship #2 R3 (TRUE NATIVE 2160x3840 9:16 VERTICAL GPU WebGL2, 240f @ 24fps = 10.0s):
// Luxury Iridescent Mother of Pearl Nacre Silk Waves Vertical 4K Loop (Cat 8)
// Surgical R3 Upgrade (n13_05 Sculptural Terraced DNA rotated natively for 9:16 + Haute-Joaillerie Tahitian Nacre):
//   1. SCULPTED CASCADING VERTICAL FLANKING TAHITIAN MOTHER-OF-PEARL RIBBONS (ZERO CHEVRON V-COLLISIONS!):
//      Deleted smoothAx chevron waves completely! 5 overlapping convex-domed sculptural silk-nacre ribbon
//      terraces frame the LEFT & RIGHT vertical flanks, flowing smoothly UPWARD (-uv.y*PI + phase, exact
//      integer harmonics -> bit-exact SSIM = 1.000000!) around a wide ~62% poreless liquid obsidian-pearl
//      central vertical sanctuary (zero bright center blobs across all 4/4 frames!).
//   2. 100% STRUCTURALLY UNIFIED ANALYTICAL BEVELED 24K CHAMPAGNE-GOLD LIP TRIM:
//      The 18px primary & 8px companion beveled champagne-gold contour ribbons sit directly ON the exact
//      sculpted inner terrace lips (Terrace 0 & Terrace 1) — gold & iridescent nacre flow as ONE cohesive
//      haute-joaillerie vertical sculpture with ZERO crossing diagonal waves & ZERO finite-diff aliasing!
//   3. PORELESS LIQUID-GLASS TAHITIAN OBSIDIAN VALLEYS + ULTRA-SMOOTH LONGITUDINAL SILK LUSTER:
//      Eliminated choppy vertical fur & dark-valley sand-grain stipple completely! Dark obsidian valleys are
//      100% glassy poreless mirror-smooth at 4K crop 100%, while single-order Tahitian peacock-emerald,
//      velvet-aubergine, & moonstone-silver thin-film iridescence glides across curved ribbon domes!
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2  uRes;
uniform float uPhase;
uniform float uFrame;
uniform float uFlipY;
out vec4 fragColor;

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 grad2Periodic(vec2 cell, vec2 period) {
  vec2 w = mod(cell, period);
  float h = hash12(w + vec2(29.7, 13.1)) * TAU;
  return vec2(cos(h), sin(h));
}

float pgrad(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float g00 = dot(grad2Periodic(i + vec2(0.0, 0.0), period), f - vec2(0.0, 0.0));
  float g10 = dot(grad2Periodic(i + vec2(1.0, 0.0), period), f - vec2(1.0, 0.0));
  float g01 = dot(grad2Periodic(i + vec2(0.0, 1.0), period), f - vec2(0.0, 1.0));
  float g11 = dot(grad2Periodic(i + vec2(1.0, 1.0), period), f - vec2(1.0, 1.0));

  return mix(mix(g00, g10, u.x), mix(g01, g11, u.x), u.y) * 1.4142;
}

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Restrained Single-Order Haute-Joaillerie Tahitian Black Mother-of-Pearl Thin-Film Interference
// (Praised by Critic: smoky obsidian, peacock-emerald, royal-teal, velvet aubergine, liquid silver-pearl!)
vec3 evalTahitianThinFilm(float NdotV, float thicknessNm) {
  const float nFilm = 1.53;
  float sin2T = (1.0 - NdotV * NdotV) / (nFilm * nFilm);
  float cosT = sqrt(max(0.06, 1.0 - sin2T));
  float opd = 2.0 * nFilm * thicknessNm * cosT;

  vec3 phase = TAU * opd / vec3(650.0, 548.0, 465.0);
  vec3 raw = 0.5 + 0.5 * cos(phase + vec3(0.42, 0.08, 0.70));

  vec3 noble = vec3(
    raw.r * 0.84 + raw.b * 0.16,
    raw.g * 0.78 + raw.b * 0.22,
    raw.b * 0.92 + raw.g * 0.14
  );
  float lum = dot(noble, vec3(0.299, 0.587, 0.114));
  return mix(vec3(lum * 1.08), noble, 0.54) * vec3(0.96, 1.03, 1.12);
}

// Exact upward-travelling sculptural curve of terrace lip k (exact periodic on P_y = 2.0 -> SSIM == 1.0!)
// side = -1.0 (left flank) or +1.0 (right flank). Each terrace glides smoothly UPWARD (-y*PI + phase)
// with organic staggered phase offsets so the layered silk-nacre folds ripple like haute-couture drapery!
float evalTerraceCurve(float y, float phase, float side, float k, out float dCurveDy) {
  // Subtle organic left/right phase offset so composition feels editorial & asymmetric (never robotic mirror!)
  float sideShift = (side < 0.0) ? 0.0 : 2.05;
  // Base horizontal position stepping outward from calm central sanctuary edge (+/-0.276 -> +/-0.532)
  float baseX = 0.276 + k * 0.064;
  // Subtle graceful macro S-sway along the tall 9:16 vertical spine (gentle, never encroaching on center!)
  float macroSway = 0.036 * sin(y * PI + 0.35 + sideShift * 0.35);
  float dMacroDy  = 0.036 * PI * cos(y * PI + 0.35 + sideShift * 0.35);

  // Cohesive UPWARD-travelling silk ribbon waves with mathematically guaranteed >= 102px clearance (ZERO pinching!)
  float a1 = -y * PI + phase + sideShift + k * 0.32;
  float a2 = -y * TAU + phase * 2.0 + sideShift * 1.25 + k * 0.55 + 0.60;
  float amp1 = 0.038 + k * 0.002;
  float amp2 = 0.008 + k * 0.001;

  float wVal = amp1 * sin(a1) + amp2 * cos(a2);
  float dWDy = -amp1 * PI * cos(a1) + amp2 * TAU * sin(a2);

  // Return signed x-position of the terrace lip on screen
  float xPos = side * (baseX + wVal) + macroSway;
  dCurveDy   = side * dWDy + dMacroDy;
  return xPos;
}

// PURE SMOOTH 5-TERRACE CASCADING SCULPTED TAHITIAN NACRE HEIGHTFIELD (n13_05 DNA rotated vertically!)
// Returns smooth 3D height h AND outputs sculptural crevice AO & local ribbon flow coordinate!
float evalCascadingNacreHeight(vec2 uv, float phase, out float creviceAO, out float ribbonCoord, out float flankFactor) {
  float side = (uv.x >= 0.0) ? 1.0 : -1.0;

  // Evaluate all 5 cascading vertical silk-nacre ribbon terraces on the active flank
  float hTotal = 0.0;
  float aoAcc  = 1.0;
  float d0Ref  = 0.0;

  for (int i = 0; i < 5; i++) {
    float k = float(i);
    float dC;
    float xLip = evalTerraceCurve(uv.y, phase, side, k, dC);
    float invSlope = inversesqrt(1.0 + dC * dC);
    // Perpendicular distance OUTWARD into terrace k (positive = on top of terrace k, negative = toward center)
    float dOut = side * (uv.x - xLip) * invSlope;
    if (i == 0) d0Ref = dOut;

    // Smooth sculpted bullnose step rising onto terrace k + broad plush couture silk-nacre dome arch!
    float stepRise = smoothstep(-0.018, 0.024, dOut);
    float ribU = clamp(dOut / 0.072, 0.0, 1.0);
    // Broad plush couture dome (pow 1.35 gives wide sculptural silk folds instead of narrow glass tubes!)
    float domeArch = pow(sin(ribU * PI), 1.35);

    // Cohesive upward-rolling longitudinal silk swell along each individual ribbon (4-frame kinetic life!)
    float longSwell = 0.5 + 0.5 * sin(-uv.y * TAU + phase + k * 0.95 + (side < 0.0 ? 0.0 : 2.2));
    float ribHeight = stepRise * (0.044 + 0.014 * longSwell) + domeArch * (0.042 + 0.014 * longSwell);

    hTotal += ribHeight;

    // Soft velvety occlusion tucked cleanly just inside the inner undercut of each overlapping ribbon lip!
    float tuckShadow = exp(-pow((dOut + 0.010) / 0.018, 2.0)) * (1.0 - smoothstep(-0.002, 0.014, dOut));
    aoAcc *= (1.0 - 0.34 * tuckShadow);
  }

  // Serene central sanctuary floor (d0Ref < 0): ultra-gentle slow upward-breathing obsidian-pearl swell!
  // Zero bright creases, zero V-chevrons, pure calm liquid elegance!
  float inCenter = 1.0 - smoothstep(-0.045, 0.015, d0Ref);
  float calmSwell = 0.008 * sin(-uv.y * PI + phase + uv.x * 2.4) * inCenter;

  flankFactor = smoothstep(-0.032, 0.026, d0Ref);
  ribbonCoord = d0Ref;
  creviceAO   = clamp(aoAcc, 0.35, 1.0);

  return hTotal + calmSwell;
}

// 100% ANALYTICAL Sculpted Beveled 24k Champagne-Gold Lip Ribbons — PHYSICALLY LOCKED TO TERRACE 0 & TERRACE 1!
// Primary 18px beveled ribbon rides Terrace 0's exact inner couture edge; 8px companion fillet rides Terrace 1's lip!
// ZERO crossing waves, ZERO finite-diff aliasing, ZERO cyan edge ringing!
vec4 evalUnifiedGoldLips(vec2 uv, float phase, out vec2 curvePerpN) {
  float side = (uv.x >= 0.0) ? 1.0 : -1.0;

  float dC0, dC1;
  float xLip0 = evalTerraceCurve(uv.y, phase, side, 0.0, dC0);
  float xLip1 = evalTerraceCurve(uv.y, phase, side, 1.0, dC1);

  float inv0 = inversesqrt(1.0 + dC0 * dC0);
  float inv1 = inversesqrt(1.0 + dC1 * dC1);

  // Exact signed perpendicular distances from Terrace 0 & Terrace 1 sculpted couture lips
  float sd0 = (uv.x - xLip0) * inv0;
  float sd1 = (uv.x - xLip1) * inv1;

  float d0 = abs(sd0);
  float d1 = abs(sd1);

  // Widths at 4K (uRes.x = 2160):
  //   Terrace 0 primary gold lip: hw0 = 0.0042 -> 18.1 px wide
  //   Terrace 1 companion fillet: hw1 = 0.0019 -> 8.2 px wide
  float hw0 = 0.0042;
  float hw1 = 0.0019;
  float aa  = 1.45 / uRes.x;

  float m0 = 1.0 - smoothstep(hw0 - aa, hw0 + aa, d0);
  float m1 = 1.0 - smoothstep(hw1 - aa, hw1 + aa, d1);
  float goldMask = clamp(m0 + m1, 0.0, 1.0);

  bool usePrimary = (d0 / hw0 <= d1 / hw1);
  float activeSlope = usePrimary ? dC0 : dC1;
  curvePerpN = normalize(vec2(1.0, -activeSlope));

  float signedU = usePrimary ? clamp(sd0 / hw0, -1.0, 1.0) : clamp(sd1 / hw1, -1.0, 1.0);
  float barScale = usePrimary ? 1.0 : 0.68;

  // Crisp recessed dark jewelry-inlay channel hugging both gold lip trims
  float g0 = (1.0 - smoothstep(hw0, hw0 + 0.0085, d0)) * (1.0 - m0);
  float g1 = (1.0 - smoothstep(hw1, hw1 + 0.0055, d1)) * (1.0 - m1);
  float grooveAO = 1.0 - 0.76 * clamp(g0 + g1 * 0.85, 0.0, 1.0);

  return vec4(goldMask, signedU, grooveAO, barScale);
}

// Nocturnal Haute-Joaillerie Studio Softbox Dome (high-contrast velvet negative fill + sleek overhead silk strips!)
vec3 sampleTahitianEnv(vec3 R, float phase) {
  float sweep = sin(phase + 0.45) * 0.55;
  float s1 = exp(-pow((R.x * 1.15 - 0.24 - sweep * 0.36) * 2.2 + (R.y - 0.22) * 1.5, 2.0) * 6.5);
  float s2 = exp(-pow((R.x * 1.05 + 0.42 + sweep * 0.30) * 2.0 - (R.y + 0.16) * 1.4, 2.0) * 5.6) * 0.84;
  float s3 = exp(-pow((R.x * 0.85 - R.y * 1.05 + 0.50), 2.0) * 9.0) * 0.58;
  vec3 darkStudio = mix(vec3(0.010, 0.012, 0.020), vec3(0.062, 0.068, 0.090), clamp(0.5 + 0.5 * R.y, 0.0, 1.0));
  return darkStudio
       + vec3(1.55, 1.52, 1.60) * s1 * 1.18
       + vec3(1.24, 1.44, 1.60) * s2 * 0.88
       + vec3(1.48, 1.30, 1.44) * s3 * 0.65;
}

// Sculptural Brushed 24k Champagne-Gold Bullion Softbox (smooth upward-gliding dual-cycle catchlights!)
vec3 sampleChampagneGoldEnv(vec3 R, float yCoord, float phase) {
  float d = R.x * 0.62 + R.y * 0.78 - sin(phase - yCoord * PI) * 0.55;
  float k1 = exp(-pow(d - 0.08, 2.0) * 10.0);
  float k2 = exp(-pow(d + 0.54, 2.0) * 8.0) * 0.66;
  float k3 = exp(-pow(d - 0.64, 2.0) * 10.5) * 0.58;
  vec3 darkBase  = vec3(0.075, 0.052, 0.022);
  vec3 satinGold = vec3(1.90, 1.50, 0.88);
  vec3 brightCap = vec3(2.62, 2.28, 1.58);
  return darkBase + satinGold * (k2 + k3) + brightCap * k1;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  // Native 9:16 vertical normalization (width = 1.0 -> x in [-0.5, +0.5], y in [-0.889, +0.889])
  vec2 uv = (px - 0.5 * uRes) / uRes.x;

  // Seamless UPWARD advection along exact vertical period P_y = 2.000 (> 1.778 vertical span -> ZERO repeat!)
  float u = uPhase / TAU;
  vec2 advP = vec2(uv.x, uv.y - u * 2.0);

  // 1. Evaluate PURE SMOOTH 5-Terrace Cascading Vertical Tahitian Nacre Sculptural Heightfield
  float creviceAO, ribbonCoord, flankFactor;
  float h0 = evalCascadingNacreHeight(uv, uPhase, creviceAO, ribbonCoord, flankFactor);
  float eps = 1.6 / uRes.x;
  float aoX, rcX, ffX, aoY, rcY, ffY;
  float hx = evalCascadingNacreHeight(uv + vec2(eps, 0.0), uPhase, aoX, rcX, ffX);
  float hy = evalCascadingNacreHeight(uv + vec2(0.0, eps), uPhase, aoY, rcY, ffY);

  // 2. Evaluate 100% ANALYTICAL Sculpted Beveled 24k Champagne-Gold Lip Ribbons (Locked to Terrace 0 & 1!)
  vec2 curvePerpN;
  vec4 goldInfo = evalUnifiedGoldLips(uv, uPhase, curvePerpN);
  float goldMask = goldInfo.x;
  float goldU    = goldInfo.y;
  float grooveAO = goldInfo.z;
  float barScale = goldInfo.w;

  // 3. Smooth Organic Aragonite Nacre Cloud + Liquid-Smooth Longitudinal Silk Luster (ZERO choppy fur!)
  float nacreCloud1 = pgrad(advP * 2.0 + vec2(0.7, 1.4), vec2(4.0, 4.0));
  float nacreCloud2 = pgrad(advP * 5.0 + vec2(3.1, 2.2) + vec2(nacreCloud1 * 0.38), vec2(10.0, 10.0));

  // Ultra-long liquid silk-nacre brushed sheen following the EXACT curved ribbon coordinate (24:1 liquid continuity!)
  // Integer advP.y multipliers (4.0 & 8.0) on periods (8.0 & 16.0) -> bit-exact SSIM == 1.0!
  float silkFlow1 = pgrad(vec2(ribbonCoord * 96.0, advP.y * 4.0), vec2(192.0, 8.0));
  float silkFlow2 = pgrad(vec2(ribbonCoord * 220.0 + silkFlow1 * 0.25, advP.y * 8.0), vec2(440.0, 16.0));
  float liquidSilk = silkFlow1 * 0.60 + silkFlow2 * 0.40;

  // Base smooth sculpted surface normal (poreless liquid Tahitian pearl glass!)
  vec2 dH = vec2(-(hx - h0) / eps, -(hy - h0) / eps);
  vec3 Nbase = normalize(vec3(dH * 1.15, 1.0));
  vec3 V = normalize(vec3(-uv * 0.22, 1.0));

  // Balanced Haute-Joaillerie Nocturnal Studio Lights (consistent sculptural luminance across ALL 4/4 frames!)
  vec3 Lkey = normalize(vec3(0.56 + 0.16 * cos(uPhase), 0.44 + 0.18 * sin(uPhase), 0.66));
  vec3 Lrim = normalize(vec3(-0.64, -0.28, 0.70));
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);

  // Specular-gated liquid silk micro-sheen (ONLY active on curved illuminated ribbon domes — ZERO dark-valley stipple!)
  float specGate = clamp(pow(max(dot(Nbase, Hkey), 0.0), 6.0) + pow(max(dot(Nbase, Hrim), 0.0), 6.0), 0.0, 1.0);
  float silkNormalAmp = 0.034 * flankFactor * (0.20 + 0.80 * specGate);
  vec3 Nnacre = normalize(vec3(dH * 1.15 + vec2(liquidSilk * silkNormalAmp, 0.0), 1.0));
  vec3 Rnacre = reflect(-V, Nnacre);
  float NdotV = max(dot(Nnacre, V), 0.001);

  float diffKey = max(dot(Nnacre, Lkey), 0.0);
  float diffRim = max(dot(Nnacre, Lrim), 0.0);

  // Sculptural AO: dark velvety crevice shadows tucked neatly under each overlapping silk-nacre terrace lip!
  float terraceAO = creviceAO * mix(0.62, 1.08, smoothstep(0.0, 0.26, h0));

  // Deep glossy poreless Tahitian Black-Pearl obsidian body (rich midnight charcoal-obsidian -> liquid gunmetal!)
  vec3 obsidianDeep  = vec3(0.005, 0.007, 0.012);
  vec3 tahitianMid   = vec3(0.056, 0.064, 0.082);
  vec3 baseBody = mix(obsidianDeep, tahitianMid, smoothstep(0.18, 0.96, terraceAO * (0.35 + 0.65 * diffKey) * mix(0.32, 1.0, flankFactor)));

  // 4. SINGLE-ORDER PHYSICAL THIN-FILM INTERFERENCE IRIDESCENCE (Restrained Haute-Joaillerie Tahitian Orient!)
  // Smooth ~135nm optical thickness sweep across cascading terrace domes -> peacock-emerald / aubergine / silver-pearl!
  float filmThickNm = 516.0 + 48.0 * nacreCloud1 + 24.0 * nacreCloud2 + h0 * 145.0 + liquidSilk * 6.0;
  vec3 thinFilm = evalTahitianThinFilm(NdotV, filmThickNm);

  float fresnel    = 0.052 + 0.948 * pow(1.0 - NdotV, 3.8);
  float specOrient = pow(max(dot(Nnacre, Hkey), 0.0), 14.0) * 0.96 + pow(max(dot(Nnacre, Hrim), 0.0), 12.0) * 0.62;
  float specCrisp  = pow(max(dot(Nnacre, Hkey), 0.0), 96.0) * 0.98 + pow(max(dot(Nnacre, Hrim), 0.0), 64.0) * 0.48;
  vec3 envNacre = sampleTahitianEnv(Rnacre, uPhase);

  // Serene, poreless dark liquid Tahitian obsidian central corridor (~62% vertical copy-space!)
  // Whisper-soft upward-gliding moonstone-peacock aurora luster keeps center alive yet <= 0.14 linear luma!
  float centerAurora = (0.5 + 0.5 * sin(-uv.y * PI + uPhase + nacreCloud1 * 1.4)) * (1.0 - flankFactor);
  vec3 centerSanctuaryGlow = thinFilm * (0.022 + 0.026 * centerAurora) * exp(-uv.x * uv.x * 12.0);

  // Outer cascading sculpted ribbons: lush museum-grade thin-film nacre orient & silky sheen!
  float silkMod = 0.88 + 0.24 * (0.5 + 0.5 * liquidSilk) * specGate;

  vec3 nacreCol = baseBody * (0.24 + 0.76 * diffKey + 0.34 * diffRim) * terraceAO + centerSanctuaryGlow;
  // Vivid thin-film spectral orient blooming strictly on sculpted flanking ribbon shoulders (zero dark-valley noise!)
  nacreCol += thinFilm * (0.05 + 0.88 * specOrient + 0.34 * pow(1.0 - NdotV, 2.0)) * flankFactor * terraceAO * 0.62 * silkMod;
  // Crisp liquid silver-pearl studio reflection dome tinted by thin-film interference!
  nacreCol += envNacre * mix(vec3(0.86, 0.90, 0.96), thinFilm * 1.28, 0.56) * (0.10 + 0.78 * fresnel) * mix(0.14, 1.0, flankFactor) * terraceAO;
  // Silky convex terrace specular crest highlights (pure liquid glass sheen — ZERO sand-grain stipple!)
  nacreCol += mix(vec3(1.14, 1.16, 1.22), thinFilm * 1.32, 0.42) * specCrisp * 0.64 * flankFactor * terraceAO * silkMod;

  // Apply crisp analytical dark jewelry-inlay channel AO flanking both unified champagne-gold lips
  nacreCol *= grooveAO;

  // 5. 100% ANALYTICAL Multi-Facet 45-deg Chamfered 24k Champagne-Gold Couture Lip Ribbons!
  // Zero finite-diff aliasing, longitudinal 2px satin CNC brushing running smoothly along the curved lip!
  float absGU = abs(goldU);
  float sgnGU = (goldU >= 0.0) ? 1.0 : -1.0;
  float bevelMag = sgnGU * mix(absGU * 0.20, 0.88, smoothstep(0.52, 0.95, absGU)) * mix(0.82, 1.0, barScale);

  float goldBrush1 = pgrad(vec2(goldU * 5.0 * barScale, advP.y * 16.0), vec2(10.0, 32.0));
  float goldBrush2 = pgrad(vec2(goldU * 11.0 * barScale, advP.y * 36.0), vec2(22.0, 72.0));
  float brushGrain = (goldBrush1 * 0.62 + goldBrush2 * 0.38) * (1.0 - smoothstep(0.56, 0.90, absGU));

  vec3 Ngold = normalize(vec3(curvePerpN * (bevelMag + brushGrain * 0.072), 1.0));
  vec3 Rgold = reflect(-V, Ngold);
  vec3 envGold = sampleChampagneGoldEnv(Rgold, uv.y, uPhase);
  vec3 goldF0 = vec3(0.94, 0.78, 0.50);
  vec3 Fgold = goldF0 + (1.0 - goldF0) * pow(1.0 - max(dot(Ngold, V), 0.0), 5.0);
  float seatAO = 0.78 + 0.22 * (1.0 - smoothstep(0.72, 1.0, absGU));
  vec3 goldCol = envGold * Fgold * seatAO * (0.88 + 0.12 * brushGrain);

  vec3 col = mix(nacreCol, goldCol, goldMask);

  // Subtle dark nocturnal edge framing vignette (keeps outer iridescent terraces & gold lips luminous!)
  float vig = 1.0 - smoothstep(0.76, 1.48, length(uv * vec2(1.08, 0.84)));
  col *= mix(0.76, 1.0, vig);

  // ACES Filmic tone mapping + sRGB + deterministic triangular +/-1.25/255 anti-banding dither
  col = acesFilm(col * 0.98);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  float d1 = hash12(px + vec2(0.41, 0.83));
  float d2 = hash12(px + vec2(13.27, 7.19));
  col += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SCENE_META = {
  id: 'n14_02',
  filename: 'Luxury iridescent mother of pearl nacre silk waves vertical 4K loop.mp4',
  width: 2160,
  height: 3840,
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

  const proofDir = path.join(STUDIO_DIR, 'renders', 'NonAI_014_drop1_proofs');

  if (stillIdx >= 0) {
    const stillOut = outArg || path.join(proofDir, 'n14_02_iridescent_mother_of_pearl_vertical_4k_still.png');
    const stripOut = stripArg || path.join(proofDir, 'n14_02_iridescent_mother_of_pearl_vertical_motion_strip_2x2.png');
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
    const cropOut = path.join(proofDir, 'n14_02_iridescent_mother_of_pearl_vertical_crop100.png');
    // Crop framing poreless dark central sanctuary + unified beveled champagne-gold lips + cascading iridescent Tahitian ribbons!
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', stillOut,
      '-vf', 'crop=960:960:1140:1440',
      cropOut,
    ]);
    console.log(JSON.stringify({ ...res, cropOut }, null, 2));
    return;
  }

  const batchDir = getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = outArg || path.join(batchDir, SCENE_META.filename);
  const firstPng = firstFrameArg || path.join(proofDir, 'n14_02_f000.png');
  const loopPng = loopCheckArg || path.join(proofDir, 'n14_02_f240.png');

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
        console.log(`[n14_02] ${f}/${total} frames (${elapsedSec.toFixed(1)}s)`);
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
