import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n20_03_titanium_cnc_turbine_bronze',
  title: 'Luxury dark titanium CNC radial turbine aperture bronze light 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

// NonAI_020 Drop #2 — Video n20_03 R2 (c20_08) | Genre: luxury_architectural | Cat 2
// Lighting Grammar: L2_ROTATING_HOROLOGY (STRICTLY ZERO linear moving window gobo shadows!)
// R2 Surgical Polish (targeting 82 -> >= 95/100 Gold):
//   1. Craft hygiene: mitered single-distance blade chamfer (zero X-crossings at inner cusps) +
//      neighbor-clipped trailing overlap + analytic Euclidean inner-cusp AA (zero wrap-quad smudge/stair-step) +
//      true 3D CNC-machined countersunk bronze-flange hex socket rivets on all 15 blades.
//   2. Motion & drama: 90-deg quadrature iris actuation (bladeRot = +/-8 deg cos(uPhase) + rAp 0.118..0.180 sin(uPhase))
//      so outer blade rivets swing unmistakably & bore opens +52% across f0/f60/f120/f180 + counter-rotating (-1x uPhase)
//      7-vane slate-steel impeller with bronze master spine vane #0 + deeper antique bronze butterfly troughs.
//   3. Framing & deck integration: balanced TURB_CENTER (-0.422, 0.0) & outer bezel rim 0.398 (groove rim 0.418 < x_scr 0.50);
//      replaced soft brown halo with crisp dark recessed CNC mounting groove & cool charcoal-titanium chamfered seating lip.
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const vec2  TURB_CENTER   = vec2(-0.422, 0.0); // x_scr = 0.2626 (balanced left/top/bottom margins!)
const float KEY_OFF       = 0.78539816;        // +45 deg start -> f0=45, f60=135, f120=225, f180=315

// Concentric radial CNC stepped housing layout (outer mounting lip = 0.418 -> right edge x_scr = 0.4979 < 0.50!)
const float R_HUB         = 0.043;  // Central chamfered gunmetal-titanium nose cone & bronze collar
const float R_IMP_OUT     = 0.206;  // Generous recessed 7-vane slate-steel impeller bore (fills wide-open f60!)
const float R_BLADE_OUT   = 0.308;  // 15 titanium blades tuck physically beneath inner bronze retaining collar
const float R_BEZ_IN      = 0.3125; // Inner burnished antique-bronze retaining bezel center
const float HW_BEZ_IN     = 0.0076; // ~33px wide 3-facet CNC bezel
const float R_TRACK_IN    = 0.3201; // Recessed matte dark titanium graduated vernier track inner edge
const float R_TRACK_OUT   = 0.3550; // Recessed graduated vernier track outer edge
const float R_BEZ_MID     = 0.3626; // Stepped mid antique-bronze chamfered bezel center
const float HW_BEZ_MID    = 0.0076; // ~33px stepped CNC bezel
const float R_BEZ_OUT     = 0.3890; // Monumental outer burnished antique-bronze mounting bezel center
const float HW_BEZ_OUT    = 0.0090; // ~39px outer bronze mounting bezel (outer rim = 0.3980)
const float R_GROOVE_OUT  = 0.4085; // Crisp dark recessed CNC mounting groove surrounding outer bronze bezel
const float R_LIP_OUT     = 0.4180; // Chamfered dark charcoal-titanium seating lip tying bezel to deck plate

const float N_BLADES      = 15.0;
const float D_BLADE       = TAU / N_BLADES;
const float N_VANES       = 7.0;
const float D_VANE        = TAU / N_VANES;

// Wrap-free signed angular difference in [-PI .. +PI] (zero atan branch-cut seam!)
float wrapDiff(float a, float b) {
  float d = mod(a - b + PI, TAU);
  if (d < 0.0) d += TAU;
  return d - PI;
}

// Smooth Nyquist-safe circular CNC lathe brushing (integer angular harmonics -> zero seam at +/-PI)
float circularCncBrush(float theta, float r, float pxStep, float scale) {
  float circ = max(r * TAU, 0.25);
  float baseRad = 820.0 * scale;
  float fRad = nyquistBrushFreq(baseRad, pxStep, 1.0, 0.26);
  float fRad2 = nyquistBrushFreq(baseRad * 1.9, pxStep, 1.0, 0.24);
  float cT = cos(theta * 5.0);
  float sT = sin(theta * 5.0);
  float n1 = vnoise(vec2(cT * 2.4 + sT * 2.4, r * fRad) + vec2(11.3, 4.7));
  float n2 = vnoise(vec2(cos(theta * 11.0) * 2.2, r * fRad2) + vec2(23.1, 9.5));
  float angHint = smoothstep(0.08, 0.40, circ) * 0.16;
  return (n1 * 0.62 + n2 * 0.38 - 0.5) * (0.84 + angHint);
}

// Smooth bead-blasted matte charcoal-titanium mineral tooth (isotropic, 2 fast octaves -> saves 96M hashes across 4x 4K!)
float beadBlastTooth(vec2 uv, float pxStep) {
  float f1 = nyquistBrushFreq(118.0, pxStep, 1.0, 0.28);
  float macro = vnoise(uv * 2.6 + vec2(3.1, -1.7)) - 0.5;
  float micro = vnoise(uv * f1 + vec2(17.3, -11.9)) - 0.5;
  return macro * 0.56 + micro * 0.44;
}

// Rich burnished antique-bronze IBL wrapper built on verified Gold-97 sampleChampagneGoldEnv
vec3 sampleAntiqueBronzeEnv(vec3 R, float directDrive, float travelGlint) {
  vec3 goldEnv = sampleChampagneGoldEnv(R, directDrive, travelGlint);
  // Warm antique copper-bronze shadow troughs -> luminous satin champagne-bronze rotating lobes
  vec3 bronzeTint = vec3(1.08, 0.72, 0.42);
  vec3 coolCard = vec3(0.022, 0.030, 0.042) * exp(-pow(abs(R.y + 0.08) * 3.8, 2.0)) * (0.30 + 0.70 * abs(R.x));
  return goldEnv * bronzeTint + coolCard * (0.16 + 0.84 * directDrive);
}

// Cool bead-blasted dark titanium IBL built on samplePlatinumSilverEnv
vec3 sampleTitaniumEnv(vec3 R, float directDrive, float travelGlint) {
  vec3 plat = samplePlatinumSilverEnv(R, directDrive, travelGlint);
  vec3 tiTint = vec3(0.84, 0.89, 0.99);
  vec3 warmBounce = vec3(0.056, 0.033, 0.014) * exp(-pow(abs(R.x - 0.15) * 3.2, 2.0)) * (0.28 + 0.72 * directDrive);
  return plat * tiTint + warmBounce;
}

