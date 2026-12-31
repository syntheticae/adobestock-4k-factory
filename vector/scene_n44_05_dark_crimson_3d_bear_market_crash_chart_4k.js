import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Official Seed Archetype — arch_bear_market_crash_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Dark Crimson 3D Bear Market Crash Downward Arrow & Risk Candlestick Telemetry (Pure Analytic WebGL2 3D, Zero Flat 2D Cards):
//   R2 Seed Master Calibration Polish:
//   1) Unified continuous 2D arrow SDF (sdArrowUnified) + exact tapered 3D beveled prism slab-march (tight local-depth slab +
//      10-step trace + 2-step bisection -> razor-sharp chiseled 3D wedge arrowhead apex, zero protruding elbow tabs, zero notch stub).
//   2) True PBR smoked ruby-crystal & dark anodized crimson-metal shading: reflection-space studio softbox bands + dark obsidian
//      negative fill on extruded side walls (zero matte salmon-pink!), Schlick Fresnel (F0=0.12), razor-crisp chamfer specular glints,
//      and a single unbroken slender incandescent ruby-coral inner filament tapering to a fine needle at the arrowhead apex.
//   3) 3D cylindrical brushed metallic candlestick wicks (obsidian-silver / ruby-steel), smoked obsidian-titanium bounce candles,
//      machined specular top-bevels on candlesticks & dark-garnet volume bars, aligned arrowhead-to-reticle plumb focal pin, and
//      gentle obsidian-crimson atmospheric perspective haze + optical softening toward the far upper-left chart tail.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

const float CANDLE_PITCH  = 0.50;
const float CANDLE_HALF_W = 0.068;
const float CANDLE_HALF_D = 0.068;
const float CANDLE_Z      = 0.42;
const float BG_CANDLE_Z   = -1.05;

const float VOL_PITCH     = 0.25;
const float VOL_HALF_W    = 0.042;
const float VOL_HALF_D    = 0.042;
const float VOL_Z         = 1.02;

const float ARROW_Z       = 1.68;
const float ARROW_HALF_D  = 0.068; // Sleek architectural 1:1 machined bar depth (tapers cleanly to 0.007 at spearhead apex!)
const float RIBBON_HALF_W = 0.066;

struct CrashPath {
  vec2 p0, p1, p2, p3, p4, p5, neck, tip;
  vec2 dir, perp;
  vec2 headN1, headN2;
};

// GLSL ES 3.00 strict descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float sq(float x) { return x * x; }
float cb(float x) { return x * x * x; }

// Strict ACES Filmic + highlight clip guard (< 0.05% clip252) + +-1.25/255 TPDF dither (CAMBI <= 0.1)
vec3 crimsonTonemap(vec3 linCol, vec2 px) {
  vec3 mapped = acesFilm(max(linCol, vec3(0.0)) * 1.08);
  vec3 col = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.910) {
    float x = (peak - 0.910) / 0.13;
    float comp = 0.910 + 0.054 * (x / (1.0 + x * 0.72));
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(19.7, 43.1));
  float n2 = hash12(px + vec2(83.3, 29.9));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.968));
}

CrashPath buildCrashPath(float phase) {
  CrashPath cp;
  cp.p0 = vec2(-22.00, 4.42 + 0.08 * sin(phase - 0.10));
  cp.p1 = vec2( -5.05, 2.54 + 0.16 * sin(phase - 0.90) + 0.042 * cos(phase * 3.0));
  cp.p2 = vec2( -2.82, 1.48 + 0.19 * sin(phase - 1.70) + 0.048 * sin(phase * 3.0 + 0.55));
  cp.p3 = vec2( -1.52, 1.92 + 0.18 * sin(phase - 2.45) + 0.044 * cos(phase * 3.0 + 1.15));
  cp.p4 = vec2( -0.15, 0.92 + 0.17 * sin(phase - 3.30) + 0.042 * sin(phase * 3.0 + 1.95));
  cp.p5 = vec2(  0.60, 1.18 + 0.15 * sin(phase - 4.05) + 0.036 * cos(phase * 3.0 + 2.65));

  // Plunges cleanly down toward the exact center of the machined 4-tick obsidian floor reticle!
  vec2 baseTip = vec2(2.42, 0.185);
  vec2 baseDir = normalize(baseTip - cp.p5);
  float surgeShift = 0.23 * sin(phase - 4.90) + 0.050 * sin(phase * 3.0 - 0.85);
  cp.tip = baseTip + baseDir * surgeShift;
  cp.tip.y = max(cp.tip.y, 0.095);

  cp.dir  = normalize(cp.tip - cp.p5);
  cp.perp = vec2(-cp.dir.y, cp.dir.x);
  // Terminates deep inside the solid arrowhead core (0.36 from tip vs 0.49 barb notch) -> ZERO rounded cap stub at notch!
  cp.neck = cp.tip - cp.dir * 0.36;
  cp.headN1 = normalize(vec2(-0.315, 0.70));
  cp.headN2 = normalize(vec2( 0.315, -(0.70 - 0.49)));
  return cp;
}

float crashRoofY(float x, CrashPath cp) {
  if (x <= cp.p1.x) return mix(cp.p0.y, cp.p1.y, clamp((x - cp.p0.x) / max(cp.p1.x - cp.p0.x, 1e-4), 0.0, 1.0));
  if (x <= cp.p2.x) return mix(cp.p1.y, cp.p2.y, clamp((x - cp.p1.x) / max(cp.p2.x - cp.p1.x, 1e-4), 0.0, 1.0));
  if (x <= cp.p3.x) return mix(cp.p2.y, cp.p3.y, clamp((x - cp.p2.x) / max(cp.p3.x - cp.p2.x, 1e-4), 0.0, 1.0));
  if (x <= cp.p4.x) return mix(cp.p3.y, cp.p4.y, clamp((x - cp.p3.x) / max(cp.p4.x - cp.p3.x, 1e-4), 0.0, 1.0));
  if (x <= cp.p5.x) return mix(cp.p4.y, cp.p5.y, clamp((x - cp.p4.x) / max(cp.p5.x - cp.p4.x, 1e-4), 0.0, 1.0));
  return mix(cp.p5.y, cp.tip.y, clamp((x - cp.p5.x) / max(cp.tip.x - cp.p5.x, 1e-4), 0.0, 1.0));
}

float sdSegSq(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  vec2 d = pa - ba * h;
  return dot(d, d);
}

// Exact Euclidean 2D SDF for razor-sharp swept-back chevron arrowhead (zero centerline seam, needle apex at A = (0,0)!)
float sdSweptArrowHead(vec2 p, CrashPath cp) {
  vec2 q0 = p - cp.tip;
  float u = -dot(q0, cp.dir);
  float v = abs(dot(q0, cp.perp));
  vec2 q = vec2(u, v);

  const vec2 A = vec2(0.0, 0.0);
  const vec2 B = vec2(0.70, 0.315);
  const vec2 C = vec2(0.49, 0.0);

  float dEdge = sqrt(min(sdSegSq(q, A, B), sdSegSq(q, B, C)));
  bool inside = (dot(q, cp.headN1) < 0.0) && (dot(q - C, cp.headN2) < 0.0);
  return inside ? -dEdge : dEdge;
}

