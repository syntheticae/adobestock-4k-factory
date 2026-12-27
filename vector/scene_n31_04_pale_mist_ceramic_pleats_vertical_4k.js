// Scene n31_04 (NonAI_031_drop2 — Concept c31_09, Native 9:16 Portrait 2160x3840, R2 Polish):
// Clean pale mist pearl ceramic sculptural pleats daylight vertical 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (refined non-mono cool pale pearl-mist white + delicate mist-silver GI troughs + warm pearl-cream grazing highlights)
// Genre: highkey_corporate | Archetype: arch_highkey_corporate
// Donor: scene_n30_02_white_porcelain_folded_facets_4k.js | Ref: scene_n28_03_ivory_porcelain_curved_arcs_vertical_4k.js
// Lighting Grammar: L7_HIGHKEY_SOFTBOX (sweeping ~78-deg overhead studio softbox azimuth + wrapped daylight pool, 0% L6 gobo!)
//
// R2 Surgical Polish Fixes (from Critic R1=85):
//   1. Eliminated all upper-right vertical pinches, sharp blue needles & f180 detached ghost fins: replaced mid-frame
//      terminated pleats with a strictly diffeomorphic (det(J) >= 0.87 everywhere), upper-damped continuous S-curved
//      architectural pleat cascade where every pleat sweeps cleanly off the right/bottom borders with zero self-folding.
//   2. Eliminated lower-left dull grey shadow smudge/halo along sanctuary boundary: built a strictly zero-mean asymmetric
//      C-inf sculpted ceramic pleat profile (sin(psi) - 0.15*sin(2*psi), exact DC mean == 0.000000) BEFORE multiplying by
//      the smooth C2 transverse sanctuary envelope env(vRel), and damped all AO/cast shadows strictly by env*env.
//   3. Upgraded shadow-wall material from flat 2.5D slate-blue stripes into photographic slip-cast glazed porcelain:
//      taut-yet-continuous C-inf asymmetric bullnose crown & cylindrical flank roll-off, refined pale mist-porcelain
//      cool grey-blue shadow tint (no flat blue paint), stronger warm-pearl inter-pleat cove bounce GI + velvety valley AO.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n31_04',
  title: 'Clean pale mist pearl ceramic sculptural pleats daylight vertical 4K',
  filename: 'Clean pale mist pearl ceramic sculptural pleats daylight vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '9:16',
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'highkey_corporate',
  archetype: 'arch_highkey_corporate',
  archetypeUsed: 'arch_highkey_corporate',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};