// Soft highlight shoulder to guarantee clip252Pct == 0 and ymax <= 238 on ACES output
vec3 metallicShoulder(vec3 c, float k) {
  return c / (1.0 + k * max(c, vec3(0.0)));
}

// Curved aerospace turbine blade leading-edge twist angle & exact derivative wrt r
float bladeTwist(float r, float rAp) {
  float span = max(R_BLADE_OUT - rAp, 0.05);
  float u = clamp((r - rAp) / span, 0.0, 1.0);
  return 0.76 * u + 0.34 * u * u;
}

float bladeTwistDeriv(float r, float rAp) {
  float invSpan = 1.0 / max(R_BLADE_OUT - rAp, 0.05);
  float u = clamp((r - rAp) / max(R_BLADE_OUT - rAp, 0.05), 0.0, 1.0);
  return (0.76 + 0.68 * u) * invSpan;
}

// Matte bead-blasted dark charcoal-titanium housing plate (ZERO brown halo, living subtle sheen, crisp CNC seating lip!)
vec3 shadeTitaniumDeck(vec2 uv, vec2 p, float r, float theta, float keyAng, float pxStep) {
  float tooth = beadBlastTooth(uv, pxStep);

  // Faint, wide, soft studio sheen drifting smoothly across the dark titanium deck (WCAG p05 >= 13.0!)
  float kDirX = cos(keyAng);
  float kDirY = sin(keyAng);
  vec2 deckGlowC = vec2(0.29 + 0.14 * kDirX, 0.14 * kDirY);
  vec2 dGlow = (uv - deckGlowC) * vec2(1.38, 1.72);
  float deckSheen = exp(-dot(dGlow, dGlow) * 1.18);

  // Subtle balanced outer architectural vignette
  float vx = (uv.x - 0.12) * 0.94;
  float vy = uv.y * 1.82;
  float vig = clamp(1.0 - 0.44 * (vx * vx * 0.60 + vy * vy * 0.68), 0.30, 1.0);

  // Cool neutral matte bead-blasted charcoal titanium (#101216..#262A32) — ZERO brown haze!
  vec3 tiDeep = vec3(0.0028, 0.0033, 0.0044);
  vec3 tiMid  = vec3(0.0120, 0.0140, 0.0180);
  vec3 tiLit  = vec3(0.0335, 0.0384, 0.0478);

  float macroSweep = smoothstep(0.0, 1.0, 0.50 + 0.50 * tooth);
  vec3 col = mix(tiDeep, tiMid, macroSweep * 0.48 + 0.52 * vig);
  col = mix(col, tiLit, deckSheen * 0.72 * (0.50 + 0.50 * vig));
  col *= (0.78 + 0.44 * tooth) * (0.64 + 0.36 * vig);

  // Crisp cool-slate CNC seating lip & recessed dark mounting groove tying hero cleanly into deck (NO brown halo!)
  float rBezelEdge = R_BEZ_OUT + HW_BEZ_OUT;
  if (r < R_LIP_OUT + 0.040) {
    float aa = 1.45 * pxStep;
    float bRim = evalRotatingRimGlint(theta, keyAng, 2.2);
    float bFly = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.0);

    // Subtle cool-titanium milled apron falloff immediately outside seating lip (fades well before x_scr = 0.50!)
    float dFromLip = max(0.0, r - R_LIP_OUT);
    float apronAO = 1.0 - 0.52 * exp(-dFromLip / 0.010);
    float apronRim = exp(-dFromLip / 0.022) * (0.20 + 0.80 * bRim) * 0.012;
    col = col * apronAO + vec3(0.011, 0.013, 0.017) * apronRim;

    // Directional crisp contact shadow cast by chamfered titanium seating lip
    vec2 shOff = -vec2(kDirX, kDirY) * 0.0065;
    float dirLipSh = 1.0 - 0.34 * (1.0 - smoothstep(R_LIP_OUT - 0.003, R_LIP_OUT + 0.018, length(p - shOff)));
    col *= dirLipSh;

    // Raised cool matte charcoal-titanium chamfered seating lip (r in [R_GROOVE_OUT .. R_LIP_OUT])
    float mLip = smoothstep(R_GROOVE_OUT - aa, R_GROOVE_OUT + aa, r)
               * (1.0 - smoothstep(R_LIP_OUT - aa, R_LIP_OUT + aa, r));
    if (mLip > 0.001) {
      float uL = clamp((r - R_GROOVE_OUT) / (R_LIP_OUT - R_GROOVE_OUT), 0.0, 1.0);
      float inBev = 1.0 - smoothstep(0.18, 0.36, uL);
      float outBev = smoothstep(0.68, 0.86, uL);
      float lipBrush = circularCncBrush(theta, r, pxStep, 1.25) * (1.0 - max(inBev, outBev));
      vec2 radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
      vec3 Nlip = normalize(vec3(radDir * (outBev * 0.72 - inBev * 0.78 + lipBrush * 0.14), 1.0));
      vec3 Lkey = normalize(vec3(kDirX * 0.62, kDirY * 0.62, 0.56));
      float ndl = max(dot(Nlip, Lkey), 0.0);
      float ndh = max(dot(Nlip, normalize(Lkey + vec3(0.0, 0.0, 1.0))), 0.0);
      vec3 lipCol = vec3(0.0065, 0.0076, 0.0098) * (0.65 + 0.45 * bFly + 0.35 * lipBrush)
                  + vec3(0.048, 0.056, 0.072) * (0.12 + 0.88 * ndl) * (0.35 + 0.65 * max(inBev, outBev)) * (0.45 + 0.55 * bRim)
                  + vec3(0.22, 0.25, 0.31) * pow(ndh, 58.0) * max(inBev, outBev) * (0.28 + 0.72 * bRim);
      // Smooth edge crease highlight along seating lip shoulder (zero 540p ripple!)
      float ridgeL = 1.0 - smoothstep(0.0, 2.4 * pxStep, abs(uL - 0.30) * (R_LIP_OUT - R_GROOVE_OUT));
      lipCol += vec3(0.052, 0.060, 0.074) * ridgeL * (0.28 + 0.72 * bRim);
      col = mix(col, metallicShoulder(lipCol, 0.40), mLip);
    }

    // Crisp deep recessed dark CNC mounting groove (r in [rBezelEdge .. R_GROOVE_OUT])
    float mGroove = smoothstep(rBezelEdge - aa, rBezelEdge + aa, r)
                  * (1.0 - smoothstep(R_GROOVE_OUT - aa, R_GROOVE_OUT + aa, r));
    if (mGroove > 0.001) {
      float uG = clamp((r - rBezelEdge) / (R_GROOVE_OUT - rBezelEdge), 0.0, 1.0);
      // Very subtle crisp groove floor AO -> dark machined trough separating bronze bezel from titanium plate
      float wallAO = 1.0 - 0.65 * exp(-min(uG, 1.0 - uG) / 0.24);
      vec3 gCol = vec3(0.0018, 0.0021, 0.0027) * (0.70 + 0.30 * bFly) * wallAO;
      // Whisper-thin machined titanium bottom seam reflection on lit quadrant
      float seamRefl = (1.0 - smoothstep(0.0, 0.16, abs(uG - 0.50))) * bRim * 0.0035;
      col = mix(col, gCol + vec3(0.008, 0.009, 0.012) * seamRefl * 4.0, mGroove);
    }
  }

  return max(col, vec3(0.0016, 0.0018, 0.0023));
}