// ONE unified continuous 2D arrow SDF + continuous unbroken spine distance (p0 -> ... -> p5 -> tip, ZERO pill stub at notch!)
void sdArrowUnified(vec2 p, CrashPath cp, out float d2, out float dSpine) {
  float shaftSq = sdSegSq(p, cp.p0, cp.p1);
  shaftSq = min(shaftSq, sdSegSq(p, cp.p1, cp.p2));
  shaftSq = min(shaftSq, sdSegSq(p, cp.p2, cp.p3));
  shaftSq = min(shaftSq, sdSegSq(p, cp.p3, cp.p4));
  shaftSq = min(shaftSq, sdSegSq(p, cp.p4, cp.p5));

  // Unbroken spine extends cleanly from p5 all the way to the razor-sharp apex tip!
  float spineSq = min(shaftSq, sdSegSq(p, cp.p5, cp.tip));
  dSpine = sqrt(spineSq);

  // Solid shaft body terminates deep inside the arrowhead core at cp.neck (no cap poking out at barb notch!)
  float ribSeg = sqrt(min(shaftSq, sdSegSq(p, cp.p5, cp.neck)));
  float xNorm  = clamp((p.x + 7.20) / max(cp.tip.x + 7.20, 1.0), 0.0, 1.0);
  float ribW   = RIBBON_HALF_W * (0.76 + 0.30 * smoothstep(0.10, 0.88, xNorm));
  float dRib   = ribSeg - ribW;

  if (p.x > cp.p5.x + 0.30) {
    float dHead = sdSweptArrowHead(p, cp);
    d2 = min(dRib, dHead);
    return;
  }
  d2 = dRib;
}

// Smoothly tapered 3D blade half-depth: full sleek machined bar (0.068) on shaft -> razor-sharp chiseled wedge (0.007) at tip!
float arrowHalfDepthAt(vec2 pxy, float d2, CrashPath cp) {
  float uTip  = max(0.0, -dot(pxy - cp.tip, cp.dir));
  float taper = mix(0.10, 1.0, smoothstep(0.0, 0.64, uTip));
  float u = max(-d2, 0.0) * 7.2;
  float crown = 0.028 * (u / (1.0 + u * 0.55));
  return (ARROW_HALF_D + crown) * taper;
}

// Unified true 3D extruded & chiseled-bevel arrow SDF (zero disjoint segments, razor-sharp 3D tapered spearhead apex!)
float sdArrow3D(vec3 p, CrashPath cp) {
  float d2, dSpine;
  sdArrowUnified(p.xy, cp, d2, dSpine);
  float uTip  = max(0.0, -dot(p.xy - cp.tip, cp.dir));
  float taper = mix(0.10, 1.0, smoothstep(0.0, 0.64, uTip));
  float halfD = arrowHalfDepthAt(p.xy, d2, cp);
  float rBev  = 0.015 * taper;
  vec2 q = vec2(d2 + rBev, abs(p.z - ARROW_Z) - halfD + rBev);
  return min(max(q.x, q.y), 0.0) + length(max(q, vec2(0.0))) - rBev;
}

// Exact 3-tap analytical gradient normal of unified 3D arrow SDF
vec3 calcArrowNormal(vec3 p, float d0, CrashPath cp) {
  const float e = 0.0022;
  return normalize(vec3(
    sdArrow3D(p + vec3(e, 0.0, 0.0), cp) - d0,
    sdArrow3D(p + vec3(0.0, e, 0.0), cp) - d0,
    sdArrow3D(p + vec3(0.0, 0.0, e), cp) - d0
  ));
}

// Reflection-space broadcast studio softbox & dark negative-fill IBL for PBR ruby-crystal & anodized crimson metal!
vec3 sampleCrimsonStudioEnv(vec3 R) {
  // Tight directional studio softbox strip -> razor-crisp metallic/crystal catchlights ONLY on beveled ridges (never broad salmon wash!)
  float softboxTop  = exp(-sq((R.y - 0.68) * 6.4)) * exp(-sq((R.x - 0.22) * 3.8));
  // Grazing left-front crimson rim light strip
  float rimStrip    = exp(-sq((R.x + 0.64) * 3.6)) * exp(-sq((R.y - 0.14) * 2.8));
  // Subtle lower floor crimson bounce
  float floorBounce = exp(-sq((R.y + 0.68) * 3.2)) * 0.18;
  // Strong dark obsidian negative fill drives rich dark anodized oxblood depth into flat extruded side walls!
  float negFill = 1.0 - 0.74 * exp(-sq((R.y - 0.08) * 2.4));

  vec3 darkAnodized = vec3(0.014, 0.0008, 0.0028);
  vec3 rubySheen    = vec3(0.560, 0.0120, 0.0360);
  vec3 specWhite    = vec3(2.450, 0.6200, 0.4400);

  return darkAnodized * negFill
       + rubySheen * (rimStrip * 0.85 + floorBounce) * negFill
       + specWhite * (softboxTop * 1.10);
}

bool intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN) {
  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  tFar  = min(min(tBig.x, tBig.y), tBig.z);
  if (tFar < max(tNear, 0.0)) return false;

  if (tSmall.x > tSmall.y && tSmall.x > tSmall.z) {
    hitN = vec3(-sign(rd.x), 0.0, 0.0);
  } else if (tSmall.y > tSmall.z) {
    hitN = vec3(0.0, -sign(rd.y), 0.0);
  } else {
    hitN = vec3(0.0, 0.0, -sign(rd.z));
  }
  return true;
}

void candleOHLC(float k, float xC, float phase, out float yLow, out float yBot, out float yTop, out float yHigh, out float isBounce) {
  float h1 = hash12(vec2(k * 1.37 + 11.3, 7.91));
  float h2 = hash12(vec2(k * 2.13 + 3.17, 19.43));
  float h3 = hash12(vec2(k * 0.79 + 29.1, 5.27));

  float normX = clamp((xC + 6.80) / 9.10, 0.0, 1.0);
  float envCenter = mix(2.26, 0.34, normX * (0.90 + 0.10 * normX));

  float wave = 0.24 * sin(xC * 0.92 - phase + 0.35)
             + 0.095 * cos(xC * 1.80 + phase * 3.0 - 0.85);

  isBounce = (h3 > 0.78) ? 1.0 : 0.0;
  float bodyH = mix(0.34 + 0.64 * h1, 0.20 + 0.28 * h1, isBounce) * mix(1.16, 0.60, normX);

  float midY = max(0.16 + bodyH * 0.50, envCenter + wave * (1.0 - 0.42 * normX) + (h2 - 0.5) * 0.32);
  float maxAllowedTop = mix(2.92, 0.88, smoothstep(-1.45, 0.75, xC));
  yTop = min(midY + bodyH * 0.5, maxAllowedTop);
  yBot = max(0.06, yTop - bodyH);

  float wUp = (0.12 + 0.34 * h2) * mix(1.14, 0.54, normX);
  float wDn = (0.12 + 0.28 * (1.0 - h1)) * mix(1.06, 0.58, normX);
  yHigh = min(yTop + wUp, maxAllowedTop + 0.16);
  yLow  = max(0.008, yBot - wDn);
}

float volumeHeightAt(float k, float xC, float phase) {
  float h1 = hash12(vec2(k * 1.71 + 4.3, 13.7));
  float crashBurst = exp(-sq((xC + 2.75) * 0.85)) * 0.22
                   + exp(-sq((xC + 0.12) * 0.88)) * 0.25
                   + exp(-sq((xC - 1.25) * 1.05)) * 0.18;
  float pulse = 0.048 * sin(xC * 1.45 - phase) + 0.025 * cos(xC * 2.55 + phase * 3.0);
  // Tapers cleanly before the plunging arrowhead apex (x > 1.75) so zero stray bars poke behind the needle tip!
  float fadeEnds = smoothstep(-7.4, -4.8, xC) * smoothDown(1.15, 1.75, xC);
  return max(0.0, (0.045 + 0.130 * h1 + crashBurst + pulse) * fadeEnds);
}

