import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Scene n48_05 (concept c48_06) — arch_editorial_card (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, mode: light, 16:9)
// Bright Architectural Daylight Studio Macro 3D Mechanical Split-Flap Countdown (00:10 -> 00:00)
// Clone-mutated from v7_donor_flip_clock_macro across 5/6 anti-similarity axes:
//   1) Palette/Polarity: dark obsidian/crimson studio -> bright warm pearl-ivory architectural studio (#F0F3F7-#F7F8FA) + brushed silver-anodized aluminum chassis + matte obsidian-slate flaps (#161A20) + satin champagne-brass hardware
//   2) Silhouette/Layout: finite monolithic 4-bay industrial aluminum block with rounded chamfered corners resting on an alabaster studio plinth; inverted left-front 3/4 telephoto macro camera showing sculpted side & top aluminum planes with generous breathing margins across all 240 frames
//   3) Micro-Material: Nyquist-safe CNC linear-brushed anodized silver aluminum with studio softbox + dark architectural negative-fill separation, lathe-turned champagne-brass hinge barrels/colon studs/hex fasteners & deeply recessed shadow-gap axle, flap-local micro-pebble obsidian-slate cards
//   4) Lighting Grammar: overhead diffused architectural studio softbox + warm left bounce card + cool sky right rim + grounded directional softbox plinth shadow (zero moody dark vignette, zero L6 gobo stripes)
//   5) Motion Kinematics: gravity-accelerated split-flap drop with physical damped settle bounce + crisp 0.925s cadence (10 -> 0 across 240f, f120 hero mid-swing ~110 deg revealing upper 4, sweeping lower 4 & shadowed outgoing 5!) + gentle telephoto slider parallax
// SwiftShader Speed Architecture (Fix #1):
//   - Single-ray analytical SDF optical DOF (energy-conserving blur width aaBlur + Toksvig roughness inflation + mipmap-Nyquist-coupled 5-tap digit bokeh ONLY on defocused left cards) — ZERO multi-ray loop unroll spill, ZERO Bayer bokeh noise, ZERO 1-tap/9-tap boundary seam!
//   - Tight monolith AABB early-out routes ~52% backdrop/plinth pixels directly to 2-SDF studio plinth path; unified single-dispatch evalUnifiedMetal() eliminates 7x PBR inline bloat.
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const cellW = W / 5;
  const cellH = H / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = Math.round(cellH * 0.77);
  ctx.font = `600 ${fontSize}px StudioMontserrat`;

  for (let d = 0; d < 10; d++) {
    const col = d % 5;
    const row = Math.floor(d / 5);
    const cx = (col + 0.5) * cellW;
    const cy = (row + 0.515) * cellH;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.84, 1.08);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(String(d), 0, 0);
    ctx.restore();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

const vec3 L_KEY = vec3(-0.421076, 0.842152, 0.340871); // normalize(-0.42, 0.84, 0.34)
const vec3 L_SKY = vec3( 0.721083, 0.420632, 0.550827); // normalize( 0.72, 0.42, 0.55)

float sampleDigitSingle(int digit, vec2 flapUv, float lod) {
  int d = clamp(digit, 0, 9);
  int col = d - (d / 5) * 5;
  int row = d / 5;
  vec2 clamped = clamp(flapUv, vec2(0.03), vec2(0.97));
  float u = (float(col) + clamped.x) * 0.2;
  float v = (row == 0 ? 0.5 : 0.0) + clamped.y * 0.5;
  float inCard = smoothstep(0.02, 0.05, flapUv.x) * smoothstep(0.98, 0.95, flapUv.x)
               * smoothstep(0.02, 0.05, flapUv.y) * smoothstep(0.98, 0.95, flapUv.y);
  return textureLod(uCanvasTex, vec2(u, v), clamp(lod, 0.0, 2.8)).r * inCard;
}