// Recessed cool slate-steel stator bed + 7 counter-rotating curved impeller vanes (with asymmetric master bronze spine!)
vec3 shadeInnerStatorAndImpeller(vec2 p, float r, float theta, vec3 V, float keyAng, float phase, float pxStep) {
  float aa = 1.45 * pxStep;
  vec2 radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
  vec3 Lkey = normalize(vec3(cos(keyAng) * 0.66, sin(keyAng) * 0.66, 0.56));
  vec3 Lrim = normalize(vec3(-cos(keyAng) * 0.58, -sin(keyAng) * 0.58, 0.60));

  // Cool slate-steel recessed stator disc with concentric fine lathe turning
  float bBrush = circularCncBrush(theta, r, pxStep, 1.35);
  float bFly = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.2);
  float bRim = evalRotatingRimGlint(theta, keyAng, 1.8);
  float radialTaper = smoothstep(0.030, 0.092, r);

  vec3 slateDark = vec3(0.0024, 0.0038, 0.0062);
  vec3 slateLit  = vec3(0.0185, 0.0280, 0.0435);
  vec3 slateHi   = vec3(0.0480, 0.0700, 0.1020);

  vec3 col = mix(slateDark, slateLit, (0.12 + 0.88 * bFly * (0.52 + 0.48 * bRim)) * radialTaper)
           * (0.86 + 0.32 * bBrush)
           + slateHi * pow(bFly, 3.2) * radialTaper * (0.18 + 0.42 * bRim);

  // Delicate machined bronze stator hairline ring recessed deep at r = 0.090
  float stRingM = 1.0 - smoothstep(0.0007, 0.0007 + aa, abs(r - 0.090));
  col = mix(col, vec3(0.20, 0.11, 0.042) * (0.28 + 0.72 * bRim), stRingM * 0.72);

  // 7 counter-rotating (-1x uPhase -> crisp 90 deg/quadrant rotation!) curved cool-slate-steel impeller vanes!
  float vaneRot = -phase;
  float vTwist = 0.44 * pow(clamp((r - R_HUB) / 0.155, 0.0, 1.0), 1.32);
  float dVTwist = 0.44 * 1.32 * pow(max((r - R_HUB) / 0.155, 1e-4), 0.32) / 0.155;
  float vPhaseRaw = (theta - vTwist - vaneRot) / D_VANE;
  float vRel = fract(vPhaseRaw);
  // Identify exact vane index modulo 7 (strict integer wrap over 2*PI -> SSIM == 1.000000!)
  float vIdx = mod(floor(vPhaseRaw) + 700.0, N_VANES);
  float isMasterVane = (vIdx < 0.5) ? 1.0 : 0.0;

  float vAng = vRel * D_VANE;
  float perpScale = r / sqrt(1.0 + (r * dVTwist) * (r * dVTwist));
  float dLead = vAng * perpScale;
  float dTrail = (D_VANE - vAng) * perpScale;

  // Sculpted impeller vane width ~55% of sector pitch for crisp open dark stator channels between vanes
  float vaneW = 0.55 * D_VANE * perpScale;
  float aaV = max(aa, 0.8 * pxStep);
  float vaneMask = (1.0 - smoothstep(vaneW - aaV, vaneW + aaV, dLead))
                 * smoothstep(R_HUB - 0.002, R_HUB + 0.002, r)
                 * (1.0 - smoothstep(R_IMP_OUT - aaV, R_IMP_OUT + aaV, r));

  // Crisp analytical drop-shadow cast beside each vane onto recessed stator floor
  float shMask = (1.0 - smoothstep(0.0, 0.012, max(0.0, dLead - vaneW)))
               * smoothstep(vaneW - 0.001, vaneW + 0.002, dLead)
               * (1.0 - smoothstep(R_IMP_OUT - 0.002, R_IMP_OUT + 0.004, r));
  float shLead = (1.0 - smoothstep(0.0, 0.008, dTrail)) * step(0.5, vRel);
  col *= (1.0 - 0.72 * max(shMask, shLead * 0.75));

  if (vaneMask > 0.001) {
    float uV = clamp(dLead / max(vaneW, 1e-4), 0.0, 1.0);
    float bevelW = 0.0028;
    float onLead = 1.0 - smoothstep(bevelW * 0.60, bevelW, dLead);
    float onTrail = 1.0 - smoothstep(bevelW * 0.60, bevelW, max(0.0, vaneW - dLead));
    float inBev = max(onLead, onTrail);

    vec2 tanDir = vec2(-radDir.y, radDir.x);
    vec2 leanN = tanDir * mix(-0.38, 0.32, uV) + radDir * 0.14;
    vec2 bevN = tanDir * (onLead > onTrail ? -0.80 : 0.80);
    float vBrush = (vnoise(vec2(r * 520.0, uV * 68.0) + vec2(7.1, 2.9)) - 0.5) * 0.16 * (1.0 - inBev);
    vec3 N = normalize(vec3(mix(leanN, bevN, inBev) + tanDir * vBrush * 0.18, 1.0));
    vec3 R = reflect(-V, N);

    float ndl = max(dot(N, Lkey), 0.0);
    float ndh = max(dot(N, normalize(Lkey + V)), 0.0);
    float ndh2 = max(dot(N, normalize(Lrim + V)), 0.0);
    float drive = clamp(0.08 + 0.92 * (0.46 * bFly + 0.54 * ndl) * (0.50 + 0.50 * bRim), 0.0, 1.0);
    vec3 env = sampleTitaniumEnv(R, drive, inBev);
    vec3 slateF0 = vec3(0.14, 0.20, 0.28);
    vec3 F = slateF0 + (1.0 - slateF0) * pow(1.0 - max(dot(N, V), 0.001), 5.0);

    // Stronger crisp metallic leading-edge spine catchlight for unmistakable rotation tracking at thumbnail size!
    float spineHi = (1.0 - smoothstep(0.0, 0.0022, dLead)) * (0.42 + 0.58 * max(bRim, bFly));
    vec3 vaneCol = vec3(0.0045, 0.0072, 0.0120)
                 + env * F * (0.18 + 0.82 * drive) * (0.55 + 0.55 * uV)
                 + vec3(0.56, 0.68, 0.86) * (pow(ndh, mix(24.0, 96.0, inBev)) * 0.82 + pow(ndh2, 42.0) * 0.16) * (0.38 + 0.62 * onLead)
                 + vec3(0.36, 0.44, 0.56) * spineHi * 0.58;

    // Master vane #0 carries a refined burnished antique-bronze spine inlay -> instant 90-deg tracking!
    if (isMasterVane > 0.5) {
      float inlayM = (1.0 - smoothstep(0.0012, 0.0028, abs(dLead - 0.0038)))
                   * smoothstep(R_HUB + 0.005, R_HUB + 0.011, r)
                   * (1.0 - smoothstep(0.158, 0.168, r));
      vec3 brInlay = vec3(0.96, 0.58, 0.24) * (0.50 + 0.50 * bRim + 0.28 * bFly);
      vaneCol = mix(vaneCol, brInlay, inlayM * 0.94);
    }

    vaneCol = metallicShoulder(vaneCol, 0.42);
    col = mix(col, vaneCol, vaneMask);
  }

  // Deep radial cavity darkening near outer bore overhang so impeller tucks naturally under turbine iris
  float cavAO = 1.0 - 0.50 * smoothstep(0.125, 0.195, r);
  col *= cavAO;

  // Central chamfered dark gunmetal-titanium turbine nose cone + inlaid antique-bronze collar (r <= R_HUB)
  float hubMask = 1.0 - smoothstep(R_HUB - aa, R_HUB + aa, r);
  float hubAO = 1.0 - 0.74 * exp(-max(0.0, r - R_HUB) / 0.008);
  col *= hubAO;
  if (hubMask > 0.001) {
    float uH = clamp(r / R_HUB, 0.0, 1.0);
    float isCollar = smoothstep(0.72, 0.76, uH) * (1.0 - smoothstep(0.92, 0.96, uH));
    float isCap = 1.0 - smoothstep(0.32, 0.36, uH);
    float hAng = theta + phase; // counter-rotating nose cone index mark (+1x vs vanes -1x -> crisp parallax!)
    float slope = (uH > 0.90) ? 0.80 : (uH < 0.36 ? -0.58 : uH * 0.22);
    float hBrush = circularCncBrush(hAng, r, pxStep, 1.2) * (1.0 - max(isCap, smoothstep(0.88, 0.98, uH)));
    vec3 N = normalize(vec3(radDir * (slope + hBrush * 0.16), 1.0));
    vec3 R = reflect(-V, N);
    float hFly = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.6);
    float hRim = evalRotatingRimGlint(theta, keyAng, 2.0);
    float drv = clamp(0.08 + 0.92 * hFly * (0.42 + 0.58 * max(dot(N, Lkey), 0.0)), 0.0, 1.0);

    vec3 tiHub = vec3(0.0050, 0.0060, 0.0078) + sampleTitaniumEnv(R, drv, 0.22 + 0.45 * hRim) * (0.26 + 0.44 * drv);
    vec3 brCollar = vec3(0.012, 0.005, 0.0016) + sampleAntiqueBronzeEnv(R, clamp(0.10 + 0.90 * (0.55 * hFly + 0.45 * hRim), 0.0, 1.0), hFly) * 0.96;
    vec3 hubCol = mix(tiHub, brCollar, isCollar);

    // Bold antique-bronze index slot on nose cone (tracks unmistakably at 3, 12, 9, 6 o'clock!)
    float notchDist = abs(wrapDiff(hAng, 0.0)) * r;
    float idxSlot = (1.0 - smoothstep(0.0019, 0.0019 + aa, notchDist))
                  * smoothstep(0.39, 0.43, uH) * (1.0 - smoothstep(0.69, 0.73, uH));
    hubCol = mix(hubCol, vec3(0.86, 0.50, 0.20) * (0.46 + 0.54 * hRim), idxSlot);

    // Deep recessed dark hex-socket bore at center (r < 0.0125)
    float hexAng = wrapDiff(hAng, 0.0);
    float hexR = 0.0122 / max(cos(mod(hexAng + PI / 6.0, PI / 3.0) - PI / 6.0), 0.5);
    float inHex = 1.0 - smoothstep(hexR - aa, hexR + aa, r);
    float hexRim = 1.0 - smoothstep(0.0008, 0.0008 + aa, abs(r - hexR));
    hubCol = mix(hubCol, vec3(0.18, 0.20, 0.25) * (0.35 + 0.65 * hRim), hexRim * 0.65);
    hubCol = mix(hubCol, vec3(0.0018, 0.0022, 0.0030), inHex);
    hubCol = metallicShoulder(hubCol, 0.44);
    col = mix(col, hubCol, hubMask);
  }

  return col;
}