// Precomputed single-column 3D candlestick tracer with machined specular top-bevels & 3D brushed metallic cylindrical wicks!
vec4 traceSingleCandle3D(vec3 ro, vec3 rd, float xC, float yLow, float yBot, float yTop, float yHigh, float isBounce) {
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float hit = 0.0;

  vec3 bMin = vec3(xC - CANDLE_HALF_W, yBot, CANDLE_Z - CANDLE_HALF_D);
  vec3 bMax = vec3(xC + CANDLE_HALF_W, yTop, CANDLE_Z + CANDLE_HALF_D);
  float tN, tF;
  vec3 nrm;
  if (intersectBox(ro, rd, bMin, bMax, tN, tF, nrm) && tN > 0.0005) {
    bestT = tN;
    hit = 1.0;

    vec3 hp = ro + rd * tN;
    vec3 loc = hp - vec3(xC, 0.0, CANDLE_Z);
    float yNorm = clamp((hp.y - yBot) / max(yTop - yBot, 0.01), 0.0, 1.0);
    float thickness = clamp((tF - tN) / (CANDLE_HALF_W * 2.2), 0.0, 1.4);

    float dxEdge = CANDLE_HALF_W - abs(loc.x);
    float dzEdge = CANDLE_HALF_D - abs(loc.z);
    float dyTop  = yTop - hp.y;
    float dyBot  = hp.y - yBot;
    float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                   : ((abs(nrm.z) > 0.5) ? min(dxEdge, min(dyTop, dyBot))
                                         : min(dzEdge, min(dyTop, dyBot)));
    float rimBevel = smoothDown(0.0006, 0.0115, edgeDist);
    float capLip   = max(smoothDown(0.0, 0.018, dyTop), smoothDown(0.0, 0.018, dyBot) * 0.78);

    float tickFrac = abs(fract(hp.y * 9.0) - 0.5);
    float internalTick = smoothDown(0.015, 0.052, tickFrac) * 0.14 * (1.0 - abs(nrm.y));

    // Smoked Ruby-Crimson glass bearish candles vs Dark Smoked Obsidian-Titanium counter-bounce candles (no flat milky grey!)
    vec3 deepCol = mix(vec3(0.055, 0.0015, 0.006), vec3(0.014, 0.012, 0.020), isBounce);
    vec3 midCol  = mix(vec3(0.480, 0.0100, 0.032), vec3(0.072, 0.058, 0.082), isBounce);
    vec3 hiCol   = mix(vec3(1.080, 0.0380, 0.072), vec3(0.210, 0.165, 0.215), isBounce);
    vec3 rimCol  = mix(vec3(2.200, 0.3000, 0.240), vec3(1.150, 0.880, 0.960), isBounce);

    vec3 bodyCol = mix(deepCol, midCol, smoothstep(0.0, 0.58, yNorm));
    bodyCol = mix(bodyCol, hiCol, smoothstep(0.52, 1.0, yNorm));

    float coreC = 1.0 - clamp(abs(loc.x) / CANDLE_HALF_W, 0.0, 1.0);
    bodyCol *= (0.62 + 0.36 * exp(-thickness * 0.88) + 0.14 * coreC * coreC);

    if (nrm.y > 0.5) {
      // Machined directional specular top cap + razor-sharp corner catchlight
      float capSpec = exp(-sq((loc.x - loc.z * 0.65 - 0.018) / 0.036));
      float capTilt = 0.72 + 0.32 * smoothstep(-CANDLE_HALF_W, CANDLE_HALF_W, loc.x + loc.z * 0.5);
      bestCol = hiCol * 1.18 * capTilt + rimCol * (rimBevel * 0.62 + capSpec * 0.38);
    } else if (nrm.z > 0.5) {
      float faceGrad = 0.82 + 0.22 * smoothstep(-CANDLE_HALF_W, CANDLE_HALF_W, loc.x);
      bestCol = bodyCol * 1.08 * faceGrad + hiCol * (capLip * 0.44 + internalTick * 0.26) + rimCol * (rimBevel * 0.40);
    } else {
      float sideGrad = 0.28 + 0.24 * smoothstep(-CANDLE_HALF_D, CANDLE_HALF_D, loc.z);
      bestCol = bodyCol * vec3(0.76, 0.64, 0.84) * sideGrad + midCol * (capLip * 0.32 + internalTick * 0.20) + rimCol * (rimBevel * 0.30);
    }
  }

  // Crisp 3D Cylindrical Brushed Metallic Rod Wicks (dark steel-garnet core + bright specular edge ridge — ZERO flat grey!)
  const float wickHW = 0.0110;
  vec3 wMin = vec3(xC - wickHW, yLow,  CANDLE_Z - wickHW);
  vec3 wMax = vec3(xC + wickHW, yHigh, CANDLE_Z + wickHW);
  if (intersectBox(ro, rd, wMin, wMax, tN, tF, nrm) && tN > 0.0005 && tN < bestT) {
    hit = 1.0;
    vec3 hp = ro + rd * tN;
    float uW = clamp((hp.x - xC) / wickHW, -1.0, 1.0);
    float specStreak = exp(-sq((uW - 0.36) / 0.28));
    float rimBack    = exp(-sq((uW + 0.72) / 0.24)) * 0.32;
    float wFade = smoothstep(yLow - 0.01, yLow + 0.045, hp.y) * smoothDown(yHigh - 0.045, yHigh + 0.01, hp.y);
    float endCap = max(smoothDown(0.0, 0.014, yHigh - hp.y), smoothDown(0.0, 0.014, hp.y - yLow));

    vec3 rodDark = mix(vec3(0.085, 0.012, 0.022), vec3(0.042, 0.038, 0.055), isBounce);
    vec3 rodMid  = mix(vec3(0.460, 0.042, 0.068), vec3(0.240, 0.210, 0.265), isBounce);
    vec3 rodSpec = mix(vec3(1.950, 0.480, 0.380), vec3(1.420, 1.240, 1.360), isBounce);

    vec3 wickCol = mix(rodDark, rodMid, 0.32 + 0.48 * wFade) + rodSpec * (specStreak * 0.92 + rimBack + endCap * 0.55);
    bestCol = wickCol;
  }

  return vec4(bestCol, hit);
}

// Precomputed single-column 3D volume bar tracer with machined dark-garnet glass & bright directional top-bevel catchlights!
vec4 traceSingleVolumeBar3D(vec3 ro, vec3 rd, float xC, float h) {
  vec3 bMin = vec3(xC - VOL_HALF_W, 0.0, VOL_Z - VOL_HALF_D);
  vec3 bMax = vec3(xC + VOL_HALF_W, h,   VOL_Z + VOL_HALF_D);
  float tN, tF;
  vec3 nrm;
  if (!intersectBox(ro, rd, bMin, bMax, tN, tF, nrm) || tN <= 0.0005) return vec4(0.0);

  vec3 hp = ro + rd * tN;
  vec3 loc = hp - vec3(xC, 0.0, VOL_Z);
  float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);
  float dxEdge = VOL_HALF_W - abs(loc.x);
  float dzEdge = VOL_HALF_D - abs(loc.z);
  float dyTop  = h - hp.y;
  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, dyTop) : min(dzEdge, dyTop));
  float rimBevel = smoothDown(0.0005, 0.0085, edgeDist);
  float topRim   = smoothDown(0.0, 0.015, dyTop);

  vec3 vBot = vec3(0.032, 0.001, 0.005);
  vec3 vTop = vec3(0.420, 0.012, 0.034);
  vec3 vCol = mix(vBot, vTop, smoothstep(0.0, 1.0, yNorm));
  vec3 vSpec = vec3(1.85, 0.24, 0.20);

  vec3 shaded;
  if (nrm.y > 0.5) {
    // Solid machined beveled ruby-glass top cap with directional specular gradient (zero hollow-ring look!)
    float capTilt = 0.72 + 0.44 * smoothstep(-VOL_HALF_W, VOL_HALF_W, loc.x - loc.z * 0.6);
    float capSpec = exp(-sq((loc.x - loc.z * 0.5 - 0.010) / 0.026));
    shaded = vec3(0.74, 0.026, 0.058) * capTilt + vSpec * (rimBevel * 0.30 + capSpec * 0.42);
  } else if (nrm.z > 0.5) {
    float fGrad = 0.76 + 0.28 * smoothstep(-VOL_HALF_W, VOL_HALF_W, loc.x);
    shaded = vCol * fGrad + vSpec * (topRim * 0.38 + rimBevel * 0.24);
  } else {
    shaded = vCol * 0.30 + vSpec * (topRim * 0.24 + rimBevel * 0.18);
  }
  return vec4(shaded, 1.0);
}

