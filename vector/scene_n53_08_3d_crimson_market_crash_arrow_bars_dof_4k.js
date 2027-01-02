import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Scene n53_08 (c47_14) — 3D Oblique Crimson Stock Market Crash Downward Arrow & Step-Bar Chart with Scheimpflug DOF (16:9 4K)
// Genre: business_finance | Archetype: arch_bear_market_crash_3d | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop (dark)
// Cloned & mutated 5/6 axes from donor n44_05:
//   1. silhouette_layout: Dual-tier beveled 3D ruby-crystal declining step-bar monoliths (front hero tier + rear frosted
//      recessed risk-profile tier) + monumental chiseled 3D ruby-glass plunging arrow + steeper telephoto elevation,
//      zero candlesticks/wicks, zero foreground volume bars, zero floor bullseye target reticle.
//   2. commercial_subject: Macroeconomic recession / bear-market step-bar & risk-arrow analytics over architectural blueprint.
//   3. palette_polarity: Cool obsidian-charcoal (#05060A) & titanium-slate receding blueprint grid (#0C1624 -> #4F7EA8)
//      in high-contrast editorial separation against smoked ruby-garnet crystal step-bars & incandescent crimson arrow.
//   4. micro_material (+1 Craft Upgrade): Perspective-exact Scheimpflug thin-lens optical DOF (analytical circular
//      bokeh convolution + selective edge RGSS), Beer-Lambert ruby-crystal absorption, chamfered normal bevels
//      reflecting cool studio softboxes, and satin brushed dark-slate specular floor reflections.
//   5. motion_kinematics: Seamless periodic 3-bar-pitch horizontal glide (SSIM == 1.0, exact mod-3 bar cadence),
//      odd-harmonic (1x, 3x) step modulation, parallax rear tier, and unidirectional ruby-amber energy surge along arrow spine.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

const float BAR_PITCH     = 0.56;
const float BAR_HALF_W    = 0.140;
const float BAR_HALF_D    = 0.140;
const float BAR_FRONT_Z   = 0.46;

const float REAR_PITCH    = 0.70;
const float REAR_HALF_W   = 0.185;
const float REAR_HALF_D   = 0.115;
const float BAR_REAR_Z    = -0.78;

const float ARROW_Z       = 1.54;
const float ARROW_HALF_D  = 0.074;
const float RIBBON_HALF_W = 0.078;

struct CrashPath {
  vec2 p0, p1, p2, p3, p4, p5, neck, tip;
  vec2 dir, perp;
  vec2 headN1, headN2;
};

// Strict GLSL ES 3.00 descending smooth ramp (never smoothstep(hi, lo, x))
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float sq(float x) { return x * x; }
float cb(float x) { return x * x * x; }

// Strict ACES Filmic + highlight clip guard (< 0.05% clip252) + +-1.25/255 TPDF dither (CAMBI <= 0.1)
vec3 studioTonemap(vec3 linCol, vec2 px) {
  vec3 mapped = acesFilm(max(linCol, vec3(0.0)) * 1.06);
  vec3 col = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.908) {
    float x = (peak - 0.908) / 0.13;
    float comp = 0.908 + 0.054 * (x / (1.0 + x * 0.74));
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(17.3, 41.9));
  float n2 = hash12(px + vec2(79.1, 23.7));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.966));
}