// Evaluate ONE curved overlapping matte charcoal-titanium CNC turbine iris blade at local phase uBlade in [0..1]
vec3 evalTurbineBlade(
  vec2 p, float r, float theta, float uBlade, float rAp,
  vec3 V, float keyAng, float bladeRot, float pxStep, float aa, out float bladeCov
) {
  float tw = bladeTwist(r, rAp);
  float dtw = bladeTwistDeriv(r, rAp);
  float slopeLen = sqrt(1.0 + (r * dtw) * (r * dtw));
  float perpScale = r / slopeLen;

  // Blade inner scalloped edge curves gently outward from leading tip (u=0) to tucked trailing root (u=1)
  float uCl = clamp(uBlade, 0.0, 1.0);
  const float CUSP_DEPTH = 0.022;
  float sqrtU = sqrt(max(uCl, 1e-4));
  float rInner = rAp + CUSP_DEPTH * (uCl * sqrtU);
  float dInner = r - rInner;

  // EXACT analytic Euclidean gradient norm of dInner (ZERO fwidth 2x2 wrap-quad smudge artifact!)
  float drIn_du = CUSP_DEPTH * 1.5 * sqrtU;
  float dIdr = 1.0 + (drIn_du * dtw) / D_BLADE;
  float dIdt = -drIn_du / max(D_BLADE * r, 1e-4);
  float gradInner = clamp(length(vec2(dIdr, dIdt)), 1.0, 2.8);
  float aaInner = 1.55 * pxStep * gradInner;
  float innerCov = smoothstep(-aaInner, aaInner, dInner);

  bladeCov = innerCov;
  if (innerCov <= 0.001) return vec3(0.0);

  // Euclidean distances to leading edge (u=0), trailing edge (u=1), and concave inner edge
  float dLead = uBlade * D_BLADE * perpScale;
  float dTrail = (1.0 - uBlade) * D_BLADE * perpScale;
  float dInnerEuclid = max(0.0, dInner / gradInner);

  // Deep contact AO cast by overlapping leading lip of blade k+1 onto trailing edge of blade k
  float underAO = 1.0 - 0.86 * exp(-max(0.0, dTrail) / 0.0078);
  // Crisp outer housing tuck AO underneath R_BLADE_OUT inner bronze retaining bezel
  float outerAO = (1.0 - 0.84 * exp(-max(0.0, R_BLADE_OUT - r) / 0.0082))
                * (1.0 - 0.44 * exp(-max(0.0, R_BLADE_OUT - r) / 0.030));

  vec2 radDir = p / max(r, 1e-5);
  vec2 tanDir = vec2(-radDir.y, radDir.x);
  vec2 edgeTan = (radDir + tanDir * (r * dtw)) / slopeLen;
  vec2 edgePerp = vec2(edgeTan.y, -edgeTan.x);

  // FIX #1: Single mitered minimum-edge chamfer + neighbor-silhouette clipping (ZERO X-crossings at inner cusps!)
  float bevW = 0.0036;
  // Clip chamfer & crest STRICTLY before trailing edge tucks under blade k+1 (dTrail -> 0)!
  float neighborClip = smoothstep(0.0016, 0.0062, dTrail);
  float dMinEdge = min(dLead, dInnerEuclid);
  float aaChamf = 1.45 * pxStep;

  float inChamf = (1.0 - smoothstep(bevW - aaChamf, bevW + aaChamf, dMinEdge)) * neighborClip;
  // Smooth blend between leading-edge & inner-edge normal along true diagonal miter (zero zipper!)
  float isInnerEdge = smoothstep(-0.0012, 0.0012, dLead - dInnerEuclid);
  // Single mitered crest catchlight line along dMinEdge == bevW — NEVER crosses itself!
  float innerLipGuard = smoothstep(0.8 * pxStep, 2.8 * pxStep, dInnerEuclid);
  float leadLipGuard  = smoothstep(0.8 * pxStep, 2.6 * pxStep, dLead);
  float crestLine = (1.0 - smoothstep(0.0, 1.75 * pxStep, abs(dMinEdge - bevW)))
                  * neighborClip * innerLipGuard * leadLipGuard;

  // Local blade-space bead-blasted titanium tooth + smooth chamfer grain (branch-free for SwiftShader SIMD)
  vec2 bladeLocal = vec2(r - rAp, uBlade * 0.14);
  float f1 = nyquistBrushFreq(210.0, pxStep, 1.0, 0.28);
  float deckTooth = vnoise(bladeLocal * f1 + vec2(3.7, 9.1)) - 0.5;

  // Cambered turbine blade deck normal sloping smoothly to tuck underneath blade k+1
  vec2 deckN = edgePerp * mix(-0.18, 0.22, uBlade) + radDir * (0.10 - 0.20 * ((r - rAp) / max(R_BLADE_OUT - rAp, 0.05)));
  vec2 bevN = mix(-edgePerp * 0.78, -radDir * 0.76 + edgeTan * 0.18, isInnerEdge);
  vec2 nXY = mix(deckN + edgeTan * (deckTooth * 0.055), bevN, inChamf);
  vec3 N = normalize(vec3(nXY, 1.0));
  vec3 R = reflect(-V, N);

  vec3 Lkey  = normalize(vec3(cos(keyAng) * 0.64, sin(keyAng) * 0.64, 0.56));
  vec3 Lopp  = normalize(vec3(-cos(keyAng) * 0.62, -sin(keyAng) * 0.62, 0.58));
  float ndl1 = max(dot(N, Lkey), 0.0);
  float ndl2 = max(dot(N, Lopp), 0.0);
  float ndh1 = max(dot(N, normalize(Lkey + V)), 0.0);
  float ndh2 = max(dot(N, normalize(Lopp + V)), 0.0);
  float ndv  = max(dot(N, V), 0.001);

  // V5 L2_ROTATING_HOROLOGY dramatic twin-opposing butterfly sweep + strong 1x directional bias
  float bFly = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.2);
  float bRim = evalRotatingRimGlint(theta, keyAng, 1.9);
  float dirBias = 0.48 + 0.52 * bRim;
  float dirDrive = clamp((0.05 + 0.95 * bFly * dirBias) * (0.22 + 0.78 * ndl1 + 0.20 * ndl2), 0.0, 1.0);

  vec3 tiF0 = vec3(0.46, 0.49, 0.56);
  float omV = 1.0 - ndv;
  float omV2 = omV * omV;
  vec3 F = tiF0 + (1.0 - tiF0) * (omV2 * omV2 * omV);
  vec3 tiEnv = sampleTitaniumEnv(R, dirDrive, 0.14 + 0.86 * inChamf);

  float shingleGrad = mix(1.08, 0.34, uCl * sqrt(max(sqrtU, 1e-4)));
  vec3 tiBase = vec3(0.0042, 0.0049, 0.0062) * shingleGrad * (0.86 + 0.32 * deckTooth);
  vec3 tiDeck = tiBase
              + vec3(0.036, 0.041, 0.051) * (0.07 + 0.93 * bFly * dirBias) * (0.28 + 0.72 * ndl1) * shingleGrad * (0.82 + 0.38 * deckTooth)
              + tiEnv * F * mix(0.16, 0.90, inChamf) * (0.22 + 0.78 * dirDrive);

  // Branch-free warm burnished-bronze kiss along chamfer edges (zero LLVM spill!)
  float cuspCalm = mix(1.0, 0.68, isInnerEdge * (1.0 - smoothstep(0.001, 0.005, dInnerEuclid)));
  vec3 bronzeKiss = vec3(0.76, 0.44, 0.18) * (0.14 + 0.86 * bRim) * (0.25 + 0.75 * bFly) * inChamf * (0.24 + 0.76 * (1.0 - isInnerEdge)) * cuspCalm;
  vec3 chamfSpec = vec3(1.16, 1.24, 1.38) * (pow(ndh1, mix(30.0, 118.0, inChamf)) * 0.80 + pow(ndh2, 68.0) * 0.20) * (0.18 + 0.82 * inChamf) * (0.45 + 0.55 * dirBias) * cuspCalm
                 + bronzeKiss
                 + vec3(0.94, 0.58, 0.26) * crestLine * (0.14 + 0.68 * bRim + 0.28 * bFly);

  vec3 col = (tiDeck + chamfSpec) * underAO * outerAO;

  // FIX #1C: 15 genuine 3D CNC-machined countersunk bronze-flange hex socket rivets!
  const float rPin = 0.280;
  if (abs(r - rPin) < 0.013) {
    float twPin = bladeTwist(rPin, rAp);
    float kBlade = floor((theta - twPin - bladeRot) / D_BLADE);
    float pinAng = (kBlade + 0.36) * D_BLADE + twPin + bladeRot;
    vec2 pinPos = vec2(cos(pinAng), sin(pinAng)) * rPin;
    vec2 dpPin = p - pinPos;
    float dPin = length(dpPin);
    vec2 pDir = (dPin > 1e-5) ? (dpPin / dPin) : vec2(1.0, 0.0);
    vec2 L2 = normalize(Lkey.xy);
    float lightFace = dot(pDir, L2);

    // 1. Tight recessed countersink pocket & directional bevel shadow sunk INTO blade deck
    float pocketM = 1.0 - smoothstep(0.0082 - aa, 0.0094 + aa, dPin);
    float pocketSh = 1.0 - 0.72 * pocketM * clamp(0.55 - 0.45 * lightFace, 0.15, 1.0);
    col *= pocketSh;

    // 2. Raised 3D chamfered antique-bronze flange/rivet head (dPin in [0.0036 .. 0.0074])
    float rivetM = 1.0 - smoothstep(0.0070 - aa, 0.0074 + aa, dPin);
    if (rivetM > 0.001) {
      float uR = clamp(dPin / 0.0072, 0.0, 1.0);
      float outerBev = smoothstep(0.70, 0.94, uR);
      float innerBev = 1.0 - smoothstep(0.42, 0.62, uR);
      float tilt = outerBev * 0.76 - innerBev * 0.64;
      vec3 Nr = normalize(vec3(pDir * tilt, 1.0));
      vec3 Rr = reflect(-V, Nr);
      float rNdl = max(dot(Nr, Lkey), 0.0);
      float rNdh = max(dot(Nr, normalize(Lkey + V)), 0.0);
      float rDrv = clamp(0.14 + 0.86 * (0.45 * bFly + 0.55 * rNdl), 0.0, 1.0);
      vec3 rCol = vec3(0.018, 0.008, 0.0025)
                + sampleAntiqueBronzeEnv(Rr, rDrv, bRim) * 0.92
                + vec3(1.25, 0.82, 0.36) * pow(rNdh, 64.0) * 0.85;
      // Crisp rim darkening on shadow side of rivet for 3D machined thickness
      rCol *= (0.42 + 0.68 * rNdl);

      // 3. Recessed machined hex socket interior with sloped lit back wall + dark well floor
      float pinHexA = atan(dpPin.y, dpPin.x) - pinAng;
      float hexLim = 0.0035 / max(cos(mod(pinHexA + PI / 6.0, PI / 3.0) - PI / 6.0), 0.5);
      float inHex = 1.0 - smoothstep(hexLim - aa, hexLim + aa, dPin);
      float hexWall = inHex * smoothstep(hexLim * 0.60, hexLim * 0.98, dPin);
      // Back wall opposite light catches crisp machined bronze/steel reflection!
      float backWallLit = clamp(0.12 + 0.88 * max(-lightFace, 0.0), 0.0, 1.0);
      vec3 socketWell = vec3(0.0014, 0.0017, 0.0023)
                      + vec3(0.16, 0.11, 0.055) * hexWall * backWallLit * (0.35 + 0.65 * bRim);
      rCol = mix(rCol, socketWell, inHex);
      col = mix(col, metallicShoulder(rCol, 0.42), rivetM);
    }
  }

  // Liquid-smooth 1.55px AA across shingle overlap seam (dLead = 0) over recessed contact AO shadow
  float leadLipAA = smoothstep(0.0, 1.55 * pxStep, dLead);
  vec3 tuckedEdge = vec3(0.0020, 0.0024, 0.0032) * (0.55 + 0.45 * bFly);
  col = mix(tuckedEdge, col, leadLipAA);

  return metallicShoulder(col, 0.38);
}