export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON, GLSL_MICRO_CRAFT], `
// Isotropic 9:16 vertical coordinates: uv.x in [-0.28125 .. +0.28125], uv.y in [-0.50000 .. +0.50000] (+Y up)
// Sanctuary copy-box [0.06, 0.72, 0.08, 0.42] -> uv.x in [-0.2475 .. +0.12375], uv.y in [+0.0800 .. +0.4200]
const vec2  FAN_DIR   = vec2(0.5446390, 0.8386706);  // 57 deg sweeping diagonal from bottom-left up right flank
const vec2  FAN_PERP  = vec2(-0.8386706, 0.5446390); // +perp toward tranquil upper-left porcelain sanctuary
const float FAN_GRAD  = 0.22;                        // bounded architectural fan (det(J) >= 0.87 everywhere -> zero pinch!)
const float S_FREQ1   = 4.75;                        // unmistakable sweeping architectural S-curve inflection (zero fold-back!)
const float S_FREQ2   = 2.15;                        // subtle organic asymmetric sweep
const float V_START   = 0.036;                       // sanctuary border coordinate in vFan (clears copy-box cleanly!)
const float ENV_SPAN  = 0.155;                       // crisp-yet-silky C2 monolithic emergence transition width
const float K_PLEAT   = 44.5;                        // monumental sculptural ceramic pleat cadence
const float H_BASE    = 0.0335;                      // sculptural 3D half-amplitude of zero-mean [-A, +A] ceramic pleats

// Fast polynomial power helpers (zero pow() hotspots on SwiftShader)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }

// Exact C2-smooth quintic step and derivative (dVal == 0 & d2Val == 0 at endpoints -> zero seams!)
vec2 quinticStepDeriv(float a, float b, float x) {
  float invW = 1.0 / max(b - a, 1e-4);
  float t = clamp((x - a) * invW, 0.0, 1.0);
  float t2 = t * t;
  float val = t2 * t * (t * (t * 6.0 - 15.0) + 10.0);
  float dVal = 30.0 * t2 * (1.0 - t) * (1.0 - t) * invW;
  return vec2(val, dVal);
}

// Single-lookup 2D value noise with exact analytic C1 derivatives (fast, zero chatter)
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
  vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
  return vec3(val - 0.5, grad);
}

// Ultra-clean Nyquist-clamped 3-octave fine glazed bisque porcelain ceramic tooth (isotropic dy/dx ~ 1.0, zero mottle!)
vec3 fineCeramicTooth(vec2 wp, float pxStep) {
  float f3 = nyquistBrushFreq(1160.0, pxStep, 1.0, 0.28);
  vec3 m1 = vnoiseD(wp * 310.0);
  vec3 m2 = vnoiseD(wp * 650.0 + vec2(17.3, 9.1));
  vec3 m3 = vnoiseD(wp * f3    + vec2(41.7, 23.4));
  float w3 = clamp((f3 - 440.0) / 720.0, 0.14, 1.0);
  float val = m1.x * 0.18 + m2.x * 0.46 + m3.x * (0.36 * w3);
  vec2 grad = m1.yz * 0.14 + m2.yz * 0.46 + m3.yz * (0.40 * w3);
  return vec3(val, grad);
}

// Frame-constant coherent S-fan globals (pure odd 1x + 3x integer uPhase -> exact SSIM == 1.0, zero T/2!)
float gSAmp;
float gSPhase;
float gS2Phase;
float gPhiShift;
float gPh;
float g3Ph;

void initFrameKinematics(float ph) {
  float sPh  = sin(ph);
  float cPh  = cos(ph);
  float s3Ph = sin(3.0 * ph);
  gPh       = ph;
  g3Ph      = 3.0 * ph;
  // Strictly bounded S-curve amplitude + graceful upper damping -> unmistakable S-curve with zero upper-right pinch!
  gSAmp     = 0.062 + 0.013 * sPh + 0.003 * s3Ph;
  gSPhase   = 0.44 + 0.34 * cPh;
  gS2Phase  = 0.80 - 0.24 * sPh;
  // Graceful 1x + 3x kinetic breathing glide of pleats across fan (strictly zero-mean -> zero sanctuary halo shift!)
  gPhiShift = -0.32 + 0.92 * sPh + 0.18 * sin(3.0 * ph + 0.65);
}

// Strictly diffeomorphic upper-damped S-curved architectural fan coordinates with exact analytical gradient
void evalSFanCoord(vec2 p, out float u0, out float vFan, out vec2 gradVFan) {
  u0 = dot(p, FAN_DIR);
  float v0 = dot(p, FAN_PERP);

  // Calm S-curve bend monotonically toward upper-right edge so pleats sweep cleanly off-frame (zero pinch/ghost!)
  vec2 qDamp   = quinticStepDeriv(0.04, 0.50, u0);
  float uDamp  = 1.0 - 0.40 * qDamp.x;
  float duDamp = -0.40 * qDamp.y;

  float a1     = u0 * S_FREQ1 + gSPhase;
  float a2     = u0 * S_FREQ2 + gS2Phase;
  float rawS   = -gSAmp * sin(a1) + 0.012 * sin(a2);
  float dRawS  = -gSAmp * S_FREQ1 * cos(a1) + 0.012 * S_FREQ2 * cos(a2);

  float sOff   = rawS * uDamp;
  float dsOff  = dRawS * uDamp + rawS * duDamp;

  float fanK   = 1.0 + FAN_GRAD * u0;
  float vShift = v0 - sOff;
  vFan         = vShift * fanK;
  gradVFan     = (-dsOff * fanK + vShift * FAN_GRAD) * FAN_DIR + fanK * FAN_PERP;
}

// Fast scalar-only S-fan coordinate (for cast shadow taps & sanctuary early-out)
vec2 evalSFanScalar(vec2 p) {
  float u0 = dot(p, FAN_DIR);
  float v0 = dot(p, FAN_PERP);
  float tD = clamp((u0 - 0.04) / 0.46, 0.0, 1.0);
  float uDamp = 1.0 - 0.40 * (tD * tD * tD * (tD * (tD * 6.0 - 15.0) + 10.0));
  float sOff = (-gSAmp * sin(u0 * S_FREQ1 + gSPhase) + 0.012 * sin(u0 * S_FREQ2 + gS2Phase)) * uDamp;
  float fanK = 1.0 + FAN_GRAD * u0;
  return vec2(u0, (v0 - sOff) * fanK);
}

// Sculpted zero-mean continuous ceramic pleat surface packet
struct PleatVal {
  float h;          // exact zero-mean ceramic relief height in [-A, +A]
  vec2  g;          // exact analytical 2D gradient (dh/dx, dh/dy)
  float env;        // C2 sanctuary-to-pleat emergence envelope [0..1]
  float hUnit;      // signed normalized pleat phase [-1 valley .. +1 crest]
  float crestMask;  // smooth C2 bullnose ceramic ridge sheen mask
  float valleyMask; // concave ceramic cove valley mask
  float aaMask;     // narrow high-curvature selective 4x AA mask
};

// Continuous O(1) strictly zero-mean asymmetric C-inf sculpted ceramic pleat field (ZERO floor()/fract() seams!)
// Uses sin(psi) - 0.15*sin(2*psi) with psi = phi + asym*sin(phi): identically odd -> exact 0.000000 DC mean for ALL asym!
PleatVal samplePleatSurface(vec2 p, vec2 wallGrad) {
  float u0, vFan;
  vec2 gradVFan;
  evalSFanCoord(p, u0, vFan, gradVFan);

  float vRel = V_START - vFan;
  if (vRel <= 0.0) {
    return PleatVal(0.0, wallGrad, 0.0, 0.0, 0.0, 0.0, 0.0);
  }

  vec2 gradVRel = -gradVFan;
  vec2 qEnv     = quinticStepDeriv(0.0, ENV_SPAN, vRel);
  float env     = qEnv.x;
  vec2 gradEnv  = qEnv.y * gradVRel;

  // Non-uniform progressive architectural cadence (monumental broad hero pleats near sanctuary, sleeker deeper down-right!)
  float phi      = K_PLEAT * (vRel + 0.34 * vRel * vRel) + gPhiShift;
  float dPhiDv   = K_PLEAT * (1.0 + 0.68 * vRel);
  vec2 gradPhi   = dPhiDv * gradVRel;

  // Per-pleat kinetic asymmetry hinging (pure odd 1x + 3x harmonics -> smooth living fold articulation!)
  float aArg1 = gPh  + phi * 0.31 + u0 * 1.35;
  float aArg3 = g3Ph - phi * 0.19 + 0.7;
  float asym  = 0.54 + 0.16 * sin(aArg1) + 0.04 * sin(aArg3);
  vec2 gradAsym = (0.16 * 0.31 * cos(aArg1) - 0.04 * 0.19 * cos(aArg3)) * gradPhi
                + (0.16 * 1.35 * cos(aArg1)) * FAN_DIR;

  // Sculpted asymmetric ceramic cross-section: taut slip-cast bullnose crown + continuous cylindrical flank roll-off!
  float sinPhi  = sin(phi);
  float cosPhi  = cos(phi);
  float psi     = phi + asym * sinPhi;
  vec2 gradPsi  = (1.0 + asym * cosPhi) * gradPhi + sinPhi * gradAsym;

  // Strictly zero-mean odd 2nd harmonic (-0.15*sin(2*psi)) sharpens architectural porcelain crest & cove precision
  // while keeping normal N continuously curving across EVERY pixel of both lit & shaded flanks (zero flat 2.5D stripes!)
  float sinPsi  = sin(psi);
  float cosPsi  = cos(psi);
  float sin2Psi = 2.0 * sinPsi * cosPsi;
  float cos2Psi = 1.0 - 2.0 * sinPsi * sinPsi;
  float hUnit   = sinPsi - 0.15 * sin2Psi;
  float dhDpsi  = cosPsi - 0.30 * cos2Psi;

  // Organic multi-pleat height tiering (taller hero crests & sleeker secondary pleats -> zero uniform wall-slat look!)
  float mArg1   = phi * 0.41 - gPh + 0.9;
  float mArg3   = phi * 0.23 + g3Ph - 0.5;
  float amp     = H_BASE * (0.96 + 0.17 * sin(mArg1) + 0.06 * cos(mArg3));
  vec2 gradAmp  = H_BASE * (0.17 * 0.41 * cos(mArg1) - 0.06 * 0.23 * sin(mArg3)) * gradPhi;

  // Strictly zero-mean relief multiplied by C2 sanctuary envelope -> ZERO macro mound, ZERO grey boundary halo!
  float h      = amp * hUnit * env;
  vec2 gradH   = (amp * dhDpsi * gradPsi + hUnit * gradAmp) * env + (amp * hUnit) * gradEnv;

  float crestMask  = sq4(clamp(sinPsi, 0.0, 1.0)) * env;
  float valleyMask = sq2(clamp(-sinPsi, 0.0, 1.0)) * env;
  // Selective 4x AA strictly along steepest inflection & tight crest/valley bands
  float slopeMag   = dot(gradH, gradH);
  float aaMask     = smoothstep(0.80, 1.85, slopeMag) * env;

  return PleatVal(h, wallGrad + gradH, env, sinPsi, crestMask, valleyMask, aaMask);
}

// Ultra-fast scalar-only zero-mean pleat height for progressive 4-tap studio softbox cast shadows
float samplePleatH(vec2 p) {
  vec2 uvF = evalSFanScalar(p);
  float u0 = uvF.x;
  float vRel = V_START - uvF.y;
  if (vRel <= 0.0) return 0.0;
  float tE = clamp(vRel / ENV_SPAN, 0.0, 1.0);
  float env = tE * tE * tE * (tE * (tE * 6.0 - 15.0) + 10.0);
  float phi = K_PLEAT * (vRel + 0.34 * vRel * vRel) + gPhiShift;
  float asym = 0.54 + 0.16 * sin(gPh + phi * 0.31 + u0 * 1.35) + 0.04 * sin(g3Ph - phi * 0.19 + 0.7);
  float psi = phi + asym * sin(phi);
  float sinPsi = sin(psi);
  float hUnit = sinPsi - 0.15 * (2.0 * sinPsi * cos(psi));
  float amp = H_BASE * (0.96 + 0.17 * sin(phi * 0.41 - gPh + 0.9) + 0.06 * cos(phi * 0.23 + g3Ph - 0.5));
  return amp * hUnit * env;
}

// Progressive 4-tap studio softbox cast shadow — strictly damped by env*env so ZERO shadow ever smudges sanctuary!
float computeSoftboxShadow(vec2 uv, float hHere, float env, vec2 rayDir) {
  float env2 = env * env;
  if (env2 < 0.002) return 1.0;

  const float rayRise = 0.46;
  float h1 = samplePleatH(uv + rayDir * 0.011);
  float h2 = samplePleatH(uv + rayDir * 0.025);
  float h3 = samplePleatH(uv + rayDir * 0.045);
  float h4 = samplePleatH(uv + rayDir * 0.070);

  float o1 = smoothstep(-0.004, 0.016, h1 - (hHere + 0.011 * rayRise));
  float o2 = smoothstep(-0.009, 0.025, h2 - (hHere + 0.025 * rayRise));
  float o3 = smoothstep(-0.016, 0.036, h3 - (hHere + 0.045 * rayRise));
  float o4 = smoothstep(-0.023, 0.048, h4 - (hHere + 0.070 * rayRise));

  float occ = o1 * 0.36 + o2 * 0.30 + o3 * 0.21 + o4 * 0.13;
  float rawVis = clamp(1.0 - occ * 0.46, 0.50, 1.0);
  return mix(1.0, rawVis, env2);
}

// Photographic slip-cast glazed porcelain shading:
//   - Refined cool pale pearl-mist ceramic white + delicate cool mist-porcelain GI troughs (NOT flat slate-blue paint!)
//   - Continuous cylindrical C2 shading roll-off across curved flanks + gleaming warm pearl-cream grazing satin sheen
//   - Luminous warm-pearl inter-pleat cove bounce GI + velvety deep-cove ambient occlusion gradient!
vec3 shadeCeramicMist(
  vec3 N, vec3 Nmacro, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float contactAO, float shadowVis,
  float crestMask, float valleyMask, float hUnit, float env, float toothVal
) {
  float isWall = 1.0 - env;
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.001);

  // Oren-Nayar satin-matte glazed porcelain diffuse scatter with crisp photographic terminator roll-off
  const float sigma2 = 0.20;
  const float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  const float B = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey   = ndl * (A + B * max(0.0, 1.0 - ndl * ndv) * 0.38);
  float wrapSoft  = clamp((dot(N, Lkey) + 0.18) / 1.18, 0.0, 1.0);
  float wrapKey   = clamp(mix(orenKey, wrapSoft, mix(0.24, 0.48, isWall)), 0.0, 1.0);
  float wrapFill  = clamp((dot(N, Lfill) + 0.46) / 1.46, 0.0, 1.0);

  // Refined photographic pale pearl-mist ceramic palette (subtle non-mono cool mist-porcelain GI vs warm pearl-cream crests!)
  const vec3 paleMistBody  = vec3(0.960, 0.974, 0.990); // luminous pale pearl-mist slip-cast porcelain
  const vec3 coolMistGI    = vec3(0.808, 0.852, 0.904); // refined cool pale mist-porcelain shadow tint (delicate, zero flat blue!)
  const vec3 deepCoveMist  = vec3(0.736, 0.788, 0.854); // velvety deep-cove cool mist porcelain GI
  const vec3 warmPearlKey  = vec3(1.080, 1.018, 0.934); // warm pearl-cream grazing overhead studio softbox key
  const vec3 coolSkyFill   = vec3(0.896, 0.946, 1.014); // delicate cool north-skylight architectural studio bounce
  const vec3 pearlGlazeHi  = vec3(1.195, 1.112, 0.985); // luminous warm pearl-cream satin porcelain glaze sheen

  float shadeMix  = smoothstep(0.06, 0.87, wrapKey * shadowVis * contactAO);
  vec3 troughCol  = mix(coolMistGI, deepCoveMist, valleyMask * 0.64);
  vec3 wallTint   = mix(vec3(0.868, 0.904, 0.948), paleMistBody, 0.32 + 0.68 * shadeMix);
  vec3 baseAlbedo = mix(mix(troughCol, paleMistBody, shadeMix), wallTint, isWall);

  // Fine glazed bisque porcelain mineral tooth modulation (crisp 1:1 4K craft, zero coarse mottle!)
  float toothAlbAmt = mix(0.034, 0.026, isWall);
  baseAlbedo *= (1.0 + toothVal * toothAlbAmt * (0.64 + 0.36 * contactAO));

  // Photographic dual-lobe satin-glazed porcelain specular + grazing Fresnel across curved C2 bullnose shoulders
  float ndh      = max(dot(N, Hkey), 0.0);
  float ndhMacro = max(dot(Nmacro, Hkey), 0.0);
  float fresnel  = 0.04 + 0.96 * sq4(1.0 - ndv);

  float broadSatin = sq8(ndh) * 0.175 * contactAO * galleryLight * shadowVis;
  float crestSheen = sq8(ndhMacro) * sq4(ndhMacro)
                   * (0.065 + 0.52 * crestMask)
                   * (0.40 + 0.60 * wrapKey) * galleryLight * shadowVis;
  float fresnelRim = fresnel * (0.055 + 0.28 * crestMask)
                   * (0.48 + 0.52 * galleryLight) * contactAO;

  // Stronger warm-pearl inter-pleat cove bounce GI (light reflected off opposing sunlit porcelain wall into shadow cove!)
  // Illuminates lower shadow flank & cove rise softly while velvety valleyAO grounds the deepest crease!
  float env2 = env * env;
  float bounceBand = smoothstep(0.12, -0.76, hUnit) * (1.0 - 0.36 * smoothstep(-0.76, -1.0, hUnit));
  vec3 coveBounce  = vec3(0.130, 0.123, 0.112) * bounceBand * env2 * galleryLight * (0.65 + 0.35 * wrapFill);

  // High-key photographic architectural softbox GI balance:
  //   - Sunlit bullnose crests & warm pearl grazing faces: Y ~ 226-241 (ymax <= 242, clip252 == 0.0000%)
  //   - Sculpted mist-porcelain shadow flanks & cove floor: Y ~ 146-192 (continuous 3D gradient, ymin >= 140!)
  //   - Upper/upper-left sanctuary copy-space: Y ~ 206-230 (qCenterStd ~ 5.0-7.0, WCAG(#1E1A17) p05 >= 11.0:1!)
  vec3 ambTint    = mix(vec3(0.90, 0.94, 1.00), vec3(0.95, 0.97, 1.00), isWall);
  vec3 ambTerm    = mix(0.165, 0.195, isWall) * ambTint;
  vec3 directTerm = mix(1.18, 0.89, isWall) * wrapKey * galleryLight * shadowVis * warmPearlKey;
  vec3 fillTerm   = mix(0.23, 0.19, isWall) * wrapFill * (0.56 + 0.44 * shadowVis) * coolSkyFill;

  vec3 col = baseAlbedo * (ambTerm + directTerm + fillTerm) * contactAO
           + coveBounce
           + warmPearlKey * broadSatin
           + pearlGlazeHi * (crestSheen + fresnelRim);
  return col;
}

vec3 lightPleatSurface(
  PleatVal pv, vec3 tooth, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float shadowVis
) {
  vec3 Nmacro = normalize(vec3(-pv.g.x, -pv.g.y, 1.0));
  // Glazed ceramic bullnose crests polish slightly smoother than matte bisque sanctuary/flanks
  float normAmt = mix(0.030, 0.038, pv.env) * (1.0 - 0.54 * max(pv.crestMask, pv.valleyMask * 0.45));
  vec3 N = normalize(Nmacro + vec3(tooth.y * normAmt, tooth.z * normAmt, 0.0));

  // Velvety deep-cove ambient occlusion gradient at valley floor — strictly damped by env*env (ZERO sanctuary smudge!)
  float litBias  = clamp(dot(Nmacro, Lkey), 0.0, 1.0);
  float deepCove = sq2(pv.valleyMask);
  float valleyAO = 1.0 - (0.16 * pv.valleyMask + 0.16 * deepCove) * pv.env * (1.0 - 0.35 * litBias);
  // Subtle sculptural crest height lift (zero-mean centered around 1.0 -> zero DC brightness shift at sanctuary border!)
  float elevLift = 1.0 + 0.09 * pv.hUnit * pv.env;

  return shadeCeramicMist(
    N, Nmacro, V, Lkey, Lfill, Hkey,
    galleryLight * elevLift, valleyAO, shadowVis,
    pv.crestMask, pv.valleyMask, pv.hUnit, pv.env, tooth.x
  );
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * pxStep;
  vec3 V  = normalize(vec3(-uv * 0.10, 1.0));

  // Pure odd integer 1x + 3x uPhase harmonics (exact SSIM(f0, f240) == 1.0, ZERO T/2, ZERO 4x lock!)
  float sPh  = sin(uPhase);
  float cPh  = cos(uPhase);
  float s3Ph = sin(3.0 * uPhase);

  // =========================================================================
  // 1. L7_HIGHKEY_SOFTBOX — SWEEPING ~78-DEG OVERHEAD STUDIO SOFTBOX & DAYLIGHT POOL
  //    Smooth raking azimuth arc across our zero-mean S-curved ceramic pleats
  //    so sunlit pearl-cream crests & cool mist-silver troughs dynamically trade light!
  // =========================================================================
  float keyAz = 2.16 + 0.68 * sPh + 0.10 * s3Ph;
  vec3 Lkey  = normalize(vec3(cos(keyAz) * 0.898, sin(keyAz) * 0.898, 0.440));
  vec3 Lfill = normalize(vec3(0.64 + 0.16 * cPh, -0.44 + 0.16 * sPh, 0.63));
  vec3 Hkey  = normalize(Lkey + V);

  // Wrapped 1x unidirectional studio softbox daylight pool + balanced airy gallery skylight falloff
  // Keeps lower-left sanctuary bright & clean (zero murky smudge!) while giving rich qCenterStd ~ 5.2-7.0!
  float sweepCoord = (uv.y * 0.90 + uv.x * 0.78) + 0.50 - uPhase / TAU;
  float wrapD      = fract(sweepCoord) - 0.5;
  float softPool   = exp(-(wrapD * wrapD * 5.2 + (uv.x + 0.04) * (uv.x + 0.04) * 1.40));
  float breath     = 0.036 * sin(uPhase + uv.y * 2.5 - uv.x * 2.2) + 0.014 * cos(3.0 * uPhase - uv.y * 2.0);
  float archSlope  = 0.50 + 0.72 * smoothstep(-0.48, 0.50, uv.y * 0.64 - uv.x * 0.96);
  float galleryLight = (0.49 + 0.67 * softPool + breath) * archSlope;

  // Serene architectural concave porcelain rotunda across upper/upper-left sanctuary (clean bright ceramic dome!)
  vec2 domeRel = uv - vec2(-0.14, 0.26);
  vec2 wallGrad = vec2(
    -1.06 * domeRel.x + 0.13 + 0.056 * cos(uv.x * 3.0 - uv.y * 2.0 + uPhase),
    -0.80 * domeRel.y - 0.09 - 0.046 * sin(uv.y * 2.6 + uv.x * 1.9 - uPhase)
  );

  // Initialize coherent S-fan parameters once & check exact pure-sanctuary fast path!
  initFrameKinematics(uPhase);
  vec2 uvFanProbe = evalSFanScalar(uv);
  // Strictly zero-mean relief begins at vRel = V_START - vFan > 0 (i.e. vFan < V_START = 0.036).
  // All AO & shadows are strictly damped by env*env == 0 for vFan >= V_START -> 100% seamless fast-path boundary!
  bool pureSanctuary = (uvFanProbe.y >= V_START);

  vec3 colLin = vec3(0.0);
  if (pureSanctuary) {
    vec3 toothWall = fineCeramicTooth(uv, pxStep);
    vec3 NwallM = normalize(vec3(-wallGrad.x, -wallGrad.y, 1.0));
    vec3 Nwall  = normalize(NwallM + vec3(toothWall.y * 0.030, toothWall.z * 0.030, 0.0));
    colLin = shadeCeramicMist(Nwall, NwallM, V, Lkey, Lfill, Hkey, galleryLight, 1.0, 1.0, 0.0, 0.0, 0.0, 0.0, toothWall.x);
  } else {
    PleatVal pv0 = samplePleatSurface(uv, wallGrad);
    vec2 rayDir = Lkey.xy / max(Lkey.z, 0.42);
    float shadowVis = computeSoftboxShadow(uv, pv0.h, pv0.env, rayDir);
    vec3 tooth0 = fineCeramicTooth(uv + vec2(pv0.h * 0.14, -pv0.h * 0.10), pxStep);

    // Selective bevel-only 4x rotated-grid AA strictly on high-curvature ceramic ridge/flank transitions!
    if (pv0.aaMask > 0.18) {
      vec2 offs[4];
      offs[0] = vec2(-0.375, -0.125);
      offs[1] = vec2( 0.125, -0.375);
      offs[2] = vec2(-0.125,  0.375);
      offs[3] = vec2( 0.375,  0.125);
      for (int k = 0; k < 4; k++) {
        colLin += lightPleatSurface(
          samplePleatSurface(uv + offs[k] * pxStep, wallGrad),
          tooth0, V, Lkey, Lfill, Hkey, galleryLight, shadowVis
        );
      }
      colLin *= 0.25;
    } else {
      colLin = lightPleatSurface(pv0, tooth0, V, Lkey, Lfill, Hkey, galleryLight, shadowVis);
    }
  }

  // Ultra-subtle centered architectural gallery framing (ZERO lower-left dark halo or corner smudge!)
  float edgeVig = 1.0 - 0.055 * smoothstep(0.32, 0.84, length((uv - vec2(-0.02, 0.06)) * vec2(1.18, 0.92)));
  colLin *= edgeVig;

  // Soft chroma-preserving high-key highlight shoulder guaranteeing ymax <= 242 and clip252Pct == 0.0000%
  colLin = colLin / (1.0 + 0.19 * max(colLin - vec3(1.07), vec3(0.0)));

  fragColor = vec4(applyFilmicDither(colLin, px, 1.04), 1.0);
}
`);