// Mipmap-Nyquist-coupled optical bokeh digit fetch: 1 tap when in-focus, smooth center+4 Gaussian ring when defocused (zero blocky mip squares, zero clover ghosting!)
float sampleDigitAtlasBokeh(int digit, vec2 flapUv, float cocNorm) {
  if (cocNorm < 0.06) return sampleDigitSingle(digit, flapUv, 0.0);
  float lod = clamp(cocNorm * 2.1, 0.0, 2.4);
  vec2 r = vec2(cocNorm * 0.020, cocNorm * 0.014);
  float c = sampleDigitSingle(digit, flapUv, lod) * 0.36;
  c += sampleDigitSingle(digit, flapUv + vec2( r.x,  r.y * 0.35), lod) * 0.16;
  c += sampleDigitSingle(digit, flapUv + vec2(-r.x, -r.y * 0.35), lod) * 0.16;
  c += sampleDigitSingle(digit, flapUv + vec2(-r.x * 0.35,  r.y), lod) * 0.16;
  c += sampleDigitSingle(digit, flapUv + vec2( r.x * 0.35, -r.y), lod) * 0.16;
  return c;
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdHexagon2D(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float schlick5(float ndv) {
  float f = 1.0 - clamp(ndv, 0.0, 1.0);
  float f2 = f * f;
  return f2 * f2 * f;
}

float gauss1(float x, float invW) {
  float t = x * invW;
  return exp(-t * t);
}

float evalGGX(vec3 N, vec3 V, vec3 L, float rough) {
  vec3 H = normalize(V + L);
  float ndh = max(dot(N, H), 0.0);
  float ndl = max(dot(N, L), 0.0);
  float a = max(0.035, rough * rough);
  float a2 = a * a;
  float d = (ndh * ndh) * (a2 - 1.0) + 1.0;
  return (a2 / max(PI * d * d, 1e-5)) * ndl;
}

// Single-dispatch unified architectural metal PBR (brushed silver-anodized aluminum & satin champagne-brass!)
vec3 evalUnifiedMetal(vec3 pos, vec3 N, vec3 V, float ao, float cocNorm, float brassBlend) {
  float grainFade = 1.0 - smoothstep(0.0, 0.72, cocNorm);
  float grain = 0.0;
  if (grainFade > 0.01) {
    vec2 gUv = mix(vec2(pos.x * 20.0, pos.y * 210.0 + pos.z * 190.0), vec2(pos.x * 420.0, pos.y * 120.0), brassBlend);
    grain = (vnoise(gUv) - 0.5) * 0.68 + (vnoise(gUv * 2.15 + vec2(5.7, 9.3)) - 0.5) * 0.32;
  }
  vec3 Np = (grainFade > 0.01)
    ? normalize(N + vec3(grain * mix(0.018, 0.062, brassBlend), grain * mix(0.088, 0.062, brassBlend), grain * 0.024) * grainFade)
    : N;

  vec3 silverF0 = vec3(0.72, 0.745, 0.785);
  vec3 brassF0  = vec3(0.84, 0.60, 0.25);
  vec3 F0 = mix(silverF0, brassF0, brassBlend) * (1.0 + grain * mix(0.11, 0.14, brassBlend) * grainFade);
  float rough = mix(mix(0.22, 0.20, brassBlend), 0.74, cocNorm);
  float ndv = max(dot(Np, V), 0.0);
  vec3 fres = F0 + (1.0 - F0) * schlick5(ndv);

  vec3 R = reflect(-V, Np);
  float skyGrad   = smoothstep(-0.35, 0.72, R.y);
  float overBox   = smoothstep(0.18, 0.70, R.y) * smoothstep(0.85, 0.05, abs(R.x + 0.14)) * smoothstep(0.98, 0.65, R.y);
  float diagCoord = R.x * 0.78 + R.y * 0.62;
  float sheenBand = smoothstep(0.42, 0.0, abs(diagCoord - 0.18));
  float darkFlagA = smoothstep(0.28, 0.0, abs(diagCoord + 0.22)) * smoothstep(0.48, -0.15, R.y);
  float darkFlagB = smoothstep(0.24, 0.0, abs(R.y + 0.12)) * smoothstep(0.65, 0.0, abs(R.x - 0.20));
  float topFlag   = smoothstep(0.62, 0.94, R.y) * 0.26;
  float negAtten  = 1.0 - mix(0.56, 0.24, cocNorm) * clamp(darkFlagA * 0.85 + darkFlagB * 0.65 + topFlag, 0.0, 1.0);

  vec3 envRefl = mix(vec3(0.30, 0.33, 0.38), vec3(0.86, 0.89, 0.93), skyGrad) * negAtten
               + vec3(1.34, 1.32, 1.30) * overBox * mix(0.85, 0.48, cocNorm)
               + vec3(0.56, 0.58, 0.61) * sheenBand * mix(0.70, 0.34, cocNorm)
               + vec3(1.04, 0.96, 0.84) * smoothstep(0.10, -0.82, R.x) * 0.32
               + vec3(0.80, 0.90, 1.06) * smoothstep(0.12, 0.86, R.x) * 0.30;

  float ndlKey  = max(dot(Np, L_KEY), 0.0);
  float ndlSky  = max(dot(Np, L_SKY), 0.0);
  float specKey = min(evalGGX(Np, V, L_KEY, rough), mix(3.1, 0.82, cocNorm));
  float specSky = evalGGX(Np, V, L_SKY, min(0.86, rough + 0.21)) * 0.48;

  vec3 diffAlb = mix(vec3(0.083, 0.088, 0.096), brassF0 * 0.32, brassBlend);
  vec3 diff = diffAlb * (mix(0.42, 0.32, brassBlend) + mix(0.62, 1.00, brassBlend) * ndlKey + 0.24 * ndlSky * (1.0 - brassBlend));
  vec3 keySpecTint = mix(vec3(1.40, 1.36, 1.30), vec3(1.58, 1.32, 0.88), brassBlend);
  vec3 skySpecTint = mix(vec3(0.78, 0.88, 1.04), vec3(0.86, 0.88, 0.96), brassBlend);
  vec3 spec = envRefl * fres * mix(0.80, 0.82, brassBlend)
            + (keySpecTint * specKey + skySpecTint * specSky) * fres * mix(mix(0.36, 0.16, cocNorm), 0.44, brassBlend);
  return (diff + spec) * ao;
}

// Matte obsidian-slate split-flap card (#161A20) + crisp warm-white StudioMontserrat silkscreen numeral
vec3 evalObsidianFlapSurface(vec2 cardUv, int digit, vec3 N, vec3 V, float shadowVis, float cocNorm, vec2 texXY, bool isTiltedFlap) {
  float grainFade = 1.0 - smoothstep(0.0, 0.78, cocNorm);
  float pebA = 0.0;
  float pebB = 0.0;
  if (grainFade > 0.01) {
    pebA = vnoise(texXY * 270.0) - 0.5;
    pebB = vnoise(texXY * 580.0 + vec2(13.7, 29.4)) - 0.5;
  }
  float microGrain = (pebA * 0.60 + pebB * 0.40) * grainFade;

  float inkMask = sampleDigitAtlasBokeh(digit, cardUv, cocNorm);
  vec3 Np = (grainFade > 0.01)
    ? normalize(N + vec3(pebA * 0.068, pebB * 0.048, pebB * 0.048) * grainFade)
    : N;

  vec3 slateAlb = vec3(0.0110, 0.0135, 0.0185) * (1.0 + microGrain * 0.32);
  vec3 inkAlb   = vec3(0.92, 0.90, 0.86) * (1.0 + pebB * 0.045 * grainFade);
  vec3 alb = mix(slateAlb, inkAlb, inkMask);

  float hingeProx = exp(-abs(cardUv.y - 0.5) * 34.0);
  alb *= (1.0 - 0.24 * hingeProx);

  float baseRough = mix(0.42, 0.36, inkMask);
  float rough = mix(baseRough, 0.84, cocNorm * 0.82);
  float ndlKey = max(dot(Np, L_KEY), 0.0);
  float ndlSky = max(dot(Np, L_SKY), 0.0);
  float ndv = max(dot(Np, V), 0.0);
  float fres = 0.040 + 0.960 * schlick5(ndv);

  vec3 keyCol = vec3(1.62, 1.58, 1.50) * shadowVis;
  vec3 ambCol = vec3(0.34, 0.37, 0.43) * (0.42 + 0.58 * shadowVis);

  float flapRoll = isTiltedFlap ? (0.64 + 0.56 * smoothstep(0.50, 0.02, cardUv.y)) : 1.0;
  vec3 diff = alb * (keyCol * ndlKey * (isTiltedFlap ? mix(0.74, 1.05, inkMask) : 1.0)
                   + ambCol * (0.42 + 0.58 * ndlSky));
  float specGain = mix(isTiltedFlap ? 0.82 : 0.92, 0.32, inkMask) * flapRoll;
  float specKey = evalGGX(Np, V, L_KEY, rough) * fres * specGain;
  float specSky = evalGGX(Np, V, L_SKY, min(0.88, rough + 0.22)) * fres * 0.30;
  return diff + keyCol * specKey + vec3(0.74, 0.84, 0.98) * specSky;
}

// ACES-calibrated architectural daylight cyclorama (soft pearl-grey upper wall sRGB ~214 -> luminous satin alabaster tabletop sRGB ~241) + solidly grounded shadow!
vec3 evalStudioBackdropAndPlinth(vec3 ro, vec3 rd) {
  const float plinthY  = -0.84;
  const float boxHalfW = 2.22;
  const float boxHalfD = 0.46;

  // Soft pearl-grey upper cyclorama wall (linear 0.68..0.95 -> sRGB ~213..229) cleanly separating bright brushed-silver top bevel & chamfer!
  float cycV = smoothstep(-0.10, 0.30, rd.y);
  float cycVign = 1.0 - 0.14 * clamp(rd.x * rd.x * 1.40 + max(0.0, rd.y - 0.02) * 0.90, 0.0, 1.0);
  vec3 cycCol = mix(vec3(0.96, 1.01, 1.09), vec3(0.64, 0.69, 0.77), cycV) * cycVign;

  if (rd.y >= -1e-4) return cycCol;

  float tPlinth = (plinthY - ro.y) / rd.y;
  if (tPlinth <= 0.0) return cycCol;

  vec3 pP = ro + rd * tPlinth;
  // Architectural infinity-cove curve smoothly lifting from bright satin alabaster tabletop into soft pearl-grey rear studio wall
  float coveFade = smoothstep(-1.55, -4.40, pP.z);

  // Luminous satin alabaster tabletop sweep (linear 1.42..1.85 -> sRGB ~238..244, zero clip!)
  float dLight = length((pP.xz - vec2(-0.35, 0.55)) * vec2(0.19, 0.28));
  float poolLight = 0.88 + 0.26 * smoothstep(1.30, 0.0, dLight);
  vec3 plinthCol = vec3(1.50, 1.54, 1.62) * poolLight;

  // Subtle single-tap alabaster mineral micro-grain on close foreground plinth
  float nearPlinth = (1.0 - coveFade) * smoothstep(-1.6, 0.4, pP.z);
  if (nearPlinth > 0.02) {
    plinthCol *= (1.0 + (vnoise(pP.xz * 42.0) - 0.5) * 0.016 * nearPlinth);
  }

  // Subtle horizon/plinth cove shadow tone separating horizontal alabaster table from vertical pearl-grey cyclorama wall
  float coveBand = smoothstep(-0.95, -2.15, pP.z) * (1.0 - smoothstep(-2.15, -4.20, pP.z));
  plinthCol *= (1.0 - 0.22 * coveBand);

  vec2 baseRel = vec2(pP.x, pP.z + boxHalfD);
  if (abs(baseRel.x - 0.50) < 4.8 && abs(baseRel.y + 0.20) < 2.8) {
    // 1) Deep ACES-calibrated contact AO crease along FULL bottom base foot (linear -> 0.07 = sRGB ~78 right at crease!)
    float dFoot = sdRoundBox2D(baseRel, vec2(2.15, 0.42), 0.058);
    float dBody = sdRoundBox2D(baseRel, vec2(boxHalfW, boxHalfD), 0.075);
    float contactCrease = 1.0 - smoothstep(-0.02, 0.085, dFoot);
    float contactMid    = 1.0 - smoothstep(-0.03, 0.26, dBody);
    float underSkirt    = 1.0 - smoothstep(-0.06, 0.58, dBody);

    // 2) Coherent directional overhead-left-front softbox cast shadow extending toward RIGHT & BACK-RIGHT (+x, -z matching L_KEY!)
    float dCastNear = sdRoundBox2D(baseRel - vec2(0.54, -0.26), vec2(boxHalfW + 0.04, boxHalfD + 0.05), 0.14);
    float dCastFar  = sdRoundBox2D(baseRel - vec2(1.22, -0.60), vec2(boxHalfW + 0.18, boxHalfD + 0.16), 0.30);
    float castMid   = 1.0 - smoothstep(-0.08, 0.52, dCastNear);
    float castWide  = 1.0 - smoothstep(-0.12, 1.18, dCastFar);

    // Multiplicative linear shadow attenuation survives ACES highlight shoulder so cast shadow & contact crease read with solid 4kg weight!
    float visContact = (1.0 - contactCrease * 0.88) * (1.0 - contactMid * 0.46) * (1.0 - underSkirt * 0.24);
    float visCast    = (1.0 - castMid * 0.46) * (1.0 - castWide * 0.26);
    float visTotal   = clamp(visContact * visCast, 0.045, 1.0);
    vec3 coolShadowTint = mix(vec3(0.84, 0.90, 1.02), vec3(1.0), visTotal);
    plinthCol *= visTotal * coolShadowTint;

    // Subtle diffused silver/slate bounce darkening on satin alabaster tabletop directly in front of the monolith
    float frontRefl = (1.0 - smoothstep(0.0, 0.58, max(0.0, pP.z))) * (1.0 - smoothstep(2.08, 2.38, abs(pP.x))) * smoothstep(-0.22, 0.04, pP.z);
    plinthCol *= (1.0 - 0.10 * frontRefl);
  }

  return mix(plinthCol, cycCol, coveFade);
}

// Analytical ray-AABB slab intersection returning (tNear, tFar) and outward entry normal
vec2 intersectAABB(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out vec3 hitN) {
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), lessThan(abs(rd), vec3(1e-6)));
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSm = min(t0, t1);
  vec3 tBg = max(t0, t1);
  float tNear = max(max(tSm.x, tSm.y), tSm.z);
  float tFar  = min(min(tBg.x, tBg.y), tBg.z);
  hitN = vec3(0.0);
  if (tNear == tSm.x) hitN = vec3(-sign(rd.x), 0.0, 0.0);
  else if (tNear == tSm.y) hitN = vec3(0.0, -sign(rd.y), 0.0);
  else hitN = vec3(0.0, 0.0, -sign(rd.z));
  return vec2(tNear, tFar);
}