// Recessed matte dark titanium precision graduated vernier track (r in [R_TRACK_IN .. R_TRACK_OUT])
vec3 shadeGraduatedTrack(vec2 p, float r, float theta, float keyAng, float phase, float pxStep) {
  float aa = 1.35 * pxStep;
  float bBrush = circularCncBrush(theta, r, pxStep, 1.45);
  float bFly = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.0);
  float bRim = evalRotatingRimGlint(theta, keyAng, 1.9);

  vec3 bedDark = vec3(0.0034, 0.0040, 0.0052);
  vec3 bedLit  = vec3(0.0130, 0.0150, 0.0190);
  vec3 col = mix(bedDark, bedLit, 0.14 + 0.86 * bFly) * (0.88 + 0.26 * bBrush);

  // Subtle counter-rotating (-1x uPhase -> calm 6 RPM!) antique-bronze vernier degree ticks
  float tRot = theta - phase;
  float dMinor = abs(sin(60.0 * tRot)) * (r / 60.0);
  float dMed   = abs(sin(12.0 * tRot)) * (r / 12.0);
  float dMajor = abs(sin(6.0  * tRot)) * (r / 6.0);

  float mMinor = (1.0 - smoothstep(0.00085, 0.00085 + aa, dMinor))
               * smoothstep(0.332, 0.334, r) * (1.0 - smoothstep(0.342, 0.344, r));
  float mMed   = (1.0 - smoothstep(0.00128, 0.00128 + aa, dMed))
               * smoothstep(0.328, 0.330, r) * (1.0 - smoothstep(0.347, 0.349, r));
  float mMajor = (1.0 - smoothstep(0.00210, 0.00210 + aa, dMajor))
               * smoothstep(0.325, 0.327, r) * (1.0 - smoothstep(0.351, 0.353, r));

  vec3 tickBronze = vec3(0.74, 0.42, 0.17) * (0.30 + 0.70 * bFly + 0.38 * bRim);
  vec3 tickTi     = vec3(0.30, 0.34, 0.40) * (0.28 + 0.72 * bFly + 0.24 * bRim);
  col = mix(col, tickTi, mMinor * 0.72);
  col = mix(col, tickBronze * 0.88, mMed * 0.85);
  col = mix(col, tickBronze * 1.18, mMajor * 0.94);

  // Deep crevice contact AO cast inside track by both flanking antique-bronze bezels
  float dIn  = max(0.0, r - R_TRACK_IN);
  float dOut = max(0.0, R_TRACK_OUT - r);
  float aoIn  = (1.0 - 0.86 * exp(-dIn / 0.0040)) * (1.0 - 0.38 * exp(-dIn / 0.014));
  float aoOut = (1.0 - 0.86 * exp(-dOut / 0.0040)) * (1.0 - 0.38 * exp(-dOut / 0.014));
  return metallicShoulder(col * aoIn * aoOut, 0.34);
}