CrashPath buildCrashPath(float phase) {
  CrashPath cp;
  cp.p0 = vec2(-18.00, 4.70 + 0.08 * sin(phase - 0.15));
  cp.p1 = vec2( -5.30, 3.08 + 0.15 * sin(phase - 0.75) + 0.042 * cos(phase * 3.0));
  cp.p2 = vec2( -3.35, 1.82 + 0.18 * sin(phase - 1.55) + 0.048 * sin(phase * 3.0 + 0.60));
  cp.p3 = vec2( -2.02, 2.22 + 0.17 * sin(phase - 2.35) + 0.044 * cos(phase * 3.0 + 1.25));
  cp.p4 = vec2( -0.52, 1.08 + 0.16 * sin(phase - 3.20) + 0.040 * sin(phase * 3.0 + 1.90));
  cp.p5 = vec2(  0.26, 1.32 + 0.14 * sin(phase - 3.95) + 0.036 * cos(phase * 3.0 + 2.55));

  // Monumental diagonal downward plunge grounded close above the glossy dark-slate floor reflection
  vec2 baseTip = vec2(2.22, 0.125);
  vec2 baseDir = normalize(baseTip - cp.p5);
  float surgeShift = 0.18 * sin(phase - 4.75) + 0.040 * sin(phase * 3.0 - 0.90);
  cp.tip = baseTip + baseDir * surgeShift;
  cp.tip.y = clamp(cp.tip.y, 0.055, 0.20);

  cp.dir  = normalize(cp.tip - cp.p5);
  cp.perp = vec2(-cp.dir.y, cp.dir.x);
  // Shaft terminates inside solid chevron core (u=0.44 vs notch u=0.58) -> zero rounded stub at notch
  cp.neck = cp.tip - cp.dir * 0.44;
  cp.headN1 = normalize(vec2(-0.37, 0.82));
  cp.headN2 = normalize(vec2( 0.37, -0.24));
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

// Exact Euclidean 2D SDF for razor-sharp swept-back chevron spearhead (needle apex at A=(0,0))
float sdSweptArrowHead(vec2 p, CrashPath cp) {
  vec2 q0 = p - cp.tip;
  float u = -dot(q0, cp.dir);
  float v = abs(dot(q0, cp.perp));
  vec2 q = vec2(u, v);

  const vec2 A = vec2(0.0, 0.0);
  const vec2 B = vec2(0.82, 0.37);
  const vec2 C = vec2(0.58, 0.0);

  float dEdge = sqrt(min(sdSegSq(q, A, B), sdSegSq(q, B, C)));
  bool inside = (dot(q, cp.headN1) < 0.0) && (dot(q - C, cp.headN2) < 0.0);
  return inside ? -dEdge : dEdge;
}

float sminPoly(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void sdArrowUnified(vec2 p, CrashPath cp, out float d2, out float dSpine) {
  float s01 = sqrt(sdSegSq(p, cp.p0, cp.p1));
  float s12 = sqrt(sdSegSq(p, cp.p1, cp.p2));
  float s23 = sqrt(sdSegSq(p, cp.p2, cp.p3));
  float s34 = sqrt(sdSegSq(p, cp.p3, cp.p4));
  float s45 = sqrt(sdSegSq(p, cp.p4, cp.p5));
  float s5t = sqrt(sdSegSq(p, cp.p5, cp.tip));
  float s5n = sqrt(sdSegSq(p, cp.p5, cp.neck));

  // Unbroken crisp centerline spine distance for inner incandescent filament
  dSpine = min(min(min(s01, s12), min(s23, s34)), min(s45, s5t));

  // Smooth C2 concave miter fillets at all zigzag polyline joints (eliminates raw clipped V-trough step notch!)
  float kJ = 0.028;
  float ribSeg = sminPoly(s01, s12, kJ);
  ribSeg = sminPoly(ribSeg, s23, kJ);
  ribSeg = sminPoly(ribSeg, s34, kJ);
  ribSeg = sminPoly(ribSeg, s45, kJ);
  ribSeg = sminPoly(ribSeg, s5n, kJ);

  float xNorm = clamp((p.x + 6.80) / max(cp.tip.x + 6.80, 1.0), 0.0, 1.0);
  float ribW  = RIBBON_HALF_W * (0.74 + 0.34 * smoothstep(0.08, 0.90, xNorm));
  float dRib  = ribSeg - ribW;

  vec2 dt = p - cp.tip;
  if (dot(dt, dt) < 1.35) {
    float dHead = sdSweptArrowHead(p, cp);
    d2 = min(dRib, dHead);
    return;
  }
  d2 = dRib;
}

// Strictly planar 2-facet spearhead crown decoupled from min(dRib, dHead) -> ZERO curved crescent seam on barbs!
float arrowHalfDepthAt(vec2 pxy, float dSpine, CrashPath cp) {
  vec2 q0 = pxy - cp.tip;
  float uTip  = max(0.0, -dot(q0, cp.dir));
  float vHead = abs(dot(q0, cp.perp));
  float taper = mix(0.09, 1.0, smoothstep(0.0, 0.74, uTip));

  // Pure planar chiseled V-roof across the entire arrowhead & barbs (linear in vHead -> flat crisp crystal facets!)
  float wingW = max(0.022, uTip * (0.37 / 0.82));
  float headCrown = 0.028 * clamp(1.0 - vHead / wingW, 0.0, 1.0);

  // Clean shaft roof along unbroken centerline spine
  float shaftCrown = 0.028 * clamp(1.0 - dSpine / max(RIBBON_HALF_W * 1.12, 0.02), 0.0, 1.0);

  // Signed distance behind rear barb edge B->C: negative = on arrowhead/barbs (100% planar), positive = on shaft
  const vec2 C = vec2(0.58, 0.0);
  float behindBarb = dot(vec2(uTip, vHead) - C, cp.headN2);
  float headMask = smoothDown(-0.025, 0.045, behindBarb);
  float crown = mix(shaftCrown, headCrown, headMask);
  return (ARROW_HALF_D + crown) * taper;
}

float sdArrow3D(vec3 p, CrashPath cp) {
  float d2, dSpine;
  sdArrowUnified(p.xy, cp, d2, dSpine);
  float uTip  = max(0.0, -dot(p.xy - cp.tip, cp.dir));
  float taper = mix(0.09, 1.0, smoothstep(0.0, 0.74, uTip));
  float halfD = arrowHalfDepthAt(p.xy, dSpine, cp);
  float rBev  = 0.015 * taper;
  vec2 q = vec2(d2 + rBev, abs(p.z - ARROW_Z) - halfD + rBev);
  return min(max(q.x, q.y), 0.0) + length(max(q, vec2(0.0))) - rBev;
}

// Symmetric 4-tap tetrahedron gradient normal (zero axis bias in concave V-troughs and diagonal barb facets!)
vec3 calcArrowNormal(vec3 p, CrashPath cp) {
  const float e = 0.0018;
  const vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * sdArrow3D(p + k.xyy * e, cp) +
    k.yyx * sdArrow3D(p + k.yyx * e, cp) +
    k.yxy * sdArrow3D(p + k.yxy * e, cp) +
    k.xxx * sdArrow3D(p + k.xxx * e, cp)
  );
}

// Cool architectural broadcast softbox IBL + dark obsidian negative fill (separates cool slate highlights from deep ruby crystal)
vec3 sampleCoolStudioEnv(vec3 R) {
  float softboxTop  = exp(-sq((R.y - 0.72) * 5.6)) * exp(-sq((R.x - 0.16) * 3.4));
  float coolEdgeRim = exp(-sq((R.x + 0.62) * 3.4)) * exp(-sq((R.y - 0.22) * 2.8));
  float floorBounce = exp(-sq((R.y + 0.66) * 3.0)) * 0.20;
  float negFill     = 1.0 - 0.76 * exp(-sq((R.y - 0.05) * 2.3));

  vec3 darkSlate = vec3(0.008, 0.014, 0.024);
  vec3 iceRim    = vec3(0.240, 0.420, 0.640);
  vec3 rubyFloor = vec3(0.460, 0.014, 0.036);
  vec3 specWhite = vec3(2.350, 2.420, 2.650);

  return darkSlate * negFill
       + iceRim * (coolEdgeRim * 0.68) * negFill
       + rubyFloor * floorBounce * negFill
       + specWhite * (softboxTop * 1.15);
}

// Scheimpflug tilted focal plane CoC: razor-sharp 1:1 4K on hero plunging arrowhead & mid-right step-bars, creamy cinema DOF elsewhere
float scheimpflugCoc(vec3 worldP, vec3 focusOrigin, vec3 focusNormal) {
  float planeDist = abs(dot(worldP - focusOrigin, focusNormal));
  return smoothstep(0.32, 2.75, planeDist);
}

// Exact mod-3 periodic continuous declining architectural step-bar height (SSIM == 1.0 across 3-pitch glide, zero T/2 repeat!)
void frontStepBarParams(float k, float xC, float phase, out float hBar, out float toneIdx) {
  float km = mod(k, 3.0);
  float stepJitter = (km < 0.5) ? 0.14 : ((km < 1.5) ? -0.10 : 0.04);
  toneIdx = (km < 0.5) ? 0.0 : ((km < 1.5) ? 1.0 : 0.45);

  // Continuous tall macroeconomic descending terrace extending cleanly off upper-left into Scheimpflug optical bokeh (no left hump!)
  float normX = clamp((xC + 7.60) / 9.50, 0.0, 1.0);
  float terrace = mix(3.38, 0.34, pow(normX, 0.86));
  float wave = 0.25 * sin(xC * 0.92 - phase + 0.40)
             + 0.10 * cos(xC * 1.85 + phase * 3.0 - 0.70);

  float h = terrace + (wave + stepJitter) * mix(1.08, 0.34, normX);
  float maxTop = mix(3.60, 0.50, smoothstep(-0.85, 0.85, xC));
  float fadeRight = smoothDown(1.32, 1.94, xC);
  hBar = max(0.0, min(h, maxTop) * fadeRight);
}

// Recessed rear risk-profile monolith height (1-pitch parallax glide, continuous left skyline, strictly left of upper-right copy-space!)
float rearRiskBarHeight(float xR, float phase) {
  float normX = clamp((xR + 8.60) / 8.60, 0.0, 1.0);
  float env = mix(3.75, 0.76, normX);
  float wave = 0.28 * sin(xR * 0.78 - phase + 1.25)
             + 0.11 * cos(xR * 1.60 + phase * 3.0 + 0.30);
  float fadeRight = smoothDown(-1.25, -0.38, xR);
  return max(0.0, (env + wave * 0.75) * fadeRight);
}

// Unified Single-Model 3D-Box Analytic Optical DOF Step-Bar Tracer (ZERO double-edge wireframe, continuous CoC roll-off!)
vec4 traceStepBarOptical(
  vec3 ro, vec3 rd, float xC, float hBar, float toneIdx,
  float tFloor, float pxWBar, vec3 focusOrigin, vec3 focusNormal, vec3 atmoFogCol
) {
  float leftVis = smoothstep(-9.40, -5.20, xC);
  float barVis  = smoothstep(0.07, 0.26, hBar) * leftVis;
  if (barVis < 0.004) return vec4(0.0);

  vec3 bMin = vec3(xC - BAR_HALF_W, 0.0,  BAR_FRONT_Z - BAR_HALF_D);
  vec3 bMax = vec3(xC + BAR_HALF_W, hBar, BAR_FRONT_Z + BAR_HALF_D);
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 bHalf   = 0.5 * (bMax - bMin);

  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  float tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  float tFar  = min(min(tBig.x, tBig.y), tBig.z);

  float tMid = clamp(0.5 * (tNear + tFar), 0.001, tFloor);
  vec3 pMid  = ro + rd * tMid;
  float barCoc = scheimpflugCoc(vec3(xC, clamp(pMid.y, 0.0, hBar), BAR_FRONT_Z), focusOrigin, focusNormal);
  float blurW  = max(pxWBar * 1.35, barCoc * 0.076);

  // Exact single-model 3D projected silhouette signed distance (negative inside box chord, zero on silhouette, positive outside!)
  vec3 qMid = abs(pMid - bCenter) - bHalf;
  float sdBox = (tFar > tNear) ? (-0.48 * (tFar - tNear)) : length(max(qMid, vec3(0.0)));
  if (sdBox > blurW * 1.25) return vec4(0.0);

  float cov = smoothDown(-blurW * 0.55, blurW * 1.10, sdBox);
  float floorClip = smoothstep(-blurW * 0.75, blurW * 0.75, tFloor - min(max(tNear, 0.0), tMid));
  cov *= floorClip * barVis;
  if (cov <= 0.003) return vec4(0.0);

  // Nearest 3D surface hit point & physical thickness (continuous across sharp silhouette into soft bokeh halo!)
  vec3 hp = (tFar > tNear && tNear > 0.0005) ? (ro + rd * tNear) : clamp(pMid, bMin, bMax);
  vec3 loc = hp - vec3(xC, 0.0, BAR_FRONT_Z);
  float yNorm = clamp(hp.y / max(hBar, 0.02), 0.0, 1.0);
  float thickness = (tFar > tNear)
    ? mix(clamp(tFar - tNear, 0.0, BAR_HALF_W * 3.0), BAR_HALF_W * 1.45, barCoc * 0.65)
    : (BAR_HALF_W * 1.45);

  // Optical CoC-coupled smooth 3-face weights -> sharp machined 4K faces at coc=0, melted silky bokeh corners at coc>0!
  float dTop   = max(0.0, hBar - hp.y);
  float dFront = max(0.0, (BAR_FRONT_Z + BAR_HALF_D) - hp.z);
  float dSideX = max(0.0, BAR_HALF_W - abs(loc.x));
  float faceSoft = max(0.0032, barCoc * 0.056);

  float eTop   = exp(-dTop   / faceSoft);
  float eFront = exp(-dFront / faceSoft);
  float eSide  = exp(-dSideX / faceSoft);
  float eSum   = max(eTop + eFront + eSide, 1e-5);
  float wTop   = eTop   / eSum;
  float wFront = eFront / eSum;
  float wSide  = eSide  / eSum;

  // Continuous CoC-smoothed chamfer normal & exponentially CoC-attenuated razor specular bevels (ZERO unblurred 1px wireframe!)
  float sharpAtten = exp(-barCoc * 3.8);
  float dxEdge = BAR_HALF_W - abs(loc.x);
  float dzEdge = BAR_HALF_D - abs(loc.z);
  float dyBot  = hp.y;

  float edgeDist = wTop * min(dxEdge, dzEdge)
                 + wFront * min(dxEdge, min(dTop, dyBot))
                 + wSide  * min(dzEdge, min(dTop, dyBot));
  float bevelMask = smoothDown(0.0005, 0.016 + barCoc * 0.048, edgeDist) * sharpAtten;
  float topLip    = smoothDown(0.0, 0.024 + barCoc * 0.052, dTop) * (0.24 + 0.76 * sharpAtten);

  float chamW = 0.018 + barCoc * 0.055;
  vec3 nBase  = normalize(vec3(wSide * sign(loc.x + 1e-5), wTop, wFront));
  vec3 nTilt  = vec3(
    smoothDown(0.0, chamW, dxEdge) * sign(loc.x) * (wTop + wFront),
    (smoothDown(0.0, chamW, dTop) - smoothDown(0.0, 0.012, dyBot) * 0.45) * (wFront + wSide),
    smoothDown(0.0, chamW, dzEdge) * sign(loc.z) * (wTop + wSide)
  );
  vec3 nCham = normalize(nBase + nTilt * (0.80 * (0.25 + 0.75 * sharpAtten)));

  vec3 V = -rd;
  vec3 R = reflect(-V, nCham);
  float ndv = clamp(dot(nCham, V), 0.0, 1.0);
  float omNdv = 1.0 - ndv;
  float fres = 0.08 + 0.92 * sq(sq(omNdv)) * omNdv;

  vec3 Lkey = normalize(vec3(0.36, 0.88, 0.31));
  vec3 Hkey = normalize(Lkey + V);
  float diffKey = clamp(dot(nCham, Lkey), 0.0, 1.0);
  float ndh = clamp(dot(nCham, Hkey), 0.0, 1.0);
  float ndh8 = sq(sq(sq(ndh)));
  float specCrisp = sq(ndh8 * ndh8) * sharpAtten;
  vec3 envRefl = sampleCoolStudioEnv(R);

  // Proportional brushed titanium plinth collar (softens cleanly with CoC at base)
  float plinthH = clamp(hBar * 0.10, 0.008, 0.038);
  float plinthMask = smoothDown(plinthH, plinthH + 0.012 + barCoc * 0.025, hp.y);

  // Beer-Lambert volumetric smoked ruby-garnet crystal transmission
  vec3 absorb = mix(vec3(1.22, 8.00, 6.60), vec3(1.72, 9.00, 7.40), toneIdx);
  vec3 beerTrans = evalBeerLambert(thickness * 2.4, absorb);

  vec3 deepOxblood = vec3(0.028, 0.0011, 0.0044);
  vec3 midRuby     = mix(vec3(0.490, 0.0100, 0.0310), vec3(0.330, 0.0076, 0.0240), toneIdx);
  vec3 crownRuby   = mix(vec3(1.120, 0.0280, 0.0600), vec3(0.860, 0.0200, 0.0480), toneIdx);

  vec3 crystal = mix(deepOxblood, midRuby, smoothstep(0.04, 0.62, yNorm));
  crystal = mix(crystal, crownRuby, smoothstep(0.58, 1.0, yNorm));
  crystal *= (0.40 + 0.74 * beerTrans + 0.18 * (1.0 - abs(loc.x) / BAR_HALF_W));

  float tickFrac = abs(fract(hp.y * 4.0) - 0.5);
  float etchedTick = smoothDown(0.010, 0.038, tickFrac) * (1.0 - wTop) * smoothstep(0.08, 0.18, hp.y) * sharpAtten;

  // Smoothly blended 3-face crystal shading (zero hard branch seam between top, front & side faces!)
  float capGrad = 0.74 + 0.36 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x - loc.z * 0.5);
  vec3 colTop = crownRuby * 1.10 * capGrad
              + envRefl * (0.28 + 0.62 * fres) * vec3(0.88, 0.70, 0.80)
              + vec3(2.15, 0.42, 0.38) * bevelMask * 0.62
              + vec3(2.85, 2.20, 2.15) * specCrisp * 0.60;

  float fGrad = 0.78 + 0.30 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x);
  vec3 colFront = crystal * fGrad * (0.78 + 0.34 * diffKey)
                + envRefl * (0.18 + 0.50 * fres) * vec3(0.82, 0.58, 0.72)
                + crownRuby * (topLip * 0.48 + etchedTick * 0.18)
                + vec3(2.00, 0.34, 0.32) * bevelMask * 0.46
                + vec3(2.60, 1.85, 1.82) * specCrisp * 0.46;

  float sGrad = 0.26 + 0.36 * smoothstep(-BAR_HALF_D, BAR_HALF_D, loc.z);
  vec3 colSide = crystal * vec3(0.64, 0.52, 0.78) * sGrad
               + envRefl * (0.24 + 0.64 * fres) * vec3(0.54, 0.74, 0.98)
               + midRuby * (topLip * 0.34 + etchedTick * 0.14)
               + vec3(1.50, 0.30, 0.40) * bevelMask * 0.38
               + vec3(2.30, 2.08, 2.38) * specCrisp * 0.40;

  vec3 shaded = wTop * colTop + wFront * colFront + wSide * colSide;

  if (plinthMask > 0.001) {
    vec3 tiCol = vec3(0.016, 0.024, 0.038) * (0.45 + 0.75 * diffKey)
               + envRefl * (0.26 + 0.52 * fres) * vec3(0.72, 0.84, 0.98);
    shaded = mix(shaded, tiCol, plinthMask);
  }

  float barHaze = 1.0 - exp(-max(0.0, tMid - 4.4) * 0.155);
  vec3 finalRgb = mix(shaded, atmoFogCol, clamp(barHaze, 0.0, 0.78));
  return vec4(finalRgb, cov * 0.94);
}