// Unified Exact 3D Tapered-Slab Arrow Tracer + Cinema PBR Ruby-Crystal & Dark Anodized Crimson Metal Shading!
// Full conservative maxSlabH + safe Lipschitz sphere-trace (14 steps + 2 bisections) -> razor-sharp artifact-free apex!
vec4 traceHeroArrow3D(vec3 ro, vec3 rd, CrashPath cp, float uLoop, float focusDist, float pxWArrow, vec3 atmoFogCol) {
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);
  const float maxSlabH = ARROW_HALF_D + 0.036;
  float tz0 = (ARROW_Z - maxSlabH - ro.z) * invDz;
  float tz1 = (ARROW_Z + maxSlabH - ro.z) * invDz;
  float tEnter = max(min(tz0, tz1), 0.001);
  float tExit  = max(tz0, tz1);
  if (tExit < tEnter) return vec4(0.0);

  float t = tEnter;
  float tPrev = tEnter;
  float hitT = -1.0;
  float hitD = 0.0;
  float minD = 1e9;
  float tBest = tEnter;

  // Exact Lipschitz-safe sphere-trace across thin 0.21-unit slab (ZERO forced step-over at razor-sharp tapered tip!)
  for (int i = 0; i < 14; i++) {
    vec3 p = ro + rd * t;
    float d = sdArrow3D(p, cp);
    if (d < minD) { minD = d; tBest = t; }
    if (d < 0.0009) {
      if (i > 0 && d < 0.0) {
        float a = tPrev;
        float b = t;
        for (int bi = 0; bi < 2; bi++) {
          float m = 0.5 * (a + b);
          float dm = sdArrow3D(ro + rd * m, cp);
          if (dm < 0.0) { b = m; d = dm; } else { a = m; }
        }
        hitT = b;
        hitD = d;
      } else {
        hitT = t;
        hitD = d;
      }
      break;
    }
    tPrev = t;
    t += d * 0.84;
    if (t > tExit) break;
  }

  // Distance-coupled telephoto optical softening toward the far upper-left chart tail (x < -1.5)
  float arrowCoc = smoothstep(0.65, 3.80, abs(tBest - focusDist));
  float aaW = max(pxWArrow * 1.15, arrowCoc * 0.017);
  float cov = (hitT > 0.0) ? 1.0 : smoothDown(0.0, aaW, minD);
  if (cov <= 0.003) return vec4(0.0);

  float tShade = (hitT > 0.0) ? hitT : tBest;
  float d0     = (hitT > 0.0) ? hitD : minD;
  vec3 hp = ro + rd * tShade;
  vec3 N  = calcArrowNormal(hp, d0, cp);
  vec3 V  = -rd;
  vec3 R  = reflect(-V, N);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float omNdv = 1.0 - ndv;
  // Physical Schlick Fresnel (F0 = 0.12 for smoked ruby-glass / dark anodized crimson metal!)
  float fres = 0.12 + 0.88 * sq(sq(omNdv)) * omNdv;

  float d2, dSpine;
  sdArrowUnified(hp.xy, cp, d2, dSpine);
  float sVis = clamp((hp.x + 7.80) / max(cp.tip.x + 7.80, 1.0), 0.0, 1.0);

  // Studio 3-point specular & directional lighting + reflection-space softbox IBL
  vec3 Lkey = normalize(vec3(0.38, 0.86, 0.34));
  vec3 Lrim = normalize(vec3(-0.66, 0.30, 0.69));
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);

  float diffKey   = clamp(dot(N, Lkey), 0.0, 1.0);
  float ndhK      = clamp(dot(N, Hkey), 0.0, 1.0);
  float ndhK4     = sq(sq(ndhK));
  float ndhK8     = sq(ndhK4);
  float specMed   = ndhK8 * ndhK8 * ndhK8;        // pow(24) crisp chamfer sheen
  float specSharp = sq(ndhK8 * ndhK8 * ndhK8);    // pow(48) razor-crisp metallic/glass catchlight
  float ndhR      = clamp(dot(N, Hrim), 0.0, 1.0);
  float specRim   = sq(sq(sq(ndhR))) * sq(ndhR);  // pow(18)

  vec3 envRefl = sampleCrimsonStudioEnv(R);

  // Unidirectional 1x incandescent plasma crash surge racing unmistakably across f0 -> f60 -> f120 -> f180!
  float dSurge1 = fract(sVis - (uLoop + 0.14) + 0.5) - 0.5;
  float surge1  = exp(-sq(dSurge1 / 0.105));
  float dSurge3 = fract(sVis * 1.5 - uLoop * 3.0 + 0.5) - 0.5;
  float surge3  = exp(-sq(dSurge3 / 0.120)) * 0.24;
  float tipHeat = smoothstep(0.88, 1.0, sVis);

  // Separate front ruby-crystal face vs extruded dark anodized crimson-metal side walls & narrow 3D chamfer bevels!
  float frontMask  = smoothstep(0.42, 0.84, abs(N.z));
  float bevelRidge = smoothstep(0.16, 0.74, length(N.xy)) * smoothstep(0.16, 0.88, abs(N.z));
  float sideUnder  = smoothstep(0.15, 0.78, -N.y);
  float sideTop    = smoothstep(0.22, 0.82,  N.y);

  // 1) Extruded 3D Side-Wall Shading: Deep Dark Anodized Oxblood-Obsidian Metal (ZERO matte salmon-pink!)
  vec3 oxbloodMetal = vec3(0.014, 0.0005, 0.0024);
  vec3 garnetAnod   = vec3(0.110, 0.0020, 0.0085);
  vec3 sideCol = mix(oxbloodMetal, garnetAnod, 0.16 + 0.48 * diffKey);
  sideCol = mix(sideCol, oxbloodMetal * 0.50, sideUnder * 0.85);
  sideCol += envRefl * (0.36 + 0.66 * fres) * vec3(0.88, 0.24, 0.34);
  sideCol += vec3(0.76, 0.018, 0.044) * (sideTop * 0.09 + fres * (0.32 + 0.42 * surge1));

  // 2) Front Face Shading: Chiseled 2-Facet Deep Smoked Ruby-Crystal Glass (upper facet luminous ruby, lower facet deep garnet!)
  float interiorDepth = clamp(-d2 / 0.10, 0.0, 1.0);
  float facetLit      = smoothstep(-0.22, 0.34, N.y * 0.85 + N.x * 0.45);
  vec3 bloodRuby  = vec3(0.068, 0.0012, 0.0058);
  vec3 vividRuby  = vec3(0.520, 0.0075, 0.0240);
  vec3 brightRuby = vec3(1.120, 0.0240, 0.0500);
  vec3 frontCol = mix(bloodRuby, vividRuby, 0.24 + 0.68 * facetLit);
  frontCol *= (0.72 + 0.32 * (1.0 - interiorDepth));
  frontCol = mix(frontCol, brightRuby, 0.14 * diffKey + 0.42 * surge1 + 0.15 * tipHeat);
  frontCol += envRefl * (0.26 + 0.60 * fres) * vec3(1.0, 0.40, 0.48);

  vec3 baseCol = mix(sideCol, frontCol, frontMask);

  // 3) Slender, Razor-Crisp Unbroken Incandescent Ruby-Coral Core Filament (strict lo < hi smoothDown -> needle apex!)
  float filW = mix(0.0074, 0.0026, smoothstep(0.82, 1.0, sVis));
  float insideFront = smoothstep(0.55, 0.90, abs(N.z)) * smoothDown(-0.013, -0.002, d2);
  float coreFil   = exp(-sq(dSpine / filW)) * insideFront;
  float coreTight = exp(-sq(dSpine / (filW * 0.44))) * insideFront;

  vec3 coralFil = vec3(2.30, 0.17, 0.11);
  vec3 ivoryFil = vec3(3.60, 1.48, 0.96);
  vec3 emissive = coralFil * (coreFil * (0.24 + 1.35 * surge1 + 0.48 * tipHeat + 0.24 * surge3))
                + ivoryFil * (coreTight * (0.08 + 1.25 * surge1 + 0.56 * tipHeat));

  // 4) Razor-Crisp Chamfer Specular Catchlights & Grazing Ruby-Coral Fresnel Rim
  float farSpecMute = mix(1.0, 0.45, smoothstep(4.2, 8.2, tShade));
  vec3 specCol = (vec3(1.75, 0.09, 0.11) * (bevelRidge * (0.34 + 0.68 * surge1) + fres * 0.36)
                + vec3(2.55, 0.54, 0.38) * (specMed * (0.22 + 0.68 * bevelRidge) + specRim * 0.26)
                + vec3(3.45, 1.65, 1.22) * (specSharp * (0.65 + 0.72 * bevelRidge))) * farSpecMute;

  vec3 shaded = baseCol + emissive + specCol;

  // Gentle atmospheric obsidian-crimson perspective haze softening the far upper-left chart tail!
  float atmoHaze = 1.0 - exp(-max(0.0, tShade - 3.8) * 0.175);
  vec3 finalCol = mix(shaded, atmoFogCol, clamp(atmoHaze, 0.0, 0.78));
  return vec4(finalCol, cov);
}