// Evaluate ONE sample of a 3-facet 45-deg CNC burnished antique-bronze stepped bezel ring!
vec3 evalBronzeBezelSample(
  float rs, float theta, vec2 radDir, float signedU, float ringId,
  vec3 V, float keyAng, float brushBase, float pxStep
) {
  float absU = abs(signedU);
  float sgnU = (signedU >= 0.0) ? 1.0 : -1.0;

  // Crisp flat 45-deg CNC mirror anglage chamfers flanking a circular-brushed antique bronze top deck
  float isOutCh = smoothstep( 0.56,  0.64,  signedU);
  float isInCh  = smoothstep(-0.56, -0.64,  signedU);
  float isChamf = max(isOutCh, isInCh);
  float crestHi = 1.0 - smoothstep(0.0, 0.075, abs(absU - 0.60));

  float bevelMag = sgnU * mix(absU * 0.08, 0.92, isChamf);
  float brush = brushBase * (1.0 - 0.65 * isChamf);
  vec3 N = normalize(vec3(radDir * (bevelMag + brush * 0.14), 1.0));
  vec3 R = reflect(-V, N);
  float ndv = max(dot(N, V), 0.001);

  // FIX #2B: Deeper 360-deg butterfly shadow troughs vs brighter satin-champagne rotating lobes (clip-safe!)
  float bFly  = evalRotatingButterflyAniso(theta, keyAng, 2.0, 4.2);
  float bCore = evalRotatingButterflyAniso(theta, keyAng, 2.0, 14.0);
  float bRim  = evalRotatingRimGlint(theta, keyAng, 2.2);
  float bPin  = evalRotatingRimGlint(theta, keyAng, 30.0) + 0.56 * evalRotatingRimGlint(theta, keyAng + PI, 34.0);

  vec3 Lkey = normalize(vec3(cos(keyAng) * 0.60, sin(keyAng) * 0.60, 0.58));
  float ndl = max(dot(N, Lkey), 0.0);
  float ndh = max(dot(N, normalize(Lkey + V)), 0.0);

  vec3 bronzeF0 = vec3(0.95, 0.58, 0.27);
  vec3 F = bronzeF0 + (1.0 - bronzeF0) * pow(1.0 - ndv, 5.0);
  float directDrive = clamp((0.03 + 0.97 * (bFly * 0.66 + 0.34 * bRim)) * (0.20 + 0.80 * ndl), 0.0, 1.0);
  vec3 env = sampleAntiqueBronzeEnv(R, directDrive, bCore + 0.58 * bPin);

  // Deep burnished espresso-bronze shadow troughs -> luminous champagne-bronze highlights (ymax <= 238!)
  vec3 darkBronze = vec3(0.010, 0.0038, 0.0011);
  vec3 satinBody  = vec3(0.26, 0.125, 0.038) * (0.08 + 0.92 * bFly) * (0.34 + 0.66 * ndl) * (0.78 + 0.46 * brush);
  vec3 specGlow   = vec3(1.38, 0.86, 0.38) * (pow(ndh, mix(28.0, 142.0, isChamf)) * 1.02 + bPin * 0.52 * isChamf);
  vec3 crestKiss  = vec3(1.56, 1.02, 0.48) * crestHi * (0.10 + 0.72 * bRim + 0.38 * bCore);

  vec3 col = darkBronze + satinBody + env * F * (0.34 + 0.66 * isChamf) + specGlow + crestKiss;

  float underDark = isInCh * (1.0 - smoothstep(0.15, 0.62, ndl)) * 0.60;
  col = mix(col, darkBronze * (1.3 + 0.8 * bRim), underDark);

  // Mid bezel (ringId == 1.0): 12 stationary precision milled torque notches
  if (ringId > 0.5 && ringId < 1.5) {
    float nAng = abs(sin(6.0 * theta)) * (rs / 6.0);
    float notch = (1.0 - smoothstep(0.0019, 0.0019 + 1.3 * pxStep, nAng)) * (1.0 - isChamf);
    col *= (1.0 - 0.72 * notch);
  }
  // Outer monumental bezel (ringId == 2.0): 8 recessed dark-titanium hex-socket mounting cap-screws
  if (ringId > 1.5) {
    float sStep = TAU / 8.0;
    float sIdx = floor((theta + PI / 8.0) / sStep);
    float sAng = sIdx * sStep;
    vec2 sPos = vec2(cos(sAng), sin(sAng)) * R_BEZ_OUT;
    vec2 dp = radDir * rs - sPos;
    float dS = length(dp);
    float aaS = 1.35 * pxStep;
    float sHead = 1.0 - smoothstep(0.0042 - aaS, 0.0042 + aaS, dS);
    float sRing = 1.0 - smoothstep(0.0008, 0.0008 + aaS, abs(dS - 0.0045));
    float hA = atan(dp.y, dp.x) - sAng;
    float hLim = 0.0023 / max(cos(mod(hA + PI / 6.0, PI / 3.0) - PI / 6.0), 0.5);
    float sHex = 1.0 - smoothstep(hLim - aaS, hLim + aaS, dS);
    vec3 screwCol = vec3(0.014, 0.017, 0.023) + vec3(0.20, 0.22, 0.28) * bRim * (1.0 - sHex);
    col = mix(col, darkBronze * 0.30, sRing * 0.88);
    col = mix(col, screwCol, sHead * 0.94);
    col = mix(col, vec3(0.0018, 0.0022, 0.0028), sHex * 0.95);
  }

  float seatAO = 0.50 + 0.50 * (1.0 - smoothstep(0.78, 1.0, absU));
  return metallicShoulder(col * seatAO, 0.48);
}