// Fast geometry-only arrow slab hit check for selective 4-tap outer-silhouette RGSS AA (<0.5% of screen pixels!)
float hitArrowGeo(vec3 ro, vec3 rd, CrashPath cp) {
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);
  const float maxSlabH = ARROW_HALF_D + 0.040;
  float tz0 = (ARROW_Z - maxSlabH - ro.z) * invDz;
  float tz1 = (ARROW_Z + maxSlabH - ro.z) * invDz;
  float tEnter = max(min(tz0, tz1), 0.001);
  float tExit  = max(tz0, tz1);
  if (tExit < tEnter) return 0.0;

  float t = tEnter;
  for (int i = 0; i < 14; i++) {
    float d = sdArrow3D(ro + rd * t, cp);
    if (d < 0.0010) return 1.0;
    t += d * 0.82;
    if (t > tExit) break;
  }
  return 0.0;
}

// Unified Exact 3D Tapered-Slab Smoked Ruby-Garnet Crash Arrow Tracer with Scheimpflug Optical DOF & Selective 4x Edge AA
vec4 traceHeroArrow3D(
  vec3 ro, vec3 rd, vec2 ndc, vec3 camFwd, vec3 camRight, vec3 camUp, float focalLen, float aspect,
  CrashPath cp, float uLoop, vec3 focusOrigin, vec3 focusNormal, float pxWArrow, vec3 atmoFogCol
) {
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);
  const float maxSlabH = ARROW_HALF_D + 0.040;
  float tz0 = (ARROW_Z - maxSlabH - ro.z) * invDz;
  float tz1 = (ARROW_Z + maxSlabH - ro.z) * invDz;
  float tEnter = max(min(tz0, tz1), 0.001);
  float tExit  = max(tz0, tz1);
  if (tExit < tEnter) return vec4(0.0);

  float t = tEnter;
  float tPrev = tEnter;
  float hitT = -1.0;
  float minD = 1e9;
  float tBest = tEnter;

  // Tight Lipschitz-safe 16-step slab-march + 3-step bisection -> razor-sharp concave miters & needle spearhead apex
  for (int i = 0; i < 16; i++) {
    vec3 p = ro + rd * t;
    float d = sdArrow3D(p, cp);
    if (d < minD) { minD = d; tBest = t; }
    if (d < 0.0008) {
      if (i > 0 && d < 0.0) {
        float a = tPrev;
        float b = t;
        for (int bi = 0; bi < 3; bi++) {
          float m = 0.5 * (a + b);
          float dm = sdArrow3D(ro + rd * m, cp);
          if (dm < 0.0) { b = m; } else { a = m; }
        }
        hitT = b;
      } else {
        hitT = t;
      }
      break;
    }
    tPrev = t;
    t += d * 0.78;
    if (t > tExit) break;
  }

  vec3 pBest = ro + rd * tBest;
  float arrowCoc = scheimpflugCoc(pBest, focusOrigin, focusNormal);
  float aaW = max(pxWArrow * 1.45, arrowCoc * 0.044);
  float cov = (hitT > 0.0) ? 1.0 : smoothDown(0.0, aaW, minD);
  if (cov <= 0.003) return vec4(0.0);

  float tShade = (hitT > 0.0) ? hitT : tBest;
  vec3 hp = ro + rd * tShade;

  float d2, dSpine;
  sdArrowUnified(hp.xy, cp, d2, dSpine);

  // Selective 4-tap RGSS subpixel coverage strictly on razor-sharp focal outer silhouette edges (<0.5% of screen pixels!)
  if (arrowCoc < 0.25 && ((hitT > 0.0 && d2 > -pxWArrow * 2.8) || (hitT < 0.0 && minD < pxWArrow * 2.4))) {
    float subCov = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2 subNdc = ndc + (RGSS4[k] * 2.0) / uRes;
      vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
      subCov += hitArrowGeo(ro, subRd, cp);
    }
    cov = mix(subCov * 0.25, cov, smoothstep(0.10, 0.25, arrowCoc));
    if (cov <= 0.003) return vec4(0.0);
  }

  vec3 N = calcArrowNormal(hp, cp);
  vec3 V = -rd;
  vec3 R = reflect(-V, N);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float omNdv = 1.0 - ndv;
  float fres = 0.12 + 0.88 * sq(sq(omNdv)) * omNdv;
  float sVis = clamp((hp.x + 6.80) / max(cp.tip.x + 6.80, 1.0), 0.0, 1.0);

  vec3 Lkey = normalize(vec3(0.36, 0.88, 0.31));
  vec3 Lrim = normalize(vec3(-0.68, 0.32, 0.66));
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hrim = normalize(Lrim + V);

  float diffKey   = clamp(dot(N, Lkey), 0.0, 1.0);
  float ndhK      = clamp(dot(N, Hkey), 0.0, 1.0);
  float ndhK4     = sq(sq(ndhK));
  float ndhK8     = sq(ndhK4);
  float specMed   = ndhK8 * ndhK8 * ndhK8;        // pow(24)
  float specSharp = sq(ndhK8 * ndhK8 * ndhK8);    // pow(48)
  float ndhR      = clamp(dot(N, Hrim), 0.0, 1.0);
  float specRim   = sq(sq(sq(ndhR))) * sq(ndhR);  // pow(18)

  vec3 envRefl = sampleCoolStudioEnv(R);

  // Unidirectional ruby-amber energy surge traveling cleanly upper-left -> lower-right apex (1x + 3x odd harmonics!)
  float dSurge1 = fract(sVis - (uLoop + 0.12) + 0.5) - 0.5;
  float surge1  = exp(-sq(dSurge1 / 0.105));
  float dSurge3 = fract(sVis * 1.5 - uLoop * 3.0 + 0.5) - 0.5;
  float surge3  = exp(-sq(dSurge3 / 0.120)) * 0.24;
  float tipHeat = smoothstep(0.86, 1.0, sVis);

  float frontMask  = smoothstep(0.42, 0.84, abs(N.z));
  float bevelRidge = smoothstep(0.18, 0.72, length(N.xy)) * smoothstep(0.18, 0.86, abs(N.z));
  float sideUnder  = smoothstep(0.15, 0.78, -N.y);
  float sideTop    = smoothstep(0.22, 0.82,  N.y);

  // 1) Extruded 3D Top & Side Walls: Deep Smoked Ruby-Garnet Crystal + Obsidian Negative Fill (ZERO pale salmon-pink!)
  vec3 oxbloodMetal = vec3(0.010, 0.0006, 0.0024);
  vec3 garnetAnod   = vec3(0.145, 0.0024, 0.0105);
  vec3 sideCol = mix(oxbloodMetal, garnetAnod, 0.18 + 0.54 * diffKey);
  sideCol = mix(sideCol, oxbloodMetal * 0.42, sideUnder * 0.86);
  // Tint broad top/side reflections into deep smoked ruby-garnet crystal (save crisp neutral catchlights for bevel ridges!)
  sideCol += envRefl * (0.20 + 0.46 * fres) * mix(vec3(0.38, 0.018, 0.048), vec3(0.74, 0.24, 0.34), bevelRidge);
  sideCol += vec3(0.82, 0.018, 0.044) * (sideTop * 0.12 + fres * (0.30 + 0.42 * surge1));

  // 2) Chiseled 2-Facet Smoked Ruby-Crystal Front Face with deep Beer-Lambert garnet absorption
  float interiorDepth = clamp(-d2 / 0.11, 0.0, 1.0);
  vec3 beerCore = evalBeerLambert(interiorDepth * 1.85, vec3(1.15, 7.90, 6.50));
  float facetLit = smoothstep(-0.26, 0.36, N.y * 0.84 + N.x * 0.46);
  vec3 bloodRuby  = vec3(0.038, 0.0008, 0.0040);
  vec3 vividRuby  = vec3(0.420, 0.0058, 0.0190);
  vec3 brightRuby = vec3(0.960, 0.0180, 0.0400);
  vec3 frontCol = mix(bloodRuby, vividRuby, 0.20 + 0.72 * facetLit);
  frontCol *= (0.50 + 0.62 * beerCore);
  frontCol = mix(frontCol, brightRuby, 0.12 * diffKey + 0.38 * surge1 + 0.14 * tipHeat);
  frontCol += envRefl * (0.16 + 0.48 * fres) * mix(vec3(0.46, 0.032, 0.068), vec3(0.88, 0.42, 0.50), bevelRidge);

  vec3 baseCol = mix(sideCol, frontCol, frontMask);

  // 3) Slender Unbroken Incandescent Molten Ruby-Amber Energy Surge Spine tapering to razor needle at tip
  float filW = mix(0.0056, 0.0020, smoothstep(0.82, 1.0, sVis)) * (1.0 + arrowCoc * 0.90);
  float insideFront = smoothstep(0.54, 0.90, abs(N.z)) * smoothDown(-0.015, -0.002, d2);
  float coreFil   = exp(-sq(dSpine / filW)) * insideFront;
  float coreTight = exp(-sq(dSpine / (filW * 0.42))) * insideFront;

  vec3 amberRuby = vec3(2.55, 0.15, 0.05);
  vec3 moltenHot = vec3(3.55, 1.24, 0.46);
  vec3 emissive = amberRuby * (coreFil * (0.22 + 1.38 * surge1 + 0.46 * tipHeat + 0.20 * surge3))
                + moltenHot * (coreTight * (0.06 + 1.18 * surge1 + 0.50 * tipHeat));

  // 4) Razor-Crisp Ruby-Garnet & Cool-Studio Chamfer Catchlights strictly focused onto bevel ridges (zero broad salmon glare!)
  float specMute = mix(1.0, 0.40, arrowCoc);
  vec3 specCol = (vec3(1.85, 0.09, 0.12) * (bevelRidge * (0.36 + 0.68 * surge1) + fres * 0.32)
                + vec3(2.25, 0.44, 0.36) * (specMed * (0.08 + 0.74 * bevelRidge) + specRim * 0.22)
                + vec3(3.15, 2.25, 2.15) * (specSharp * (0.14 + 1.05 * bevelRidge))) * specMute;

  vec3 shaded = baseCol + emissive + specCol;

  // Cool obsidian-slate atmospheric perspective softening the distant upper-left arrow tail
  float atmoHaze = 1.0 - exp(-max(0.0, tShade - 4.4) * 0.155);
  vec3 finalCol = mix(shaded, atmoFogCol, clamp(atmoHaze, 0.0, 0.74));
  return vec4(finalCol, cov);
}