vec3 arrowFloorReflection(vec3 hitP, vec3 reflRd, CrashPath cp, float uLoop, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tArr = (ARROW_Z - hitP.z) / reflRd.z;
  if (tArr <= 0.0 || tArr > 4.2) return vec3(0.0);

  vec3 rp = hitP + reflRd * tArr;
  if (rp.y < -0.05 || rp.y > 2.65 || rp.x < -11.0 || rp.x > 3.15) return vec3(0.0);
  float rRoof = crashRoofY(rp.x, cp);
  if (abs(rp.y - rRoof) > 0.46) return vec3(0.0);

  float d2, dSpine;
  sdArrowUnified(rp.xy, cp, d2, dSpine);
  float roughW = 0.010 + rp.y * 0.040 + cocWorld * 0.44;
  float bodyMask = smoothDown(-roughW * 0.55, roughW * 1.35, d2);
  float glowMask = exp(-max(d2, 0.0) / (0.064 + rp.y * 0.052 + cocWorld * 0.50));
  if (bodyMask + glowMask < 0.005) return vec3(0.0);

  float sVis = clamp((rp.x + 7.80) / max(cp.tip.x + 7.80, 1.0), 0.0, 1.0);
  float dSurge1 = fract(sVis - (uLoop + 0.14) + 0.5) - 0.5;
  float surge1  = exp(-sq(dSurge1 / 0.115));
  float tipHeat = smoothstep(0.86, 1.0, sVis);

  float fadeY = exp(-rp.y * 1.75) * smoothDown(0.0, 1.85, rp.y);
  vec3 rCol = mix(vec3(0.52, 0.009, 0.028), vec3(1.52, 0.14, 0.13), clamp(0.24 * tipHeat + 0.78 * surge1, 0.0, 1.0));
  float coreFil = exp(-sq(dSpine / (0.018 + roughW))) * (0.32 + 0.72 * surge1);
  rCol += vec3(1.55, 0.48, 0.28) * coreFil * bodyMask;

  return (rCol * bodyMask * 0.86 + vec3(0.36, 0.009, 0.026) * glowMask * 0.22) * fadeY;
}

vec3 candleFloorReflection(vec3 hitP, vec3 reflRd, float scrollX, float phase, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tC = (CANDLE_Z + CANDLE_HALF_D - hitP.z) / reflRd.z;
  if (tC <= 0.0 || tC > 4.2) return vec3(0.0);

  vec3 rp = hitP + reflRd * tC;
  if (rp.y < 0.0 || rp.y > 1.75) return vec3(0.0);
  float k = floor((rp.x + scrollX) / CANDLE_PITCH + 0.5);
  float xC = k * CANDLE_PITCH - scrollX;
  if (xC < -7.40 || xC > 2.35 || abs(rp.x - xC) > CANDLE_HALF_W + 0.09) return vec3(0.0);

  float yLow, yBot, yTop, yHigh, isBounce;
  candleOHLC(k, xC, phase, yLow, yBot, yTop, yHigh, isBounce);
  if (rp.y > yHigh + 0.10) return vec3(0.0);

  float roughW = 0.009 + rp.y * 0.032 + cocWorld * 0.44;
  float mX = smoothDown(CANDLE_HALF_W - roughW, CANDLE_HALF_W + roughW, abs(rp.x - xC));
  float mY = smoothstep(yBot - roughW, yBot + roughW, rp.y) * smoothDown(yTop - roughW, yTop + roughW, rp.y);
  float bodyM = mX * mY;

  float wX = smoothDown(0.008, 0.014 + roughW * 0.72, abs(rp.x - xC));
  float wY = smoothstep(yLow - 0.02, yLow + 0.02, rp.y) * smoothDown(yHigh - 0.02, yHigh + 0.02, rp.y);
  float wickM = wX * wY * 0.48;

  float fadeY = exp(-rp.y * 1.92) * smoothDown(0.0, 1.55, rp.y);
  vec3 cCol = mix(vec3(0.52, 0.011, 0.032), vec3(0.14, 0.11, 0.15), isBounce);
  return cCol * max(bodyM, wickM) * fadeY * 0.66;
}

float gridLine1D(float coord, float stepSize, float halfLineW, float filterW) {
  float p = coord / stepSize;
  float dist = abs(fract(p + 0.5) - 0.5) * stepSize;
  float effW = max(halfLineW, filterW);
  float line = smoothDown(max(0.0, effW - filterW * 0.85), effW + filterW * 0.85, dist);
  float energy = clamp(halfLineW / max(effW, 1e-5), 0.0, 1.0);
  float nyqFade = smoothDown(stepSize * 0.22, stepSize * 0.52, filterW);
  return line * (energy * 0.55 + sqrt(energy) * 0.45) * nyqFade;
}