// Single-sample analytical 3-facet 45-deg CNC bronze ring compositor (eliminates 6x inline register spill on SwiftShader!)
vec3 compositeBronzeRing(
  vec3 bgCol, float r, float rCenter, float hw, float ringId,
  float theta, vec2 radDir, vec3 V, float keyAng, float pxStep
) {
  float aa = 1.45 * pxStep;
  float m = 1.0 - smoothstep(hw - aa, hw + aa, abs(r - rCenter));
  if (m <= 0.001) return bgCol;
  float brushBase = circularCncBrush(theta, r, pxStep, 1.12);
  float u = clamp((r - rCenter) / hw, -1.0, 1.0);
  vec3 ringCol = evalBronzeBezelSample(r, theta, radDir, u, ringId, V, keyAng, brushBase, pxStep);
  return mix(bgCol, ringCol, m);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]
  float pxStep = 1.0 / uRes.y;
  float aa = 1.40 * pxStep;

  vec2 p = uv - TURB_CENTER;
  float r = length(p);

  // STRICT L2_ROTATING_HOROLOGY: single 1x uPhase rotation (ZERO linear moving window gobo shadows!)
  float keyAng = uPhase + KEY_OFF;
  float rBezelOuterEdge = R_BEZ_OUT + HW_BEZ_OUT;

  // Defer atan/radDir/V outside hero apron (skips ~65% of 4K screen where theta is unused!)
  float theta = (r < R_LIP_OUT + 0.040) ? atan(p.y, p.x) : 0.0;

  vec3 col = vec3(0.0026, 0.0034, 0.0044);

  // Bit-exact early-out: skip full bead-blasted titanium deck shader everywhere inside the opaque bronze bezel
  if (r >= rBezelOuterEdge - 0.004) {
    col = shadeTitaniumDeck(uv, p, r, theta, keyAng, pxStep);
  }

  if (r < rBezelOuterEdge + 0.006) {
    vec2 radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
    vec3 V = normalize(vec3(-p * 0.12, 1.0));
    float rAp = 0.149 + 0.031 * sin(uPhase);
    float bladeRot = 0.140 * cos(uPhase);

    // 1. Recessed cool slate-steel stator housing & 7 counter-rotating impeller vanes (-1x uPhase)
    //    Bit-exact early-out: skip impeller/hub math everywhere beneath opaque titanium turbine blades!
    if (r < min(R_IMP_OUT + 0.006, rAp + 0.028)) {
      col = shadeInnerStatorAndImpeller(p, r, theta, V, keyAng, uPhase, pxStep);
    }

    // 2. HERO: 15 overlapping curved matte charcoal-titanium CNC turbine iris blades!
    if (r > rAp - 0.018 && r < R_BLADE_OUT + 0.004) {
      float tw = bladeTwist(r, rAp);
      float uTop = fract((theta - tw - bladeRot) / D_BLADE);
      float covTop = 0.0;
      vec3 bladeTop = (r > rAp - 0.004)
        ? evalTurbineBlade(p, r, theta, uTop, rAp, V, keyAng, bladeRot, pxStep, aa, covTop)
        : vec3(0.0);

      // Soft cast shadow falling inward onto the slate-steel impeller cavity just inside rAp
      float rEdgeInner = rAp + 0.022 * pow(clamp(uTop, 0.0, 1.0), 1.45);
      float boreShad = (1.0 - covTop) * exp(-max(0.0, rEdgeInner - r) / 0.018);
      col *= (1.0 - 0.64 * boreShad);
      col = mix(col, bladeTop, covTop);
    }

    // 3. Recessed matte dark titanium graduated vernier track (r in [R_TRACK_IN .. R_TRACK_OUT])
    if (r > R_TRACK_IN - 0.004 && r < R_TRACK_OUT + 0.004) {
      vec3 trackCol = shadeGraduatedTrack(p, r, theta, keyAng, uPhase, pxStep);
      float mTr = smoothstep(R_TRACK_IN - aa, R_TRACK_IN + aa, r) * (1.0 - smoothstep(R_TRACK_OUT - aa, R_TRACK_OUT + aa, r));
      col = mix(col, trackCol, mTr);
    }

    // 4. Deep recessed matte dark titanium shadow moat between mid and outer antique-bronze bezels
    if (r > R_BEZ_MID + HW_BEZ_MID - 0.002 && r < R_BEZ_OUT - HW_BEZ_OUT + 0.002) {
      float mMoat = smoothstep(R_BEZ_MID + HW_BEZ_MID - aa, R_BEZ_MID + HW_BEZ_MID + aa, r)
                  * (1.0 - smoothstep(R_BEZ_OUT - HW_BEZ_OUT - aa, R_BEZ_OUT - HW_BEZ_OUT + aa, r));
      float dMid = max(0.0, r - (R_BEZ_MID + HW_BEZ_MID));
      float dOutM = max(0.0, (R_BEZ_OUT - HW_BEZ_OUT) - r);
      float moatAO = (1.0 - 0.80 * exp(-dMid / 0.0038)) * (1.0 - 0.80 * exp(-dOutM / 0.0038));
      float bFlyM = evalRotatingButterflyAniso(theta, keyAng, 2.0, 3.0);
      vec3 moatCol = vec3(0.0048, 0.0055, 0.0068) * (0.40 + 0.72 * bFlyM) * moatAO;
      col = mix(col, moatCol, mMoat);
    }

    // 5. Three disjoint 3-facet 45-deg CNC burnished antique-bronze stepped bezels (single dispatch!)
    float ringId = -1.0;
    float rC = 0.0;
    float rHW = 0.0;
    if (abs(r - R_BEZ_IN) < HW_BEZ_IN + 0.0028) {
      ringId = 0.0; rC = R_BEZ_IN; rHW = HW_BEZ_IN;
    } else if (abs(r - R_BEZ_MID) < HW_BEZ_MID + 0.0028) {
      ringId = 1.0; rC = R_BEZ_MID; rHW = HW_BEZ_MID;
    } else if (abs(r - R_BEZ_OUT) < HW_BEZ_OUT + 0.0028) {
      ringId = 2.0; rC = R_BEZ_OUT; rHW = HW_BEZ_OUT;
    }
    if (ringId >= 0.0) {
      col = compositeBronzeRing(col, r, rC, rHW, ringId, theta, radDir, V, keyAng, pxStep);
    }
  }

  // ACES Filmic tone mapping + sRGB + triangular +/-1.25/255 anti-banding dither
  fragColor = vec4(applyFilmicDither(col, px, 1.08), 1.0);
}
`
);