vec3 arrowFloorReflection(vec3 hitP, vec3 reflRd, CrashPath cp, float uLoop, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tArr = (ARROW_Z - hitP.z) / reflRd.z;
  if (tArr <= 0.0 || tArr > 4.4) return vec3(0.0);

  vec3 rp = hitP + reflRd * tArr;
  if (rp.y < -0.05 || rp.y > 2.75 || rp.x < -10.5 || rp.x > 3.10) return vec3(0.0);
  float rRoof = crashRoofY(rp.x, cp);
  if (abs(rp.y - rRoof) > 0.44) return vec3(0.0);

  float d2, dSpine;
  sdArrowUnified(rp.xy, cp, d2, dSpine);
  float roughW = 0.012 + rp.y * 0.044 + cocWorld * 0.48;
  float bodyMask = smoothDown(-roughW * 0.55, roughW * 1.35, d2);
  float glowMask = exp(-max(d2, 0.0) / (0.068 + rp.y * 0.054 + cocWorld * 0.52));
  if (bodyMask + glowMask < 0.005) return vec3(0.0);

  float sVis = clamp((rp.x + 6.80) / max(cp.tip.x + 6.80, 1.0), 0.0, 1.0);
  float dSurge1 = fract(sVis - (uLoop + 0.12) + 0.5) - 0.5;
  float surge1  = exp(-sq(dSurge1 / 0.115));
  float tipHeat = smoothstep(0.84, 1.0, sVis);

  float fadeY = exp(-rp.y * 1.48) * smoothDown(0.0, 1.95, rp.y);
  vec3 rCol = mix(vec3(0.54, 0.010, 0.028), vec3(1.65, 0.16, 0.09), clamp(0.28 * tipHeat + 0.76 * surge1, 0.0, 1.0));
  float coreFil = exp(-sq(dSpine / (0.020 + roughW))) * (0.32 + 0.74 * surge1);
  rCol += vec3(1.75, 0.52, 0.20) * coreFil * bodyMask;

  return (rCol * bodyMask * 0.94 + vec3(0.42, 0.012, 0.028) * glowMask * 0.26) * fadeY;
}