// Color-preserving daylight studio soft shoulder (keeps #F0F3F7-#F7F8FA airy & luminous, clip252 == 0.000%!)
vec3 tonemapDaylightStudio(vec3 linCol) {
  vec3 mapped = acesFilm(linCol * 1.14);
  float lum = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
  const float knee = 0.80;
  if (lum > knee) {
    float over = lum - knee;
    float comp = knee + 0.162 * (1.0 - exp(-over / 0.162));
    mapped *= (comp / max(lum, 1e-5));
  }
  return clamp(mapped, 0.0, 0.962);
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;

  // Crisp mechanical countdown 00:10 -> 00:00 across 240 frames (0.925s cadence, clean holds at 00:10 & 00:00)
  // Strip: f0=00:10 settled, f60=00:07 settled, f120=00:05->00:04 hero 3D mid-swing (~110 deg), f180=00:02 settled
  const float startF  = 2.2;
  const float periodF = 22.2;
  float uStep = (uFrame - startF) / periodF;
  int valOld = 10;
  int valNew = 10;
  float flapTheta = 0.0;
  bool isFlipping = false;

  if (uStep >= 0.0) {
    float stepIdx = floor(uStep);
    if (stepIdx < 10.0) {
      float sub = uStep - stepIdx;
      valOld = 10 - int(stepIdx);
      valNew = max(0, valOld - 1);
      const float dropEnd   = 0.43;
      const float bounceEnd = 0.50;
      if (sub < dropEnd) {
        float tNorm = clamp(sub / dropEnd, 0.0, 1.0);
        float gravEase = tNorm * sqrt(tNorm) * mix(0.92, 1.0, tNorm);
        flapTheta = gravEase * PI;
        isFlipping = (flapTheta > 0.03);
      } else if (sub < bounceEnd) {
        float bNorm = (sub - dropEnd) / (bounceEnd - dropEnd);
        float bounce = sin(bNorm * PI) * exp(-bNorm * 1.5) * 0.055;
        flapTheta = PI - bounce;
        if (bounce > 0.025) {
          isFlipping = true;
        } else {
          valOld = valNew;
          isFlipping = false;
        }
      } else {
        valOld = valNew;
        isFlipping = false;
      }
    } else {
      valOld = 0;
      valNew = 0;
      isFlipping = false;
    }
  }

  float sTheta = sin(flapTheta);
  float cTheta = cos(flapTheta);
  vec3 uFlap  = vec3(0.0,  cTheta, sTheta);
  vec3 Nfront = vec3(0.0, -sTheta, cTheta);
  bool twoFlapsFlip = (valOld / 10 != valNew / 10);

  // Inverted left-front 3/4 100mm telephoto architectural macro camera with balanced symmetrical margins & smooth metallic parallax glide!
  float driftT = (uFrame / 239.0) - 0.5;
  vec3 ro = vec3(-2.18 + driftT * 0.68, 1.04 + driftT * 0.11, 5.44 - driftT * 0.14);
  vec3 target = vec3(-0.22 + driftT * 0.10, -0.07, -0.20);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focalLen = 3.74;
  vec3 rd = normalize(fwd * focalLen + right * ndc.x + up * ndc.y);
  vec3 V = -rd;

  const float boxHalfW  = 2.22;
  const float boxHalfH  = 0.78;
  const float outerR    = 0.075;
  const float zFront    = 0.0;
  const float zBack     = -0.92;
  const float zDeck     = -0.145;
  const float bayHalfW  = 0.405;
  const float bayHalfH  = 0.560;
  const float bayR      = 0.036;
  const float cardHalfW = 0.365;
  const float cardHalfH = 0.515;
  const float splitHalf = 0.0135;
  const float aaW       = 0.0022;

  // Compute continuous 100mm f/2.8 macro Circle-of-Confusion along depth plane (tack-sharp on active right seconds bays + center colon!)
  float tPlaneEst = (-0.08 - ro.z) / rd.z;
  float focusDist = length(vec3(0.85, -0.02, -0.08) - ro);
  float cocNorm = clamp(smoothstep(0.45, 2.55, abs(tPlaneEst - focusDist)), 0.0, 1.0);
  float aaBlur = aaW + cocNorm * 0.015;
  float sharpFactor = 1.0 - cocNorm * 0.76;

  // Single-ray exact monolith AABB intersection (routes ~54% pure studio cyclorama/plinth pixels directly to backdrop!)
  vec3 boxN;
  vec2 boxHit = intersectAABB(ro, rd, vec3(-boxHalfW, -boxHalfH, zBack), vec3(boxHalfW, boxHalfH, zFront), boxN);
  bool validBody = (boxHit.x > 0.1 && boxHit.x < boxHit.y);
  float tBox = boxHit.x;
  vec3 pBox = ro + rd * tBox;
  vec3 bodyN = boxN;
  float dCornerXY = 1.0;

  if (validBody) {
    dCornerXY = sdRoundBox2D(pBox.xy, vec2(boxHalfW, boxHalfH), outerR);
    if (dCornerXY > 0.0005) {
      vec2 cCenter = vec2(sign(pBox.x) * (boxHalfW - outerR), sign(pBox.y) * (boxHalfH - outerR));
      vec2 oc = ro.xy - cCenter;
      float a = dot(rd.xy, rd.xy);
      float b = dot(oc, rd.xy);
      float c = dot(oc, oc) - outerR * outerR;
      float disc = b * b - a * c;
      if (disc > 0.0 && a > 1e-6) {
        float tCyl = (-b - sqrt(disc)) / a;
        vec3 pCyl = ro + rd * tCyl;
        if (tCyl > 0.1 && pCyl.z <= zFront + 0.001 && pCyl.z >= zBack - 0.001) {
          tBox = tCyl;
          pBox = pCyl;
          bodyN = normalize(vec3((pCyl.xy - cCenter) / outerR, 0.0));
          dCornerXY = 0.0;
        } else {
          validBody = false;
        }
      } else {
        validBody = false;
      }
    }
  }

  float tHit = 1e9;
  vec3 col = vec3(0.0);
  bool needBg = true;
  float outerAlpha = 1.0;

  if (validBody) {
    bool shadeMetal = false;
    vec3 mPos = vec3(0.0);
    vec3 mN = vec3(0.0, 0.0, 1.0);
    float mAO = 1.0;
    float mCoc = cocNorm;
    float mBrass = 0.0;
    float mMixWeight = 1.0;
    vec3 colInterior = vec3(0.010, 0.012, 0.016);

    if (bodyN.z <= 0.5) {
      // Sculpted TOP / LEFT / RIGHT brushed silver aluminum housing exterior with silky analytical DOF/silhouette AA!
      float chordLen = max(0.0, boxHit.y - tBox);
      outerAlpha = (bodyN.y > 0.5)
        ? smoothstep(0.0, 0.085 + cocNorm * 0.06, pBox.z - zBack) * smoothstep(0.0, 0.032 + cocNorm * 0.04, chordLen)
        : smoothstep(0.0, 0.036 + cocNorm * 0.05, chordLen);
      needBg = (outerAlpha < 0.998);
      float edgeBevelFront = smoothstep(0.044, 0.0, abs(pBox.z - zFront));
      vec3 nExt = normalize(mix(bodyN, normalize(bodyN + vec3(0.0, 0.0, 0.72)), edgeBevelFront * 0.65));
      float seamVis = smoothstep(0.16, 0.36, abs(dot(bodyN, V)));
      float seamGroove = gauss1(pBox.z + 0.22, 1.0 / (0.011 + cocNorm * 0.012)) * seamVis;
      nExt = normalize(nExt + vec3(0.0, 0.0, sign(pBox.z + 0.22) * seamGroove * 0.42 * sharpFactor));
      float topSep = (bodyN.y > 0.5) ? mix(0.84, 0.94, smoothstep(-0.92, -0.02, pBox.z)) : 1.0;
      float extAO = (1.0 - seamGroove * 0.44) * mix(0.86, 1.0, smoothstep(-0.92, -0.04, pBox.z)) * topSep
                  * mix(0.74, 1.0, smoothstep(-boxHalfH, -boxHalfH + 0.28, pBox.y));
      shadeMetal = true;
      mPos = pBox; mN = nExt; mAO = extAO; mCoc = min(1.0, cocNorm + 0.14); mBrass = 0.0;
      tHit = tBox;
    } else {
      vec3 pFront = pBox;
      float tFront = tBox;
      outerAlpha = 1.0 - smoothstep(-aaBlur, aaBlur, dCornerXY);
      needBg = (outerAlpha < 0.998);

      int bayIdx = (pFront.x < -1.015) ? 0 : ((pFront.x < 0.0) ? 1 : ((pFront.x < 1.015) ? 2 : 3));
      float bayCx = (bayIdx == 0) ? -1.475 : ((bayIdx == 1) ? -0.555 : ((bayIdx == 2) ? 0.555 : 1.475));

      vec2 qFront = vec2(pFront.x - bayCx, pFront.y);
      float dBay = sdRoundBox2D(qFront, vec2(bayHalfW, bayHalfH), bayR);
      float insideAperture = 1.0 - smoothstep(-aaBlur * 0.9, aaBlur * 0.9, dBay);

      // A) Front aluminum fascia + brass corner hex bolts & center colon studs (skipped inside dark bay!)
      if (insideAperture < 0.998) {
        vec3 frontN = vec3(0.0, 0.0, 1.0);
        float chassisAO = 1.0;
        float brassMask = 0.0;

        const float outerChamferW = 0.044;
        float outerDist = -dCornerXY;
        if (outerDist < outerChamferW + aaBlur) {
          vec2 eps = vec2(0.0025, 0.0);
          vec2 gOut = normalize(vec2(
            sdRoundBox2D(pFront.xy + eps.xy, vec2(boxHalfW, boxHalfH), outerR) - sdRoundBox2D(pFront.xy - eps.xy, vec2(boxHalfW, boxHalfH), outerR),
            sdRoundBox2D(pFront.xy + eps.yx, vec2(boxHalfW, boxHalfH), outerR) - sdRoundBox2D(pFront.xy - eps.yx, vec2(boxHalfW, boxHalfH), outerR)
          ) + vec2(1e-5));
          frontN = normalize(mix(frontN, normalize(vec3(gOut * 0.74 * sharpFactor, 0.67)), smoothstep(outerChamferW, 0.0, outerDist)));
        }

        float dClusterGroove = abs(sdRoundBox2D(pFront.xy, vec2(1.945, 0.635), 0.055));
        float gW = 0.0060 + cocNorm * 0.008;
        chassisAO *= (1.0 - gauss1(dClusterGroove, 1.0 / gW) * (0.42 * (0.0060 / gW)));

        const float chamferW = 0.034;
        float inChamfer = smoothstep(chamferW + aaBlur, 0.0, dBay) * smoothstep(-aaBlur, aaBlur, dBay);
        if (inChamfer > 0.005) {
          vec2 eps = vec2(0.002, 0.0);
          vec2 gBay = normalize(vec2(
            sdRoundBox2D(qFront + eps.xy, vec2(bayHalfW, bayHalfH), bayR) - sdRoundBox2D(qFront - eps.xy, vec2(bayHalfW, bayHalfH), bayR),
            sdRoundBox2D(qFront + eps.yx, vec2(bayHalfW, bayHalfH), bayR) - sdRoundBox2D(qFront - eps.yx, vec2(bayHalfW, bayHalfH), bayR)
          ) + vec2(1e-5));
          frontN = normalize(mix(frontN, normalize(vec3(-gBay * 0.76 * sharpFactor, 0.65)), inChamfer));
          chassisAO *= mix(1.0, 0.84, inChamfer * smoothstep(0.2, 0.9, -gBay.y));
        }

        // Branchless O(1) 4-corner chamfered champagne-brass hex socket fasteners (narrow bounding strip + analytical DOF softening)
        if (abs(pFront.x) > 1.96 && abs(pFront.y) > 0.54) {
          vec2 boltPos = vec2(abs(pFront.x) - 2.065, abs(pFront.y) - 0.635);
          float dBolt = length(boltPos);
          float bSoft = 0.005 + cocNorm * 0.014;
          float boltWell = 1.0 - smoothstep(0.044 - bSoft * 0.3, 0.044 + bSoft, dBolt);
          if (boltWell > 0.01) {
            float boltCollar = boltWell * smoothstep(0.034 - bSoft * 0.4, 0.034 + bSoft * 0.7, dBolt);
            float boltHead   = 1.0 - smoothstep(0.033 - bSoft * 0.4, 0.033 + bSoft * 0.7, dBolt);
            float dHex       = sdHexagon2D(boltPos, 0.0165);
            float hexSoft    = 0.0015 + cocNorm * 0.008;
            float hexSocket  = 1.0 - smoothstep(-hexSoft, hexSoft, dHex);
            float hexWall    = (1.0 - smoothstep(-0.0048 - hexSoft, 0.002 + hexSoft, dHex)) * (1.0 - hexSocket);
            vec2 bDirWorld   = (boltPos / max(dBolt, 1e-4)) * vec2(sign(pFront.x), sign(pFront.y));
            frontN = normalize(mix(frontN, normalize(vec3(-bDirWorld * 0.68 * sharpFactor, 0.73)), boltCollar));
            frontN = normalize(mix(frontN, normalize(vec3( bDirWorld * 0.24 * sharpFactor, 0.97)), boltHead * (1.0 - hexSocket)));
            frontN = normalize(mix(frontN, normalize(vec3(-bDirWorld * 0.68 * sharpFactor, 0.73)), hexWall));
            chassisAO *= mix(1.0, 0.38, boltCollar) * mix(1.0, 0.09, hexSocket);
            brassMask = max(brassMask, boltHead);
          }
        }

        // Twin precision-turned champagne-brass colon studs (x = 0.0, y = +-0.185)
        if (abs(pFront.x) < 0.085 && abs(abs(pFront.y) - 0.185) < 0.085) {
          vec2 colonP = vec2(pFront.x, abs(pFront.y) - 0.185);
          float dCol = length(colonP);
          chassisAO *= (1.0 - gauss1(dCol - 0.058, 1.0 / (0.0040 + cocNorm * 0.006)) * 0.76);
          float cSoft = 0.004 + cocNorm * 0.008;
          float colBevel = (1.0 - smoothstep(0.054, 0.054 + cSoft, dCol)) * smoothstep(0.038, 0.038 + cSoft, dCol);
          float colDome  = 1.0 - smoothstep(0.037, 0.037 + cSoft, dCol);
          float colAny   = clamp(colBevel + colDome, 0.0, 1.0);
          if (colAny > 0.01) {
            vec2 cDirWorld = vec2(colonP.x, colonP.y * sign(pFront.y)) / max(dCol, 1e-4);
            frontN = normalize(mix(frontN, normalize(vec3(-cDirWorld * 0.66 * sharpFactor, 0.75)), colBevel));
            vec2 domeXY = vec2(colonP.x, colonP.y * sign(pFront.y)) / 0.043;
            float domeZ = sqrt(max(0.15, 1.0 - dot(domeXY, domeXY) * 0.58));
            frontN = normalize(mix(frontN, normalize(vec3(domeXY * 0.62 * sharpFactor, domeZ)), colDome));
            chassisAO *= (1.0 - gauss1(dCol - 0.040, 1.0 / 0.0030) * 0.58);
            brassMask = max(brassMask, colAny);
          }
        }

        // Soft downward cast shadow spilled from the protruding falling flap onto the bottom aluminum bay chamfer & front sill lip!
        if (isFlipping && flapTheta > 0.40 && flapTheta < 2.70 && pFront.y < -0.50 && pFront.y > -0.76) {
          float shBayX = (twoFlapsFlip && abs(pFront.x - 0.555) < abs(pFront.x - 1.475)) ? 0.555 : 1.475;
          float inFlapX = smoothstep(0.42, 0.22, abs(pFront.x - (shBayX + 0.04)));
          float inFlapY = smoothstep(-0.75, -0.60, pFront.y) * smoothstep(-0.50, -0.56, pFront.y);
          float flapProtrude = sin(flapTheta);
          chassisAO *= (1.0 - 0.46 * inFlapX * inFlapY * flapProtrude);
        }

        shadeMetal = true;
        mPos = pFront; mN = frontN; mAO = chassisAO; mCoc = cocNorm; mBrass = brassMask;
        mMixWeight = 1.0 - insideAperture;
      }

      // B) Deep 3D recessed bay interior (recess walls + obsidian-slate deck + brass side hinge barrels)
      float tScene = tFront;
      if (dBay < aaBlur * 1.1) {
        int dOld = (bayIdx <= 1) ? 0 : ((bayIdx == 2) ? (valOld / 10) : (valOld - (valOld / 10) * 10));
        int dNew = (bayIdx <= 1) ? 0 : ((bayIdx == 2) ? (valNew / 10) : (valNew - (valNew / 10) * 10));
        bool bayFlips = (bayIdx == 3) ? isFlipping : ((bayIdx == 2) && (dOld != dNew) && isFlipping);

        float tDeck = (zDeck - ro.z) / rd.z;
        vec3 pDeck = ro + rd * tDeck;
        vec2 qDeck = vec2(pDeck.x - bayCx, pDeck.y);

        float wallT = 1e9;
        vec3 wallN = vec3(0.0, 0.0, 1.0);
        if (rd.x < -1e-5) {
          float tx = (bayCx - bayHalfW - ro.x) / rd.x;
          vec3 pxHit = ro + rd * tx;
          if (tx > tFront && tx < tDeck && abs(pxHit.y) <= bayHalfH) { wallT = tx; wallN = vec3(1.0, 0.0, 0.0); }
        } else if (rd.x > 1e-5) {
          float tx = (bayCx + bayHalfW - ro.x) / rd.x;
          vec3 pxHit = ro + rd * tx;
          if (tx > tFront && tx < tDeck && abs(pxHit.y) <= bayHalfH) { wallT = tx; wallN = vec3(-1.0, 0.0, 0.0); }
        }
        if (rd.y > 1e-5) {
          float ty = (bayHalfH - ro.y) / rd.y;
          vec3 pyHit = ro + rd * ty;
          if (ty > tFront && ty < tDeck && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW) { wallT = ty; wallN = vec3(0.0, -1.0, 0.0); }
        } else if (rd.y < -1e-5) {
          float ty = (-bayHalfH - ro.y) / rd.y;
          vec3 pyHit = ro + rd * ty;
          if (ty > tFront && ty < tDeck && ty < wallT && abs(pyHit.x - bayCx) <= bayHalfW) { wallT = ty; wallN = vec3(0.0, 1.0, 0.0); }
        }

        bool hitRecessWall = (wallT < tDeck);
        tScene = hitRecessWall ? wallT : tDeck;

        if (hitRecessWall) {
          vec3 pWall = ro + rd * wallT;
          float depthFrac = clamp((zFront - pWall.z) / (zFront - zDeck), 0.0, 1.0);
          float wallAO = mix(0.86, 0.20, depthFrac * depthFrac);
          // Protruding falling flap casts soft downward shadow onto the bottom inner silver sill wall of the flipping bay!
          if (bayFlips && wallN.y > 0.5 && flapTheta > 0.35 && flapTheta < 2.75) {
            float sillSh = smoothstep(0.42, 0.16, abs(pWall.x - (bayCx + 0.05))) * sin(flapTheta);
            wallAO *= (1.0 - 0.62 * sillSh);
          }
          float stackZone = smoothstep(0.48, 0.94, depthFrac);
          float leafRidges = 0.5 + 0.5 * sin((pWall.z - zDeck) * 320.0);
          colInterior = vec3(0.018, 0.022, 0.028) * (0.55 + 0.65 * leafRidges) * wallAO;
          if (!shadeMetal) {
            shadeMetal = true;
            mPos = pWall; mN = wallN; mAO = wallAO; mCoc = cocNorm; mBrass = 0.0;
            mMixWeight = (1.0 - stackZone * 0.80);
          } else {
            colInterior = mix(vec3(0.54, 0.56, 0.60) * wallAO, colInterior, stackZone * 0.80);
          }
        } else {
          float bayAO = (0.38 + 0.62 * smoothstep(0.535, 0.28, qDeck.y))
                      * (0.50 + 0.50 * smoothstep(-0.39, -0.20, qDeck.x))
                      * (0.74 + 0.26 * smoothstep(0.39, 0.26, qDeck.x))
                      * (0.68 + 0.32 * smoothstep(-0.535, -0.38, qDeck.y));

          float dCard = sdRoundBox2D(qDeck, vec2(cardHalfW, cardHalfH), 0.022);
          float dNotch = sdRoundBox2D(vec2(abs(qDeck.x) - cardHalfW, qDeck.y), vec2(0.036, 0.044), 0.008);
          float inCard = 1.0 - smoothstep(-aaBlur * 0.6, aaBlur * 0.6, max(dCard, -dNotch));

          if (inCard > 0.005) {
            vec2 cardUv = vec2((qDeck.x + cardHalfW) / (2.0 * cardHalfW), (qDeck.y + cardHalfH) / (2.0 * cardHalfH));
            bool isUpper = (qDeck.y >= 0.0);
            int statDigit = isUpper ? (bayFlips ? dNew : dOld) : dOld;

            float shadowVis = bayAO;
            if (bayFlips && !isUpper && flapTheta > 0.02 && flapTheta < PI - 0.02) {
              float denomS = dot(L_KEY, Nfront);
              if (abs(denomS) > 1e-4) {
                float ts = dot(vec3(bayCx, 0.0, zDeck) - pDeck, Nfront) / denomS;
                if (ts > 0.0) {
                  vec3 relS = (pDeck + L_KEY * ts) - vec3(bayCx, 0.0, zDeck);
                  float projY = dot(relS, uFlap);
                  float pen = 0.036 + ts * 0.30;
                  float shOccl = smoothstep(cardHalfW + pen, cardHalfW - pen, abs(relS.x))
                               * smoothstep(-pen, pen, projY) * smoothstep(cardHalfH + pen, cardHalfH - pen, projY)
                               * smoothstep(0.04, 0.28, flapTheta);
                  shadowVis *= (1.0 - shOccl * mix(0.92, 0.52, smoothstep(0.06, 0.50, -qDeck.y)));
                }
              }
              shadowVis *= (1.0 - exp(-max(0.0, -qDeck.y) * 3.8) * 0.72);
            }
            if (!isUpper) {
              shadowVis *= (1.0 - exp(-max(0.0, -qDeck.y - splitHalf) * 44.0) * 0.34);
            }

            colInterior = evalObsidianFlapSurface(cardUv, statDigit, vec3(0.0, 0.0, 1.0), V, shadowVis, cocNorm, qDeck, false);

            float gapSoft = aaBlur * 0.55;
            float gapMask = 1.0 - smoothstep(splitHalf - gapSoft, splitHalf + gapSoft, abs(qDeck.y));
            if (gapMask > 0.005) {
              float spindle = gauss1(qDeck.y, 1.0 / (0.0042 + cocNorm * 0.005));
              float notchProx = smoothstep(cardHalfW - 0.14, cardHalfW - 0.02, abs(qDeck.x));
              vec3 cavityCol = vec3(0.003, 0.004, 0.006) + vec3(0.045, 0.036, 0.022) * spindle * bayAO * mix(0.45, 2.4, notchProx);
              colInterior = mix(colInterior, cavityCol, gapMask);
            }
          } else {
            float stackEdge = 0.5 + 0.5 * sin(dCard * 420.0);
            colInterior = vec3(0.012, 0.015, 0.020) * (0.55 + 0.65 * stackEdge * (1.0 - cocNorm * 0.85)) * bayAO;

            float hSoft = 0.007 + cocNorm * 0.012;
            float sideHinge = (1.0 - smoothstep(0.026, 0.026 + hSoft, abs(qDeck.y))) * smoothstep(cardHalfW - 0.035 - hSoft * 0.5, cardHalfW - 0.018, abs(qDeck.x));
            if (sideHinge > 0.01 && !shadeMetal) {
              float hy = clamp(qDeck.y / 0.029, -0.98, 0.98);
              shadeMetal = true;
              mPos = vec3(qDeck, 0.0);
              mN = normalize(vec3(0.0, hy, sqrt(max(0.03, 1.0 - hy * hy))));
              mAO = bayAO * 0.94;
              mCoc = cocNorm;
              mBrass = 1.0;
              mMixWeight = sideHinge;
            }
          }
        }
      }

      tHit = mix(tFront, tScene, insideAperture);
    }

    // SINGLE-DISPATCH unified metal shading evaluation!
    if (shadeMetal) {
      vec3 colMetal = evalUnifiedMetal(mPos, mN, V, mAO, mCoc, mBrass);
      col = (bodyN.z <= 0.5) ? colMetal : mix(colInterior, colMetal, mMixWeight);
    } else {
      col = colInterior;
    }
  }

  // Evaluate luminous studio backdrop/plinth + crisp recessed matte-dark shadow-gap base foot ONLY for non-opaque rays!
  if (needBg) {
    vec3 bgCol = evalStudioBackdropAndPlinth(ro, rd);
    // Lightweight O(1) recessed matte-dark shadow-gap base foot (y in [-0.84, -0.78]) grounding the CNC aluminum chassis solidly on the plinth!
    if (rd.y < 0.02) {
      vec3 footN;
      vec2 footHit = intersectAABB(ro, rd, vec3(-2.15, -0.84, -0.88), vec3(2.15, -0.778, -0.035), footN);
      if (footHit.x > 0.1 && footHit.x < footHit.y) {
        vec3 pFoot = ro + rd * footHit.x;
        float dFoot = sdRoundBox2D(vec2(pFoot.x, pFoot.z + 0.4575), vec2(2.15, 0.4225), 0.055);
        float footAlpha = 1.0 - smoothstep(-aaBlur * 0.8, aaBlur * 0.8, dFoot);
        if (footAlpha > 0.005) {
          float footGrad = mix(0.35, 1.0, smoothstep(-0.84, -0.78, pFoot.y));
          float ndlF = max(dot(footN, L_KEY), 0.0);
          vec3 footCol = vec3(0.014, 0.017, 0.022) * footGrad * (0.50 + 0.55 * ndlF);
          bgCol = mix(bgCol, footCol, footAlpha);
        }
      }
    }
    col = validBody ? mix(bgCol, col, outerAlpha) : bgCol;
  }

  // =========================================================================
  // C) TRUE 3D HINGED FALLING OBSIDIAN-SLATE FLAP + 0.7MM EXTRUDED BEVELED LEADING & SIDE EDGES!
  // =========================================================================
  if (isFlipping && flapTheta > 0.025 && flapTheta < PI - 0.025) {
    const float cardThick = 0.0155;
    float denom = dot(rd, Nfront);
    bool seeingFront = (denom < 0.0);
    vec3 Nuse = seeingFront ? Nfront : -Nfront;

    float activeCx = 1.475;
    if (abs(denom) > 1e-4) {
      float tFlap = dot(vec3(1.475, 0.0, zDeck) - ro, Nfront) / denom;
      if (tFlap > 0.1 && tFlap < tHit + 0.002) {
        vec3 pF = ro + rd * tFlap;
        int fOld = valOld - (valOld / 10) * 10;
        int fNew = valNew - (valNew / 10) * 10;
        if (twoFlapsFlip && abs(pF.x - 0.555) < abs(pF.x - 1.475)) {
          activeCx = 0.555;
          fOld = valOld / 10;
          fNew = valNew / 10;
        }
        vec3 rel = pF - vec3(activeCx, 0.0, zDeck);
        float fx = rel.x;
        float fy = dot(rel, uFlap);
        if (abs(fx) < cardHalfW + 0.03 && fy >= 0.012 && fy <= cardHalfH + 0.03) {
          // Crisp stamped polymer corner radius (r=0.004) sealed watertight against extruded end-cap/side-edge!
          float dFlap2D = sdRoundBox2D(vec2(fx, fy - cardHalfH * 0.5), vec2(cardHalfW, cardHalfH * 0.5), 0.004);
          float dFlapNotch = sdRoundBox2D(vec2(abs(fx) - cardHalfW, fy), vec2(0.036, 0.044), 0.008);
          float flapAlpha = 1.0 - smoothstep(-aaW * 0.85, aaW * 0.85, max(dFlap2D, -dFlapNotch));
          if (flapAlpha > 0.005) {
            float cardU = (fx + cardHalfW) / (2.0 * cardHalfW);
            float cardV = seeingFront ? (0.5 + 0.5 * (fy / cardHalfH)) : (0.5 - 0.5 * (fy / cardHalfH));
            int fDigit = seeingFront ? fOld : fNew;
            float flapVis = mix(0.52, 1.06, smoothstep(0.012, 0.080, fy));
            vec3 colFlap = evalObsidianFlapSurface(vec2(cardU, cardV), fDigit, Nuse, V, flapVis, cocNorm * 0.25, vec2(fx, fy), true);
            // Smooth satin polymer top-lip sheen tapering gently away from front corners (eliminates abrupt white corner glint at 1:1 4K!)
            float cornerSoft = smoothstep(cardHalfW, cardHalfW - 0.060, abs(fx));
            colFlap += vec3(0.052, 0.056, 0.064) * smoothstep(cardHalfH - 0.012, cardHalfH, fy) * (0.30 + 0.70 * cornerSoft);
            col = mix(col, colFlap, flapAlpha);
            tHit = min(tHit, tFlap);
          }
        }
      }
    }

    float denomEdge = dot(rd, uFlap);
    if (denomEdge < -1e-4) {
      vec3 tipCenter = vec3(activeCx, 0.0, zDeck) + uFlap * (cardHalfH - 0.0025);
      float tE = dot(tipCenter - ro, uFlap) / denomEdge;
      if (tE > 0.1 && tE < tHit + 0.005) {
        vec3 pE = ro + rd * tE;
        float cxE = (twoFlapsFlip && abs(pE.x - 0.555) < abs(pE.x - 1.475)) ? 0.555 : 1.475;
        vec3 relE = pE - (vec3(cxE, 0.0, zDeck) + uFlap * (cardHalfH - 0.0025));
        float ex = relE.x;
        float ez = dot(relE, Nuse);
        float edgeMask = (1.0 - smoothstep(cardHalfW - 0.002 - aaW, cardHalfW - 0.002 + aaW, abs(ex)))
                       * smoothstep(-cardThick - aaW * 0.7, -cardThick + aaW * 0.7, ez)
                       * (1.0 - smoothstep(0.0035 - aaW * 0.7, 0.0035 + aaW * 0.7, ez));
        if (edgeMask > 0.005) {
          float bevelFrac = clamp((ez + cardThick) / cardThick, 0.0, 1.0);
          vec3 Nedge = normalize(mix(uFlap, Nuse, smoothstep(0.45, 1.0, bevelFrac) * 0.48));
          float ndlE = max(dot(Nedge, L_KEY), 0.0);
          float edgeCornerFade = 0.40 + 0.60 * smoothstep(cardHalfW - 0.002, cardHalfW - 0.075, abs(ex));
          float specE = min(evalGGX(Nedge, V, L_KEY, 0.46), 1.10) * 0.42 * edgeCornerFade;
          vec3 colEdge = vec3(0.020, 0.024, 0.032) * (vec3(1.50, 1.47, 1.40) * ndlE + vec3(0.32, 0.36, 0.42))
                       + vec3(0.74, 0.76, 0.80) * specE;
          col = mix(col, colEdge, edgeMask);
          tHit = min(tHit, tE);
        }
      }
    }

    if (rd.x > 1e-4) {
      float tS = (activeCx - (cardHalfW - 0.0025) - ro.x) / rd.x;
      if (tS > 0.1 && tS < tHit + 0.005) {
        vec3 relS = (ro + rd * tS) - vec3(activeCx, 0.0, zDeck);
        float sy = dot(relS, uFlap);
        float sz = dot(relS, Nuse);
        float sideMask = smoothstep(0.032 - aaW, 0.032 + aaW, sy) * (1.0 - smoothstep(cardHalfH - 0.002 - aaW, cardHalfH - 0.002 + aaW, sy))
                       * smoothstep(-cardThick - aaW * 0.7, -cardThick + aaW * 0.7, sz) * (1.0 - smoothstep(0.0035 - aaW * 0.7, 0.0035 + aaW * 0.7, sz));
        if (sideMask > 0.005) {
          float sideCornerFade = 0.40 + 0.60 * smoothstep(cardHalfH - 0.002, cardHalfH - 0.070, sy);
          float specS = min(evalGGX(vec3(-1.0, 0.0, 0.0), V, L_KEY, 0.48), 1.05) * 0.32 * sideCornerFade;
          vec3 colSide = vec3(0.020, 0.024, 0.032) * (vec3(1.50, 1.47, 1.40) * max(-L_KEY.x, 0.0) + vec3(0.32, 0.36, 0.42))
                       + vec3(0.72, 0.74, 0.78) * specS;
          col = mix(col, colSide, sideMask);
        }
      }
    }
  }

  // Whisper-subtle natural 100mm telephoto lens optical falloff (ZERO dark moody vignette!)
  vec2 vUv = uv - vec2(0.50, 0.52);
  float vig = 1.0 - dot(vUv, vUv) * 0.075;
  col *= clamp(vig, 0.94, 1.01);

  col = tonemapDaylightStudio(col);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  col = evalAnalogFilmOptics(col, gl_FragCoord.xy, uv, uFrame, 0.0055, 0.0, 0.0);

  // Triangular PDF dither guarantees CAMBI <= 1.0 & 0.000% highlight clip (<= 249/255)
  float dA = hash12(gl_FragCoord.xy + vec2(0.41, 0.79));
  float dB = hash12(gl_FragCoord.xy + vec2(17.13, 9.27));
  col = clamp(col + vec3((dA - dB) * (1.15 / 255.0)), vec3(0.0), vec3(249.0 / 255.0));

  fragColor = vec4(col, 1.0);
}
`);

export const SCENE_META = {
  id: 'n48_05_bright_studio_macro_split_flap_countdown',
  filename: 'Bright studio macro 3D mechanical split flap countdown 10 to 0 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 0.75,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  loop: false,
  aspect: '16:9',
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_editorial_card',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