float gridLines2D(vec2 coord, float stepSize, float halfLineW, float filterW) {
  return max(gridLine1D(coord.x, stepSize, halfLineW, filterW),
             gridLine1D(coord.y, stepSize, halfLineW, filterW));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  float resScale = uRes.x / 3840.0;
  float uLoop = uPhase / TAU;

  float scrollX   = 3.0 * CANDLE_PITCH * uLoop;
  float majorStep = CANDLE_PITCH * 3.0;

  CrashPath cp = buildCrashPath(uPhase);

  // =========================================================================
  // 1) TRUE 3D OBLIQUE TELEPHOTO PERSPECTIVE CAMERA (16:9 WIDESCREEN)
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  vec3 ro     = vec3(2.85, 1.92, 4.45);
  vec3 target = vec3(-0.35, 0.56, 0.30);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 1.68;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float focusDist = length(vec3(1.65, 0.36, ARROW_Z) - ro);

  // UNCONDITIONAL uniform-flow derivatives BEFORE any if() branch -> zero 2x2 quad artifacts!
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  float safeRdZ = min(rd.z, -0.02);
  float tArrowPlaneUncond = (ARROW_Z - ro.z) / safeRdZ;
  vec3 apUncond = ro + rd * tArrowPlaneUncond;
  float pxWArrow = max(max(length(dFdx(apUncond.xy)), length(dFdy(apUncond.xy))), 0.0012);

  // =========================================================================
  // 2) VELVETY SMOKED OBSIDIAN-CRIMSON STUDIO ATMOSPHERE
  // =========================================================================
  float diagSky = clamp((1.0 - uv.y) * 0.72 + (1.0 - uv.x) * 0.38, 0.0, 1.0);
  vec3 obsidianVoid = vec3(0.0017, 0.0012, 0.0019);
  vec3 crimsonMist  = vec3(0.0180, 0.0028, 0.0062);
  vec3 bgCol = mix(obsidianVoid, crimsonMist, smoothstep(0.08, 0.92, diagSky));

  float horizonGlow = exp(-sq((uv.y - 0.56) * 3.0) - sq((uv.x - 0.40) * 1.45));
  bgCol += vec3(0.026, 0.0025, 0.0066) * horizonGlow;

  float copyRamp = exp(-sq((uv.x - 0.56) * 2.0) - sq((uv.y - 0.54) * 3.2));
  bgCol += vec3(0.016, 0.0021, 0.0052) * copyRamp;

  vec3 atmoFogCol = bgCol + vec3(0.009, 0.0012, 0.0034);
  vec3 col = bgCol;

  // =========================================================================
  // 3) GLOSSY SMOKED OBSIDIAN PERSPECTIVE FLOOR (y = 0)
  // =========================================================================
  float floorMask = smoothDown(-0.042, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x + scrollX, hitP.z - ARROW_Z);

    float floorDistErr = abs(tFloor - focusDist);
    float floorCoc = smoothstep(0.65, 5.20, floorDistErr);
    float cocWorld = floorCoc * 0.046;
    float filterW  = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    float minorGrid = gridLines2D(wXZ + CANDLE_PITCH * 0.5, CANDLE_PITCH, 0.0032, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0058, filterW);

    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.088;
    float crossW = 0.0066 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0066 / max(0.0066, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(sq(0.017 + cocWorld * 0.70), 1e-5))
                   * clamp(0.017 / max(0.017, filterW), 0.22, 1.0);

    float railZ = ARROW_Z + 0.26;
    float dRail = abs(hitP.z - railZ);
    float railW = max(0.0068, filterW * 1.05);
    float axisRail = smoothDown(0.0, railW, dRail) * clamp(0.0074 / railW, 0.0, 1.0);
    float axisGlow = exp(-dRail / (0.042 + cocWorld * 1.1)) * 0.18;

    float inTickMaj = smoothstep(railZ - 0.01, railZ + 0.015, hitP.z) * smoothDown(railZ + 0.19, railZ + 0.22, hitP.z);
    float inTickMin = smoothstep(railZ - 0.01, railZ + 0.015, hitP.z) * smoothDown(railZ + 0.095, railZ + 0.12, hitP.z);
    float tickMaj = gridLine1D(wXZ.x, majorStep, 0.0074, filterW) * inTickMaj;
    float tickMin = gridLine1D(wXZ.x, CANDLE_PITCH, 0.0048, filterW) * inTickMin;
    float vernierTicks = max(tickMaj * 1.15, tickMin * 0.80);

    float dxPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
    float dzPip = hitP.z - (railZ + 0.27);
    float pipRad = max(0.020, filterW * 1.2);
    float secPip = smoothDown(0.0, pipRad, abs(dxPip) + abs(dzPip)) * clamp(0.020 / pipRad, 0.25, 1.0);

    float radialDist = length(hitP.xz - vec2(0.40, 0.35));
    float fog = exp(-radialDist * 0.085) * exp(-max(0.0, tFloor - 4.7) * 0.092);
    float copyQuiet = 1.0 - 0.64 * smoothstep(0.50, 0.88, uv.x) * smoothstep(0.54, 0.74, uv.y);

    // Impact glow & machined 4-tick reticle locked DEAD-CENTER beneath the razor-sharp 3D arrowhead tip (cp.tip.x, 0, ARROW_Z)!
    vec2 dTipXZ = hitP.xz - vec2(cp.tip.x, ARROW_Z);
    float rTip = length(dTipXZ);
    float impactPool = exp(-rTip * rTip * 0.42);
    vec3 deskCol = bgCol + vec3(0.0024, 0.0022, 0.0032) * fog + vec3(0.038, 0.0022, 0.0064) * impactPool * fog;

    if (floorCoc < 0.70 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 58.0) - 0.5) * 0.0014 * (1.0 - floorCoc) * fog;
      deskCol += vec3(deckMicro * 1.05, deckMicro * 0.45, deckMicro * 0.62);
    }

    vec3 minorCol = vec3(0.072, 0.013, 0.026);
    vec3 majorCol = vec3(0.160, 0.024, 0.045);
    vec3 railCol  = vec3(0.480, 0.056, 0.095);
    vec3 pipCol   = vec3(1.050, 0.190, 0.215);

    deskCol += minorCol * minorGrid * 0.72 * fog * copyQuiet;
    deskCol += majorCol * majorGrid * 0.86 * fog * copyQuiet;
    deskCol += railCol  * crossHair * 0.78 * fog * copyQuiet;
    deskCol += pipCol   * majorDot  * 0.44 * fog * copyQuiet;
    deskCol += railCol  * (axisRail * 0.78 + axisGlow * 0.14 + vernierTicks * 0.74) * fog;
    deskCol += pipCol   * secPip    * 0.78 * fog;

    if (rTip < 2.25) {
      float ringPhase = fract(rTip * 1.05 - uLoop * 3.0);
      float ringDist = abs(ringPhase - 0.5) / 1.05;
      float ringW = max(0.011, filterW * 1.32);
      float ringLine = exp(-sq(ringDist / ringW)) * clamp(0.012 / ringW, 0.25, 1.0);
      float ringEnv  = smoothstep(0.10, 0.26, rTip) * smoothDown(0.58, 2.10, rTip);

      // Machined precision inner reticle + 4 cardinal ticks + glowing focal target pip directly beneath the plunging apex!
      float retW = max(0.0052, filterW * 1.05);
      float innerRing = exp(-sq(abs(rTip - 0.25) / retW)) * clamp(0.0058 / retW, 0.30, 1.0) * 0.56;
      float inTickR = smoothstep(0.19, 0.21, rTip) * smoothDown(0.31, 0.34, rTip);
      float tickCard = max(smoothDown(0.0, retW * 1.15, abs(dTipXZ.x)), smoothDown(0.0, retW * 1.15, abs(dTipXZ.y))) * inTickR;
      float centerPip = exp(-rTip * rTip / max(sq(0.022 + filterW * 1.2), 1e-5));
      float tipCoreSpot = exp(-rTip * rTip / 0.088);

      deskCol += vec3(1.18, 0.11, 0.14) * (ringLine * ringEnv * 0.62 + innerRing + tickCard * 0.48) * fog;
      deskCol += vec3(1.45, 0.22, 0.18) * tipCoreSpot * 0.36 * fog
               + vec3(2.40, 0.68, 0.42) * centerPip * 0.85 * fog;
    }

    float fresnelDeck = 0.28 + 0.54 * cb(1.0 - clamp(-rd.y, 0.0, 1.0));
    vec3 reflRd = vec3(rd.x, -rd.y, rd.z);

    if (hitP.z > ARROW_Z - 0.25 && hitP.z < ARROW_Z + 2.45 && hitP.x > -10.0 && hitP.x < 3.40) {
      deskCol += arrowFloorReflection(hitP, reflRd, cp, uLoop, cocWorld) * fresnelDeck * fog * 1.38;
    }

    if (hitP.z > CANDLE_Z - 0.20 && hitP.z < CANDLE_Z + 2.35 && hitP.x > -7.50 && hitP.x < 2.55) {
      deskCol += candleFloorReflection(hitP, reflRd, scrollX, uPhase, cocWorld) * fresnelDeck * fog * 1.08;

      float kNear = floor((hitP.x + scrollX) / CANDLE_PITCH + 0.5);
      float xNear = kNear * CANDLE_PITCH - scrollX;
      if (xNear > -7.4 && xNear < 2.35) {
        vec2 dFoot = abs(hitP.xz - vec2(xNear, CANDLE_Z)) - vec2(CANDLE_HALF_W, CANDLE_HALF_D);
        float basePool = exp(-length(max(dFoot, vec2(0.0))) / (0.068 + cocWorld * 0.62));
        deskCol += vec3(0.20, 0.009, 0.024) * basePool * 0.24 * fog;
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) DISTANT BACKGROUND BOKEH DEPTH COLUMNS (z = BG_CANDLE_Z = -1.05)
  // =========================================================================
  if (rd.z < -0.02) {
    float tBg = (BG_CANDLE_Z - ro.z) / rd.z;
    if (tBg > 0.0 && tBg < tFloor) {
      vec3 bgp = ro + rd * tBg;
      if (bgp.y > 0.0 && bgp.y < 3.50 && bgp.x > -13.0 && bgp.x < 0.70) {
        float bgPitch = CANDLE_PITCH * 1.35;
        float kBg = floor((bgp.x + scrollX * 0.5) / bgPitch + 0.5);
        float xBg = kBg * bgPitch - scrollX * 0.5;
        if (abs(bgp.x - xBg) < 0.20) {
          float hRand = hash12(vec2(kBg * 3.17, 17.3));
          float envBg = mix(2.55, 0.30, clamp((xBg + 8.6) / 9.2, 0.0, 1.0));
          float hBg = envBg * (0.48 + 0.52 * hRand);
          float softBlur = 0.075;
          float mX = smoothDown(0.07 - softBlur, 0.11 + softBlur, abs(bgp.x - xBg));
          float mY = smoothstep(0.0, 0.08, bgp.y) * smoothDown(hBg - softBlur, hBg + softBlur, bgp.y);
          float bgFade = exp(-max(0.0, tBg - 4.2) * 0.21) * smoothstep(-12.5, -7.0, bgp.x) * smoothDown(-0.45, 0.55, bgp.x);
          float yGrad = clamp(bgp.y / max(hBg, 0.1), 0.0, 1.0);
          vec3 bgColBar = mix(vec3(0.06, 0.004, 0.012), vec3(0.30, 0.015, 0.038), yGrad);
          col += bgColBar * mX * mY * bgFade * 0.58;
        }
      }
    }
  }

  // =========================================================================
  // 5) SLEEK INSTITUTIONAL 3D BEARISH CANDLESTICKS & 3D METALLIC WICKS (z = CANDLE_Z)
  // =========================================================================
  if (rd.z < -0.02) {
    float tCandlePlane = (CANDLE_Z - ro.z) / rd.z;
    if (tCandlePlane > 0.0 && tCandlePlane < tFloor) {
      vec3 cp3 = ro + rd * tCandlePlane;
      if (cp3.y > -0.10 && cp3.y < 3.35 && cp3.x > -7.60 && cp3.x < 2.55) {
        float kNear = floor((cp3.x + scrollX) / CANDLE_PITCH + 0.5);
        float xNear = kNear * CANDLE_PITCH - scrollX;
        if (abs(cp3.x - xNear) < 0.24 && xNear > -7.40 && xNear < 2.35) {
          float yLow, yBot, yTop, yHigh, isBounce;
          candleOHLC(kNear, xNear, uPhase, yLow, yBot, yTop, yHigh, isBounce);

          float candleFadeR = smoothDown(1.65, 2.30, xNear);
          float candleVis   = smoothstep(-7.40, -5.20, xNear) * candleFadeR;
          float candleHaze  = 1.0 - exp(-max(0.0, tCandlePlane - 3.9) * 0.18);

          if (candleVis > 0.01) {
            float dxA = max(0.0, abs(cp3.x - xNear) - CANDLE_HALF_W);
            float dyA = max(0.0, max(yBot - cp3.y, cp3.y - yTop));
            float dAura = length(vec2(dxA, dyA));
            if (dAura < 0.18) {
              float aura = exp(-dAura / 0.044);
              vec3 aCol = mix(vec3(0.24, 0.008, 0.022), vec3(0.06, 0.045, 0.068), isBounce);
              col += aCol * aura * 0.16 * candleVis * (1.0 - candleHaze * 0.65);
            }
          }

          float cDistErr = abs(tCandlePlane - focusDist);
          float cCoc = smoothstep(0.65, 4.00, cDistErr);
          float cCocPx = cCoc * 4.6 * resScale;
          float tapSpread = (cCocPx <= 1.15) ? 1.0 : (cCocPx * 1.42);
          float maxReachX = CANDLE_HALF_W * 2.15 + cCoc * 0.06;

          if (candleVis > 0.01 && abs(cp3.x - xNear) < maxReachX && cp3.y >= yLow - 0.12 && cp3.y <= yHigh + 0.14) {
            vec3 cAcc = vec3(0.0);
            float cCov = 0.0;
            for (int k = 0; k < 4; k++) {
              vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
              vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
              vec4 cHit = traceSingleCandle3D(ro, subRd, xNear, yLow, yBot, yTop, yHigh, isBounce);
              if (cHit.a > 0.5) {
                cAcc += cHit.rgb;
                cCov += 1.0;
              }
            }
            if (cCov > 0.0) {
              vec3 cRgb = mix(cAcc / cCov, atmoFogCol, clamp(candleHaze, 0.0, 0.72));
              col = mix(col, cRgb + col * 0.09, (cCov * 0.25) * 0.92 * candleVis);
            }
          }
        }
      }
    }
  }

  // =========================================================================
  // 6) MACHINED DARK-GARNET SELL-OFF VOLUME BARS (z = VOL_Z = 1.02)
  // =========================================================================
  if (rd.z < -0.02) {
    float tVolPlane = (VOL_Z - ro.z) / rd.z;
    if (tVolPlane > 0.0 && tVolPlane < tFloor) {
      vec3 vp = ro + rd * tVolPlane;
      if (vp.y > -0.04 && vp.y < 0.54 && vp.x > -7.50 && vp.x < 2.35) {
        float kV = floor((vp.x + scrollX) / VOL_PITCH + 0.5);
        float xV = kV * VOL_PITCH - scrollX;
        if (abs(vp.x - xV) < VOL_HALF_W * 2.15 && xV > -7.40 && xV < 2.25) {
          float hV = volumeHeightAt(kV, xV, uPhase);
          if (hV > 0.022 && vp.y < hV + 0.08) {
            vec4 vHit = traceSingleVolumeBar3D(ro, rd, xV, hV);
            if (vHit.a > 0.5) {
              float vHaze = 1.0 - exp(-max(0.0, tVolPlane - 3.8) * 0.175);
              vec3 vRgb = mix(vHit.rgb, atmoFogCol, clamp(vHaze, 0.0, 0.72));
              col = mix(col, vRgb + col * 0.14, 0.86);
            }
          }
        }
      }
    }
  }

  // =========================================================================
  // 7) VOLUMETRIC DOWNWARD AREA CURTAIN, BREACH TELEMETRY & CONSERVATIVE ARROW PRE-CULL (z = ARROW_Z)
  // =========================================================================
  bool nearArrow = false;
  if (rd.z < -0.02 && tArrowPlaneUncond > 0.0) {
    vec3 ap = apUncond;
    float roofY = crashRoofY(ap.x, cp);
    float dyRoof = abs(ap.y - roofY);
    if (ap.x > -24.0 && ap.x < cp.tip.x + 0.45 && dyRoof < 0.58) {
      nearArrow = true;
    }

    if (tArrowPlaneUncond < tFloor && ap.y >= -0.02 && ap.y <= 4.70 && ap.x > -24.0 && ap.x < cp.tip.x + 0.45) {
      float xCurtainFade = smoothstep(-14.5, -6.5, ap.x) * smoothDown(cp.tip.x - 0.14, cp.tip.x + 0.06, ap.x);
      float curtainFog = exp(-max(0.0, tArrowPlaneUncond - 4.0) * 0.145) * xCurtainFade;

      if (ap.y < roofY + 0.04 && curtainFog > 0.005) {
        float underM = smoothDown(roofY - 0.02, roofY + 0.015, ap.y) * smoothstep(0.0, 0.018, ap.y);
        float yFrac = clamp(ap.y / max(roofY, 0.08), 0.0, 1.0);
        float crestProx = exp(-max(0.0, roofY - ap.y) * 2.55);

        float ribLine = gridLine1D(ap.x + scrollX, CANDLE_PITCH * 0.5, 0.0032, pxWArrow * 1.2) * 0.44;
        float breachH = gridLine1D(ap.y, 0.40, 0.0028, pxWArrow * 1.2);
        float dashPh  = fract((ap.x + scrollX) / 0.24);
        float dashM   = smoothstep(0.08, 0.16, dashPh) * smoothDown(0.56, 0.64, dashPh);

        vec3 veilLow  = vec3(0.026, 0.0012, 0.0048);
        vec3 veilHigh = vec3(0.265, 0.0090, 0.0265);
        vec3 veilCol  = mix(veilLow, veilHigh, 0.26 * yFrac + 0.74 * crestProx);
        col += veilCol * underM * (0.42 + 0.62 * crestProx) * curtainFog;
        col += vec3(0.36, 0.022, 0.046) * underM * (ribLine * 0.48 + breachH * dashM * 0.62) * curtainFog;
      }

      // Crisp inflection drop-lines at p2, p3, p4, p5 + precision vertical laser plumb-line anchoring the arrowhead apex to reticle!
      for (int vi = 0; vi < 5; vi++) {
        vec2 vPt = (vi == 0) ? cp.p2 : ((vi == 1) ? cp.p3 : ((vi == 2) ? cp.p4 : ((vi == 3) ? cp.p5 : cp.tip)));
        float dStem = abs(ap.x - vPt.x);
        if (dStem < 0.085) {
          float stemW = max(0.0030, pxWArrow * 1.10);
          float inY = smoothstep(0.0, 0.015, ap.y) * smoothDown(vPt.y - 0.018, vPt.y - 0.002, ap.y);
          float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0032 / stemW, 0.0, 1.0) * inY;
          float dFoot = length(ap.xy - vec2(vPt.x, 0.014));
          float fPip = exp(-sq(dFoot / max(0.015, pxWArrow * 1.5)));
          float isTipPin = (vi == 4) ? 1.0 : 0.0;
          float pinFog = mix(curtainFog, 1.0, isTipPin);
          col += mix(vec3(0.92, 0.075, 0.120), vec3(1.95, 0.36, 0.24), isTipPin) * stem * mix(0.60, 0.85, isTipPin) * pinFog;
          col += vec3(1.68, 0.26, 0.22) * fPip * mix(0.75, 0.35, isTipPin) * pinFog;
        }
      }

      if (nearArrow) {
        float d2Halo, dSpHalo;
        sdArrowUnified(ap.xy, cp, d2Halo, dSpHalo);
        // 100% mathematically conservative pre-cull for ARROW_HALF_D=0.068 (max oblique XY ray drift across half-slab <= 0.10!)
        if (d2Halo > 0.20) nearArrow = false;
        if (d2Halo < 0.44) {
          float sVisH = clamp((ap.x + 7.80) / max(cp.tip.x + 7.80, 1.0), 0.0, 1.0);
          float dS1 = fract(sVisH - (uLoop + 0.14) + 0.5) - 0.5;
          float surgeGlow = exp(-sq(dS1 / 0.11));
          float arrowAura = exp(-max(d2Halo, 0.0) / 0.080) * (0.12 + 0.48 * surgeGlow);
          col += vec3(0.62, 0.018, 0.044) * arrowAura * exp(-max(0.0, tArrowPlaneUncond - 4.0) * 0.14);
        }
      }

      // Tight crystalline spark pinned cleanly ON the razor-sharp arrowhead apex (no detached fuzzy orange blob!)
      float dTip = length(ap.xy - cp.tip);
      if (dTip < 0.28) {
        float tipPulse = 0.76 + 0.24 * sin(uPhase - 5.1) + 0.10 * cos(uPhase * 3.0);
        float tipPin  = exp(-sq(dTip / 0.018)) * 0.85;
        float tipHalo = exp(-dTip / 0.075) * 0.24;
        col += (vec3(2.85, 0.82, 0.52) * tipPin + vec3(0.92, 0.04, 0.08) * tipHalo) * tipPulse;
      }
    }
  }

  // =========================================================================
  // 8) HERO UNIFIED 3D PBR RUBY-CRYSTAL & ANODIZED CRIMSON-METAL CRASH ARROW
  // =========================================================================
  if (nearArrow) {
    vec4 arrowHit = traceHeroArrow3D(ro, rd, cp, uLoop, focusDist, pxWArrow, atmoFogCol);
    if (arrowHit.a > 0.003) {
      col = mix(col, arrowHit.rgb, clamp(arrowHit.a, 0.0, 1.0));
    }
  }

  // =========================================================================
  // 9) SUBTLE CINEMATIC LENS VIGNETTE & STRICT ACES FILMIC + TPDF DITHER
  // =========================================================================
  vec2 vigC = uv - vec2(0.46, 0.42);
  float vig = 1.0 - 0.28 * dot(vigC * vec2(1.0, 1.15), vigC * vec2(1.0, 1.15));
  col *= clamp(vig, 0.54, 1.0);

  fragColor = vec4(crimsonTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n44_05',
  conceptId: 'c43_23',
  filename: 'Dark crimson 3D bear market crash downward arrow chart telemetry 4K.mp4',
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
  genre: 'business_finance',
  archetype: 'arch_bear_market_crash_3d',
  archetypeUsed: 'arch_bear_market_crash_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
  donorScene: 'NEW_V11_SEED',
};