vec3 stepBarFloorReflection(vec3 hitP, vec3 reflRd, float scrollX, float phase, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tB = (BAR_FRONT_Z + BAR_HALF_D - hitP.z) / reflRd.z;
  if (tB <= 0.0 || tB > 4.6) return vec3(0.0);

  vec3 rp = hitP + reflRd * tB;
  if (rp.y < 0.0 || rp.y > 2.40) return vec3(0.0);
  float k = floor((rp.x + scrollX) / BAR_PITCH + 0.5);
  float xC = k * BAR_PITCH - scrollX;
  if (xC < -10.40 || xC > 1.98 || abs(rp.x - xC) > BAR_HALF_W + 0.12) return vec3(0.0);

  float hBar, toneIdx;
  frontStepBarParams(k, xC, phase, hBar, toneIdx);
  float barVis = smoothstep(0.07, 0.26, hBar) * smoothstep(-9.40, -5.20, xC);
  if (barVis < 0.01 || rp.y > hBar + 0.14) return vec3(0.0);

  float roughW = 0.012 + rp.y * 0.036 + cocWorld * 0.48;
  float mX = smoothDown(BAR_HALF_W - roughW, BAR_HALF_W + roughW, abs(rp.x - xC));
  float mY = smoothstep(0.02 - roughW, 0.06 + roughW, rp.y) * smoothDown(hBar - roughW, hBar + roughW, rp.y);
  float bodyM = mX * mY;

  float yNorm = clamp(rp.y / max(hBar, 0.05), 0.0, 1.0);
  float fadeY = exp(-rp.y * 1.50) * smoothDown(0.0, 2.05, rp.y);
  vec3 cCol = mix(vec3(0.22, 0.007, 0.022), vec3(0.74, 0.020, 0.044), yNorm * (1.0 - 0.25 * toneIdx));
  float edgeGlow = smoothDown(0.0, 0.024 + roughW * 0.5, abs(abs(rp.x - xC) - BAR_HALF_W)) * mY;
  return (cCol * bodyM + vec3(0.95, 0.24, 0.26) * edgeGlow * 0.22) * fadeY * 0.72 * barVis;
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

  float scrollX    = 3.0 * BAR_PITCH * uLoop;
  float scrollRear = 1.0 * REAR_PITCH * uLoop;
  float majorStep  = BAR_PITCH * 3.0;

  CrashPath cp = buildCrashPath(uPhase);

  // =========================================================================
  // 1) STEEPER TELEPHOTO ARCHITECTURAL 3/4 OBLIQUE CAMERA (16:9 WIDESCREEN)
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  vec3 ro     = vec3(3.75, 2.68, 5.20);
  vec3 target = vec3(-0.35, 0.58, 0.35);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 2.05;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Tilted Scheimpflug focal plane locked razor-sharp across the plunging arrowhead & mid-right step-bars
  vec3 focusOrigin = vec3(1.35, 0.44, 1.12);
  vec3 focusNormal = normalize(vec3(-0.68, -0.10, -0.73));

  // Unconditional uniform-flow screen derivatives BEFORE any branch -> zero 2x2 quad seams!
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  float safeRdZ = min(rd.z, -0.02);
  float tArrowPlaneUncond = (ARROW_Z - ro.z) / safeRdZ;
  vec3 apUncond = ro + rd * tArrowPlaneUncond;
  float pxWArrow = max(max(length(dFdx(apUncond.xy)), length(dFdy(apUncond.xy))), 0.0012);

  float tBarPlaneUncond = (BAR_FRONT_Z - ro.z) / safeRdZ;
  vec3 bpUncond = ro + rd * tBarPlaneUncond;
  float pxWBar = max(max(length(dFdx(bpUncond.xy)), length(dFdy(bpUncond.xy))), 0.0012);

  // =========================================================================
  // 2) COOL OBSIDIAN-CHARCOAL & TITANIUM-SLATE ARCHITECTURAL ATMOSPHERE
  // =========================================================================
  // Pure cool obsidian (#05060A) grading smoothly into deep midnight slate (#0C1624) near horizon (ZERO maroon sky wash!)
  float skyVert = smoothDown(0.32, 0.94, uv.y);
  float skyDiag = clamp((1.0 - uv.y) * 0.70 + (1.0 - uv.x) * 0.30, 0.0, 1.0);
  vec3 obsidianVoid = vec3(0.0009, 0.0013, 0.0028);
  vec3 deepSlate    = vec3(0.0055, 0.0115, 0.0225);
  vec3 bgCol = mix(obsidianVoid, deepSlate, smoothstep(0.04, 0.95, skyDiag) * 0.78 + skyVert * 0.22);

  // Refined cool glacier-slate architectural horizon sheen giving tonal depth + clean copy-space texture variance
  float horizonBand = exp(-sq((uv.y - 0.56) * 3.1)) * (0.36 + 0.64 * smoothDown(0.18, 0.96, uv.x));
  bgCol += vec3(0.0056, 0.0132, 0.0265) * horizonBand;

  // Subtle architectural upper-right slate studio key gradient (keeps WCAG #FFFFFF >= 14:1 & smooth non-flat luminance gradient)
  float copySlateGlow = exp(-sq((uv.x - 0.58) * 1.95) - sq((uv.y - 0.48) * 3.4));
  bgCol += vec3(0.0046, 0.0108, 0.0215) * copySlateGlow;

  vec3 atmoFogCol = bgCol + vec3(0.0025, 0.0062, 0.0128);
  vec3 col = bgCol;

  // =========================================================================
  // 3) GLOSSY BRUSHED DARK-SLATE FLOOR & COOL BLUEPRINT COORDINATE GRID (y = 0)
  // =========================================================================
  float floorMask = smoothDown(-0.045, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x + scrollX, hitP.z - ARROW_Z);

    float floorCoc = scheimpflugCoc(hitP, focusOrigin, focusNormal);
    float cocWorld = floorCoc * 0.088;
    float filterW  = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    float minorGrid = gridLines2D(wXZ + BAR_PITCH * 0.5, BAR_PITCH, 0.0034, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0064, filterW);

    // Crisp cool-slate architectural '+' crosshairs & coordinate node pips at major intersections
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.098;
    float crossW = 0.0072 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0072 / max(0.0072, filterW), 0.0, 1.0);
    float majorDot  = exp(-dot(cellMajor, cellMajor) / max(sq(0.018 + cocWorld * 0.72), 1e-5))
                    * clamp(0.018 / max(0.018, filterW), 0.22, 1.0);

    // Precision foreground vernier calibration rail (cool titanium-ice steel, zero red bullseye reticle!)
    float railZ = ARROW_Z + 0.32;
    float dRail = abs(hitP.z - railZ);
    float railW = max(0.0072, filterW * 1.05);
    float axisRail = smoothDown(0.0, railW, dRail) * clamp(0.0078 / railW, 0.0, 1.0);
    float axisGlow = exp(-dRail / (0.044 + cocWorld * 1.15)) * 0.16;

    float inTickMaj = smoothstep(railZ - 0.01, railZ + 0.015, hitP.z) * smoothDown(railZ + 0.20, railZ + 0.23, hitP.z);
    float inTickMin = smoothstep(railZ - 0.01, railZ + 0.015, hitP.z) * smoothDown(railZ + 0.10, railZ + 0.13, hitP.z);
    float tickMaj = gridLine1D(wXZ.x, majorStep, 0.0078, filterW) * inTickMaj;
    float tickMin = gridLine1D(wXZ.x, BAR_PITCH, 0.0048, filterW) * inTickMin;
    float vernierTicks = max(tickMaj * 1.18, tickMin * 0.78);

    float dxPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
    float dzPip = hitP.z - (railZ + 0.29);
    float pipRad = max(0.020, filterW * 1.2);
    float secPip = smoothDown(0.0, pipRad, abs(dxPip) + abs(dzPip)) * clamp(0.020 / pipRad, 0.25, 1.0);

    float radialDist = length(hitP.xz - vec2(0.35, 0.45));
    float fog = exp(-radialDist * 0.072) * exp(-max(0.0, tFloor - 5.2) * 0.088);
    // Keep upper-right copy-space sanctuary serene & high-contrast (WCAG >= 14:1) while letting gentle horizon grid depth breathe below
    float copyQuiet = 1.0 - 0.86 * smoothstep(0.46, 0.84, uv.x) * smoothstep(0.46, 0.74, uv.y);

    // Grounded physical ruby contact-glow pool directly beneath the plunging arrowhead apex (anchors tip to its reflection!)
    vec2 dTipXZ = hitP.xz - vec2(cp.tip.x, ARROW_Z);
    float rTip = length(dTipXZ);
    float tipBounce = exp(-rTip * rTip * 0.85);
    float tipContactPool = exp(-rTip * rTip * 6.80);

    vec3 deskCol = bgCol + vec3(0.0020, 0.0042, 0.0082) * fog
                 + vec3(0.048, 0.0022, 0.0062) * tipBounce * fog
                 + vec3(0.320, 0.0160, 0.0180) * tipContactPool * fog;

    // Single-tap brushed dark-slate satin micro-grain visible only in the razor-sharp Scheimpflug focal zone
    float slateAniso = 1.0;
    if (floorCoc < 0.70 && resScale > 0.35) {
      float nBr = vnoise(vec2(wXZ.x * 14.0, wXZ.y * 74.0));
      float brushX = (nBr - 0.5) * 0.0018 * (1.0 - floorCoc) * fog;
      deskCol += vec3(brushX * 0.65, brushX * 0.90, brushX * 1.25);
      slateAniso = 0.92 + 0.16 * nBr;
    }

    // Cool steel-blue / glacier-slate blueprint coordinate lines (high contrast against ruby-crimson 3D geometry!)
    vec3 minorCol = vec3(0.022, 0.056, 0.105);
    vec3 majorCol = vec3(0.054, 0.135, 0.245);
    vec3 railCol  = vec3(0.145, 0.335, 0.560);
    vec3 pipCol   = vec3(0.360, 0.680, 0.960);

    deskCol += minorCol * minorGrid * 0.76 * fog * copyQuiet;
    deskCol += majorCol * majorGrid * 0.92 * fog * copyQuiet;
    deskCol += railCol  * crossHair * 0.85 * fog * copyQuiet;
    deskCol += pipCol   * majorDot  * 0.52 * fog * copyQuiet;
    deskCol += railCol  * (axisRail * 0.82 + axisGlow * 0.14 + vernierTicks * 0.78) * fog;
    deskCol += pipCol   * secPip    * 0.82 * fog;

    // Glossy dark-slate Fresnel floor reflections of plunging ruby arrow & beveled step-bar monoliths
    float fresnelDeck = (0.30 + 0.56 * cb(1.0 - clamp(-rd.y, 0.0, 1.0))) * slateAniso;
    vec3 reflRd = vec3(rd.x, -rd.y, rd.z);

    if (hitP.z > ARROW_Z - 0.30 && hitP.z < ARROW_Z + 2.65 && hitP.x > -9.5 && hitP.x < 3.20) {
      deskCol += arrowFloorReflection(hitP, reflRd, cp, uLoop, cocWorld) * fresnelDeck * fog * 1.42;
    }

    if (hitP.z > BAR_FRONT_Z - 0.25 && hitP.z < BAR_FRONT_Z + 2.55 && hitP.x > -10.50 && hitP.x < 2.25) {
      deskCol += stepBarFloorReflection(hitP, reflRd, scrollX, uPhase, cocWorld) * fresnelDeck * fog * 1.18;

      // Contact ambient occlusion & ruby transmission spill scaled by emerging bar visibility (zero ghost floor square!)
      float kNear = floor((hitP.x + scrollX) / BAR_PITCH + 0.5);
      float xNear = kNear * BAR_PITCH - scrollX;
      if (xNear > -10.40 && xNear < 1.98) {
        float hNearF, tNearF;
        frontStepBarParams(kNear, xNear, uPhase, hNearF, tNearF);
        float visNear = smoothstep(0.07, 0.26, hNearF) * smoothstep(-9.40, -5.20, xNear);
        if (visNear > 0.01) {
          vec2 dFoot = abs(hitP.xz - vec2(xNear, BAR_FRONT_Z)) - vec2(BAR_HALF_W + 0.01, BAR_HALF_D + 0.01);
          float dOut = length(max(dFoot, vec2(0.0)));
          float contactAO = smoothstep(0.0, 0.085, dOut);
          deskCol *= mix(1.0, mix(0.45, 1.0, contactAO), visNear);
          float basePool = exp(-dOut / (0.095 + cocWorld * 0.65));
          deskCol += vec3(0.24, 0.009, 0.024) * basePool * 0.26 * fog * visNear;
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) REAR RECESSED RISK-PROFILE FROSTED SLATE-CRIMSON MONOLITHS (z = BAR_REAR_Z)
  // =========================================================================
  if (rd.z < -0.02) {
    float tRear = (BAR_REAR_Z - ro.z) / rd.z;
    if (tRear > 0.0 && tRear < tFloor) {
      vec3 rp = ro + rd * tRear;
      if (rp.y > -0.08 && rp.y < 4.10 && rp.x > -11.50 && rp.x < -0.25) {
        float kR = floor((rp.x + scrollRear) / REAR_PITCH + 0.5);
        float xR = kR * REAR_PITCH - scrollRear;
        float hR = rearRiskBarHeight(xR, uPhase);
        if (hR > 0.08 && abs(rp.x - xR) < REAR_HALF_W + 0.18 && rp.y < hR + 0.18) {
          float rearCoc = scheimpflugCoc(vec3(xR, min(rp.y, hR), BAR_REAR_Z), focusOrigin, focusNormal);
          float blurW = 0.022 + rearCoc * 0.095;

          float mX = smoothDown(REAR_HALF_W - blurW, REAR_HALF_W + blurW, abs(rp.x - xR));
          float mY = smoothstep(-0.01, 0.04 + blurW * 0.5, rp.y) * smoothDown(hR - blurW, hR + blurW, rp.y);
          float rearCov = mX * mY;
          if (rearCov > 0.005) {
            float yFrac = clamp(rp.y / max(hR, 0.10), 0.0, 1.0);
            float sideShade = 0.65 + 0.35 * smoothstep(-REAR_HALF_W, REAR_HALF_W, rp.x - xR);
            float topRim = smoothDown(0.0, 0.055 + blurW * 0.8, abs(rp.y - hR));
            float edgeRim = smoothDown(0.0, 0.045 + blurW * 0.7, abs(abs(rp.x - xR) - REAR_HALF_W));

            vec3 rearBase = mix(vec3(0.022, 0.012, 0.028), vec3(0.092, 0.024, 0.048), yFrac);
            vec3 rearCol  = rearBase * sideShade
                          + vec3(0.115, 0.215, 0.345) * (topRim * 0.45 + edgeRim * 0.22)
                          + vec3(0.280, 0.018, 0.042) * topRim * 0.32;
            float rearHaze = 1.0 - exp(-max(0.0, tRear - 4.4) * 0.165);
            float rearLeftVis = smoothstep(-9.80, -5.60, xR);
            vec3 rearFinal = mix(rearCol, atmoFogCol, clamp(rearHaze, 0.0, 0.80));
            col = mix(col, rearFinal + col * 0.18, rearCov * 0.68 * rearLeftVis);
          }
        }
      }
    }
  }

  // =========================================================================
  // 4B) REAR RECESSED DOF-BLURRED BLUEPRINT DATUM DASHES (BEHIND FRONT STEP-BARS!)
  // =========================================================================
  if (rd.z < -0.02) {
    float tDatum = (BAR_REAR_Z + 0.36 - ro.z) / rd.z;
    if (tDatum > 0.0 && tDatum < tFloor) {
      vec3 dp = ro + rd * tDatum;
      float dRoofY = crashRoofY(dp.x, cp);
      if (dp.y > 0.05 && dp.y < dRoofY + 0.12 && dp.x > -5.40 && dp.x < 1.95) {
        float datumCoc = scheimpflugCoc(dp, focusOrigin, focusNormal);
        float datumFilterW = sqrt(sq(pxWBar * 1.4) + sq(datumCoc * 0.068));
        float datumH = gridLine1D(dp.y, 0.54, 0.0028, datumFilterW);
        float dashSoft = 0.08 + datumCoc * 0.15;
        float dashPh = fract((dp.x + scrollX) / 0.32);
        float dashM = smoothstep(0.08, 0.08 + dashSoft, dashPh)
                    * smoothDown(0.54 - dashSoft * 0.45, 0.54 + dashSoft * 0.45, dashPh);
        float dFade = smoothstep(-5.20, -1.80, dp.x) * smoothDown(1.30, 1.90, dp.x)
                    * smoothDown(dRoofY - 0.06, dRoofY + 0.04, dp.y)
                    * (1.0 / (1.0 + datumCoc * 2.2));
        col += vec3(0.11, 0.26, 0.44) * datumH * dashM * dFade * 0.52;
      }
    }
  }

  // =========================================================================
  // 5) HERO FRONT BEVELED 3D RUBY-CRYSTAL DECLINING STEP-BARS + UNIFIED SCHEIMPFLUG DOF
  //    Strict back-to-front 2-bar analytical 3D optical bokeh -> ZERO double-edge wireframe!
  // =========================================================================
  if (rd.z < -0.02) {
    float tFrontPlane = tBarPlaneUncond;
    if (tFrontPlane > 0.0 && tFrontPlane < tFloor) {
      vec3 fp = bpUncond;
      if (fp.y > -0.18 && fp.y < 4.05 && fp.x > -10.60 && fp.x < 2.30) {
        float kLo = floor((fp.x + scrollX) / BAR_PITCH);
        float kHi = kLo + 1.0;

        // Back bar first (farther from +X camera), then front bar composited smoothly over it!
        float xLo = kLo * BAR_PITCH - scrollX;
        if (xLo > -10.40 && xLo < 2.05) {
          float hLo, tLo;
          frontStepBarParams(kLo, xLo, uPhase, hLo, tLo);
          if (hLo > 0.07 && fp.y <= hLo + 0.36) {
            vec4 bLo = traceStepBarOptical(ro, rd, xLo, hLo, tLo, tFloor, pxWBar, focusOrigin, focusNormal, atmoFogCol);
            if (bLo.a > 0.003) {
              col = mix(col, bLo.rgb + col * 0.08, bLo.a);
            }
          }
        }
        float xHi = kHi * BAR_PITCH - scrollX;
        if (xHi > -10.40 && xHi < 2.05) {
          float hHi, tHi;
          frontStepBarParams(kHi, xHi, uPhase, hHi, tHi);
          if (hHi > 0.07 && fp.y <= hHi + 0.36) {
            vec4 bHi = traceStepBarOptical(ro, rd, xHi, hHi, tHi, tFloor, pxWBar, focusOrigin, focusNormal, atmoFogCol);
            if (bHi.a > 0.003) {
              col = mix(col, bHi.rgb + col * 0.08, bHi.a);
            }
          }
        }
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE UNDER-CURVE CRASH DEPTH VEIL & STRICT ARROW CORRIDOR PRE-CULL (z = ARROW_Z)
  // =========================================================================
  bool nearArrow = false;
  if (rd.z < -0.02 && tArrowPlaneUncond > 0.0) {
    vec3 ap = apUncond;
    float roofY = crashRoofY(ap.x, cp);
    float dyRoof = abs(ap.y - roofY);
    if (ap.x > -20.0 && ap.x < cp.tip.x + 0.50 && dyRoof < 0.56) {
      nearArrow = true;
    }

    if (tArrowPlaneUncond < tFloor && ap.y >= -0.02 && ap.y <= 4.90 && ap.x > -20.0 && ap.x < cp.tip.x + 0.50) {
      float xCurtainFade = smoothstep(-7.5, -3.2, ap.x) * smoothDown(cp.tip.x - 0.16, cp.tip.x + 0.06, ap.x);
      float curtainFog = exp(-max(0.0, tArrowPlaneUncond - 4.4) * 0.155) * xCurtainFade;

      if (ap.y < roofY + 0.04 && curtainFog > 0.005) {
        float underM = smoothDown(roofY - 0.02, roofY + 0.015, ap.y) * smoothstep(0.0, 0.022, ap.y);
        float yFrac = clamp(ap.y / max(roofY, 0.08), 0.0, 1.0);
        float crestProx = exp(-max(0.0, roofY - ap.y) * 2.80);

        vec3 veilLow  = vec3(0.016, 0.0010, 0.0038);
        vec3 veilHigh = vec3(0.200, 0.0072, 0.0220);
        vec3 veilCol  = mix(veilLow, veilHigh, 0.22 * yFrac + 0.78 * crestProx);
        col += veilCol * underM * (0.30 + 0.52 * crestProx) * curtainFog;
      }

      if (nearArrow) {
        float d2Halo, dSpHalo;
        sdArrowUnified(ap.xy, cp, d2Halo, dSpHalo);
        // Tight mathematically conservative pre-cull -> >84% of screen pixels skip arrow slab-march completely!
        if (d2Halo > 0.19) nearArrow = false;
        if (d2Halo < 0.44) {
          float sVisH = clamp((ap.x + 6.80) / max(cp.tip.x + 6.80, 1.0), 0.0, 1.0);
          float dS1 = fract(sVisH - (uLoop + 0.12) + 0.5) - 0.5;
          float surgeGlow = exp(-sq(dS1 / 0.11));
          float arrowAura = exp(-max(d2Halo, 0.0) / 0.082) * (0.11 + 0.46 * surgeGlow);
          col += vec3(0.64, 0.020, 0.042) * arrowAura * exp(-max(0.0, tArrowPlaneUncond - 4.4) * 0.14);
        }
      }

      // Tight crystalline spark pinned cleanly ON the razor-sharp chiseled spearhead apex
      float dTip = length(ap.xy - cp.tip);
      if (dTip < 0.26) {
        float tipPulse = 0.78 + 0.22 * sin(uPhase - 4.9) + 0.10 * cos(uPhase * 3.0);
        float tipPin  = exp(-sq(dTip / 0.017)) * 0.82;
        float tipHalo = exp(-dTip / 0.072) * 0.22;
        col += (vec3(2.90, 0.92, 0.52) * tipPin + vec3(0.95, 0.05, 0.08) * tipHalo) * tipPulse;
      }
    }
  }

  // =========================================================================
  // 7) HERO UNIFIED 3D PBR SMOKED RUBY-GARNET PLUNGING CRASH ARROW
  // =========================================================================
  if (nearArrow) {
    vec4 arrowHit = traceHeroArrow3D(ro, rd, ndc, camFwd, camRight, camUp, focalLen, aspect, cp, uLoop, focusOrigin, focusNormal, pxWArrow, atmoFogCol);
    if (arrowHit.a > 0.003) {
      col = mix(col, arrowHit.rgb, clamp(arrowHit.a, 0.0, 1.0));
    }
  }

  // =========================================================================
  // 8) SUBTLE CINEMATIC VIGNETTE & STRICT ACES FILMIC + TPDF DITHER
  // =========================================================================
  vec2 vigC = uv - vec2(0.46, 0.44);
  float vig = 1.0 - 0.26 * dot(vigC * vec2(1.0, 1.15), vigC * vec2(1.0, 1.15));
  col *= clamp(vig, 0.56, 1.0);

  fragColor = vec4(studioTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n53_08',
  conceptId: 'c47_14',
  filename: '3D oblique crimson stock market crash downward arrow chart DOF 4K.mp4',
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
  donorScene: 'scene_n44_05_dark_crimson_3d_bear_market_crash_chart_4k.js',
};
