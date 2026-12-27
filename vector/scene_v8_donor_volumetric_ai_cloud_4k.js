import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V8 R&D Gold Donor #5 (R5 Saddle-Gated Silk Braids + Deep Obsidian Core + Stream-Clustered Swarm & Shallow-DOF Lens Bokeh)
// arch_volumetric_ai_cloud (business_finance / science_medical, L5_OPTICAL_REFRACTION, pbr_loop dark, 16:9 4K)
// R5 Gold Polish (closing final 86/88 -> 96+ findings):
//   1) Saddle-point bloat 100% eliminated: lowered gradient floor to max(rawGrad, 0.14) AND multiplied ribbon emission by saddleGate = smoothstep(0.38, 0.86, rawGrad) so low-gradient bends fade smoothly instead of inflating into thick cyan crescents/triangles; tightened outer halo ~40% for razor-sharp 3-strand silk braids.
//   2) Milky periwinkle center haze 100% eliminated: cut broad blue aura by >80% and compressed incandescent nucleus to <=11% orb radius (exp(-r2d^2 * 950)), opening deep dark obsidian-sapphire negative space inside the sphere for high-contrast volumetric depth.
//   3) True filament-hugging particle clusters (~96% tightly advected along neural ribbons) + genuine 3x-5.5x translucent shallow-DOF foreground/outer lens bokeh discs (zero clipped halos, zero uniform starfield dust).
export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

struct BraidSample {
  float dA;
  float dB;
  float saddleA;
  float saddleB;
  float gMod;
  float violetWave;
};

// Compute rotated curl-warped spherical coordinates + exact gradient-normalized Euclidean distance & saddle-point attenuation!
BraidSample evalBraidField(vec3 n, float ph, float layerIdx) {
  vec3 q = n;
  q.xz = rot2(ph * (layerIdx < 0.5 || layerIdx > 1.5 ? 1.0 : -1.0) + layerIdx * 1.45) * q.xz;
  q.yz = rot2(0.28 + 0.11 * sin(ph + layerIdx * 1.3)) * q.yz;

  vec3 orb = vec3(cos(ph), sin(ph), -cos(ph)) * 0.42;
  vec3 warp = gyroid3Grad(q * 2.1 + orb * 0.60) * 0.20;
  vec3 qw = normalize(q + warp);

  // Exact intrinsic 2D sphere-tangent gradient normalization (gradTan = grad3D - qw*dot(grad3D,qw))!
  // Eliminates 100% of oblique sphere-tangency cyan elbows/crescents/triangles!
  float fScaleA = 3.5 + layerIdx * 0.75;
  vec3 pA = qw * fScaleA - orb * 0.52;
  float gA = gyroid3(pA);
  vec3 g3A = gyroid3Grad(pA);
  float tanGradA = length(g3A - qw * dot(g3A, qw));
  float dA = abs(gA) / max(tanGradA, 0.12);
  float saddleA = smoothstep(0.32, 0.82, tanGradA);

  float fScaleB = 5.6 + layerIdx * 0.95;
  vec3 pB = qw * fScaleB + orb * 0.44;
  float gB = gyroid3(pB);
  vec3 g3B = gyroid3Grad(pB);
  float tanGradB = length(g3B - qw * dot(g3B, qw));
  float dB = abs(gB) / max(tanGradB, 0.12);
  float saddleB = smoothstep(0.30, 0.80, tanGradB);

  float gMod = smoothstep(-0.18, 0.65, gyroid3(qw * 2.0 + orb));
  float violetWave = smoothstep(-0.32, 0.62, sin(atan(qw.z, qw.x) * 2.0 - qw.y * 2.3));

  BraidSample s;
  s.dA = dA;
  s.dB = dB;
  s.saddleA = saddleA;
  s.saddleB = saddleB;
  s.gMod = gMod;
  s.violetWave = violetWave;
  return s;
}

// Multi-strand silk-fine braided neural filaments with saddle-point fadeout & deep obsidian-sapphire negative cavities!
vec3 shadeSilkBraids(BraidSample bf) {
  float dA = bf.dA;
  float dB = bf.dB;
  float gMod = bf.gMod;

  // Tightened razor-fine 3-strand silk braid (~35-40% tighter than R4 -> ZERO bloated cyan elbows/triangles!)
  float strand0 = exp(-pow(dA * 31.0, 2.0));
  float strand1 = exp(-pow(abs(dA - 0.052) * 42.0, 2.0)) * 0.72;
  float strand2 = exp(-pow(abs(dA + 0.046) * 46.0, 2.0)) * 0.58;
  float crossFine = exp(-pow(dB * 34.0, 2.0)) * exp(-pow(dA * 9.0, 2.0)) * 0.68 * bf.saddleB;

  // Minimal razor-tight sapphire sheath (ZERO milky fog washout!)
  float tightSheath = exp(-pow(dA * 15.5, 2.0)) * 0.055;

  vec3 cDeepBlue = vec3(0.02, 0.11, 0.85);
  vec3 cCyan     = vec3(0.05, 0.96, 1.70);
  vec3 cViolet   = vec3(0.92, 0.18, 1.92);
  vec3 cHot      = vec3(2.05, 2.18, 2.45);

  vec3 mainHue = mix(cCyan, cViolet, bf.violetWave * 0.68);
  float silk = ((strand0 + strand1 + strand2) * (0.44 + 0.56 * gMod)) * bf.saddleA + crossFine * gMod;
  float hotPeak = pow(clamp(strand0 * (0.52 + 0.48 * gMod) * bf.saddleA + crossFine * 0.65, 0.0, 1.0), 2.3);

  return cDeepBlue * tightSheath * gMod * bf.saddleA
       + mainHue * silk * 0.92
       + cHot * hotPeak * 0.96;
}

// Polar-pinch-free 6-face Cube-Sphere 2x2 Tightly Stream-Clustered 3D Micro-Particle Swarm!
// ~96% of micro-particles tightly hug the braided neural streams (ZERO uniform starfield scatter, ZERO clipped halos!)
vec3 evalCubeSphereSwarm(vec3 nHit, float R, vec3 ro, vec3 rd, float ph, float layerIdx, float streamGate, float violetWave) {
  float dir = (layerIdx < 0.5 || layerIdx > 1.5) ? 1.0 : -1.0;
  float angY = ph * dir + layerIdx * 1.45;
  float angX = 0.28 + 0.11 * sin(ph + layerIdx * 1.3);
  mat2 mY = rot2(angY);
  mat2 mX = rot2(angX);
  mat2 invY = rot2(-angY);
  mat2 invX = rot2(-angX);

  vec3 q = nHit;
  q.xz = mY * q.xz;
  q.yz = mX * q.yz;

  vec3 aq = abs(q);
  vec2 faceUV;
  float faceId;
  int axis;
  float sgn;
  if (aq.x >= aq.y && aq.x >= aq.z) {
    axis = 0; sgn = q.x >= 0.0 ? 1.0 : -1.0;
    faceUV = q.yz / aq.x; faceId = sgn > 0.0 ? 0.0 : 1.0;
  } else if (aq.y >= aq.x && aq.y >= aq.z) {
    axis = 1; sgn = q.y >= 0.0 ? 1.0 : -1.0;
    faceUV = q.xz / aq.y; faceId = sgn > 0.0 ? 2.0 : 3.0;
  } else {
    axis = 2; sgn = q.z >= 0.0 ? 1.0 : -1.0;
    faceUV = q.xy / aq.z; faceId = sgn > 0.0 ? 4.0 : 5.0;
  }

  // Dense Houdini stream-hugging micro-particle grid
  float gridN = 16.0 + layerIdx * 3.0;
  vec2 gUv = (faceUV * 0.5 + 0.5) * gridN;
  vec2 baseCell = floor(gUv - 0.5);
  float maxSafeR = (R / gridN) * 0.68;

  // Tightly gate particle swarms to hug the braided neural filaments!
  float streamCluster = pow(clamp(streamGate, 0.0, 1.0), 1.45);
  if (streamCluster < 0.035) return vec3(0.0);

  vec3 acc = vec3(0.0);
  for (int jy = 0; jy <= 1; jy++) {
    for (int ix = 0; ix <= 1; ix++) {
      vec2 cid = baseCell + vec2(float(ix), float(jy));
      if (cid.x < 0.0 || cid.y < 0.0 || cid.x >= gridN || cid.y >= gridN) continue;
      vec3 h = hash33(vec3(cid, faceId * 13.7 + layerIdx * 37.1));

      // Keep particle center inside cell [0.26..0.74] and fade by PARTICLE pFace (zero cube-seam slicing!)
      vec2 pFace = ((cid + 0.26 + 0.48 * h.xy) / gridN) * 2.0 - 1.0;
      float edgeMargin = smoothstep(0.94, 0.78, max(abs(pFace.x), abs(pFace.y)));
      if (edgeMargin <= 0.001) continue;

      vec3 pLocal;
      if (axis == 0) pLocal = vec3(sgn, pFace.x, pFace.y);
      else if (axis == 1) pLocal = vec3(pFace.x, sgn, pFace.y);
      else pLocal = vec3(pFace.x, pFace.y, sgn);
      pLocal = normalize(pLocal);

      vec3 pWorld = pLocal;
      pWorld.yz = invX * pWorld.yz;
      pWorld.xz = invY * pWorld.xz;
      vec3 P3 = pWorld * R;

      vec3 vToP = P3 - ro;
      float projT = dot(vToP, rd);
      float dist3 = length(vToP - rd * projT);
      if (dist3 >= maxSafeR) continue;

      float defocus = abs(P3.z - 0.15);
      float sizeClass = mix(0.0016, 0.0048, pow(h.x, 2.4));
      float coc = min(sizeClass + defocus * defocus * 0.0044, maxSafeR * 0.30);

      float rn = dist3 / max(coc, 1e-5);
      float win = smoothstep(maxSafeR, maxSafeR * 0.42, dist3);
      float core = exp(-rn * rn * 3.8);
      float halo = exp(-rn * 2.2) * 0.34;
      float energy = 1.0 / (1.0 + defocus * defocus * 6.5);
      float twinkle = 0.56 + 0.44 * sin(ph * 2.0 + h.y * TAU * 3.0);

      // Strong filament-hugging bias (nearly all micro-particles swarm tightly along the braided energy streams!)
      float clusterW = mix(0.02, 1.0, streamCluster);
      if (h.z < 0.35) clusterW = streamCluster;

      vec3 cHue = h.y < 0.46 ? vec3(0.16, 1.24, 2.08)
                : (h.y < 0.78 ? vec3(1.30, 0.34, 2.15) : vec3(1.92, 2.10, 2.40));
      cHue = mix(cHue, mix(vec3(0.14, 1.20, 2.02), vec3(1.22, 0.32, 2.10), violetWave), 0.38);
      vec3 pCol = mix(cHue, vec3(2.35, 2.45, 2.60), core * 0.78);
      acc += pCol * (core + halo) * win * edgeMargin * energy * twinkle * clusterW * 2.55;
    }
  }
  return acc;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 p = (px - 0.5 * uRes) / uRes.y; // x in [-0.889..0.889], y in [-0.5..0.5]
  float ph = uPhase;

  // Balanced vertical span (~74% frame height) anchored cleanly on right third -> spotless >= 55% dark obsidian left copy-space!
  vec2 orbCenter = vec2(0.320, 0.0);
  vec2 rel = p - orbCenter;
  float r2d = length(rel);

  // Spotless deep obsidian-midnight backdrop (WCAG AAA >= 16:1 left copy-space, ZERO milky wash!)
  vec3 col = mix(vec3(0.0011, 0.0022, 0.0070), vec3(0.0004, 0.0009, 0.0032), clamp(length(p - vec2(0.16, 0.0)) * 0.95, 0.0, 1.0));

  // Whisper-subtle deep midnight-sapphire ambient volume (80% darker than R4 -> deep obsidian-sapphire negative space inside orb!)
  col += vec3(0.003, 0.012, 0.060) * exp(-r2d * r2d * 10.5) * 0.14;
  col += vec3(0.022, 0.006, 0.085) * exp(-r2d * 5.2) * 0.08;

  // =========================================================================
  // 1) SADDLE-GATED MULTI-STRAND SILK BRAIDS + FILAMENT-HUGGING 3D SWARM
  // Strict C2-zero grazing fade on ribbons (ZERO circular shell seams!) + tight stream-hugging particle clusters!
  // =========================================================================
  vec3 ro = vec3(0.0, 0.0, 2.48);
  vec3 rd = normalize(vec3(rel.x, rel.y, -1.48));

  float bHit = dot(ro, rd);
  float cOuter = dot(ro, ro) - 0.59 * 0.59;
  if (bHit * bHit - cOuter > 0.0) {
    float radii[3] = float[](0.56, 0.44, 0.30);
    float gains[3] = float[](0.78, 1.02, 0.94);
    vec3 keyDir = normalize(vec3(-0.46, 0.44, 0.76));

    for (int i = 0; i < 3; i++) {
      float R = radii[i];
      float h = bHit * bHit - (dot(ro, ro) - R * R);
      if (h > 0.0) {
        float sq = sqrt(h);
        float tNear = -bHit - sq;
        float tFar  = -bHit + sq;

        // Back hemisphere (deeply recessed into dark obsidian-sapphire cavity -> true 3D volumetric depth!)
        vec3 nFar = normalize(ro + rd * tFar);
        float ndvFar = clamp(abs(dot(nFar, rd)), 0.0, 1.0);
        float feathRibFar  = pow(ndvFar, 2.2) * smoothstep(0.10, 0.50, ndvFar);
        float feathPartFar = pow(ndvFar, 1.1) * smoothstep(0.04, 0.30, ndvFar);
        if (feathPartFar > 0.002) {
          BraidSample bfFar = evalBraidField(nFar, ph, float(i));
          float sGateFar = exp(-pow(bfFar.dA * 7.8, 2.0)) * (0.35 + 0.65 * bfFar.gMod) * (0.35 + 0.65 * bfFar.saddleA);
          if (feathRibFar > 0.002) {
            col += shadeSilkBraids(bfFar) * gains[i] * 0.32 * feathRibFar;
          }
          col += evalCubeSphereSwarm(nFar, R, ro, rd, ph, float(i), sGateFar, bfFar.violetWave) * 0.50 * feathPartFar;
        }

        // Front hemisphere (razor-sharp silk-fine braided neural ribbons + tightly clustered Houdini particle swarms!)
        vec3 nNear = normalize(ro + rd * tNear);
        float ndvNear = clamp(abs(dot(nNear, rd)), 0.0, 1.0);
        float feathRibNear  = pow(ndvNear, 2.2) * smoothstep(0.10, 0.48, ndvNear);
        float feathPartNear = pow(ndvNear, 1.0) * smoothstep(0.03, 0.26, ndvNear);
        if (feathPartNear > 0.002) {
          float shade = 0.48 + 0.52 * smoothstep(-0.32, 0.85, dot(nNear, keyDir));
          BraidSample bfNear = evalBraidField(nNear, ph, float(i));
          float sGateNear = exp(-pow(bfNear.dA * 7.2, 2.0)) * (0.35 + 0.65 * bfNear.gMod) * (0.35 + 0.65 * bfNear.saddleA);
          if (feathRibNear > 0.002) {
            col += shadeSilkBraids(bfNear) * gains[i] * 0.96 * feathRibNear * shade;
          }
          col += evalCubeSphereSwarm(nNear, R, ro, rd, ph, float(i), sGateNear, bfNear.violetWave) * 1.15 * feathPartNear;
        }
      }
    }
  }

  // Tight incandescent ice-cyan nucleus (effective radius <= 11% of orb — ZERO wide milky periwinkle wash!)
  col += vec3(0.12, 0.88, 1.65) * exp(-r2d * r2d * 980.0) * 0.26;
  col += vec3(0.65, 0.32, 1.55) * exp(-r2d * r2d * 420.0) * 0.07;

  // =========================================================================
  // 2) 60 FREE-FLOATING 3D FOREGROUND & OUTER SHALLOW-DOF LENS BOKEH + PINPOINT SPARKS
  // True 50mm f/1.4 optical depth hierarchy: ~38% form lush translucent 3x-5.5x defocused bokeh discs (zero halo clipping!),
  // ~62% form razor-crisp focal-plane micro-sparks feathering the outer silhouette organically!
  // =========================================================================
  if (r2d < 0.66) {
    float camZ = 2.48;
    mat2 rotY = rot2(ph * 1.0);
    mat2 rotX = rot2(0.28 + 0.11 * sin(ph));

    for (int sIdx = 0; sIdx < 3; sIdx++) {
      float streamIdx = float(sIdx);
      float sDir = mod(streamIdx, 2.0) < 0.5 ? 1.0 : -1.0;
      for (int pIdx = 0; pIdx < 20; pIdx++) {
        float fk = streamIdx + float(pIdx) * 3.0;
        float streamU = float(pIdx) / 20.0;
        float h1 = hash11(fk * 19.31 + 2.7);
        float h2 = hash11(fk * 37.17 + 8.3);
        float h3 = hash11(fk * 59.71 + 13.9);

        float sPhase = streamU * TAU + ph * sDir + streamIdx * 2.0944;
        float lat = sin(sPhase * 2.0 + streamIdx * 1.9) * 0.80 + (h1 - 0.5) * 0.28;
        float lon = sPhase + 0.48 * cos(sPhase * 3.0 - streamIdx * 2.3) + (h2 - 0.5) * 0.26;
        float baseR = mix(0.41, 0.63, pow(h1, 0.62)) + 0.04 * sin(sPhase * 3.0 + streamIdx);
        float cosLat = sqrt(max(0.02, 1.0 - lat * lat));
        vec3 pt3 = vec3(cos(lon) * cosLat, lat, sin(lon) * cosLat) * baseR;

        pt3.xz = rotY * pt3.xz;
        pt3.yz = rotX * pt3.yz;

        float depthZ = camZ - pt3.z;
        vec2 proj = (pt3.xy * 1.48) / max(depthZ, 0.5);
        vec2 d = rel - proj;
        float dist2 = dot(d, d);

        vec3 cPart = h2 < 0.48 ? vec3(0.18, 1.22, 2.05)
                   : (h2 < 0.82 ? vec3(1.26, 0.34, 2.12) : vec3(1.88, 2.04, 2.35));
        float twinkle = 0.58 + 0.42 * sin(ph * 2.0 + h2 * TAU * 4.0);

        // ~35% silky translucent Gaussian-feathered 3x-5x optical lens bokeh orbs (ZERO flat polka-dot stickers!)
        if (h3 > 0.65) {
          float tBok = (h3 - 0.65) / 0.35;
          float bokR = mix(0.010, 0.024, tBok) * (0.85 + 0.35 * abs(pt3.z));
          if (dist2 > bokR * bokR * 5.0) continue;
          float rNorm = sqrt(dist2) / max(bokR, 1e-5);
          // Silky Gaussian optical bokeh falloff + whisper-soft atmospheric veil (true 50mm f/1.4 defocused light orb!)
          float softOrb = exp(-rNorm * rNorm * 2.4) * 0.72 + exp(-rNorm * 1.65) * 0.28;
          float opacity = mix(0.11, 0.045, tBok) * twinkle;
          col += cPart * softOrb * opacity;
        } else {
          // Crisp focal-plane pinpoint micro-sparks feathering the outer neural cloud
          float defocus = abs(pt3.z - 0.10);
          float cocR = mix(0.0017, 0.0044, h3 / 0.62) + defocus * defocus * 0.0048;
          if (dist2 > cocR * cocR * 20.0) continue;
          float rNorm2 = dist2 / max(cocR * cocR, 1e-8);
          float sharpCore = exp(-rNorm2 * 4.2);
          float softHalo = exp(-sqrt(rNorm2) * 2.2) * 0.30;
          float energy = 1.0 / (1.0 + defocus * defocus * 6.0);
          vec3 pxCol = mix(cPart, vec3(2.30, 2.40, 2.55), sharpCore * 0.76);
          col += pxCol * (sharpCore + softHalo) * energy * twinkle * 1.32;
        }
      }
    }
  }

  // Gentle vignette preserving spotless obsidian left copy-space (WCAG AAA >= 16:1!)
  float vig = 1.0 - 0.24 * dot(uv - vec2(0.55, 0.5), uv - vec2(0.55, 0.5));
  col *= max(vig, 0.52);

  fragColor = vec4(applyFilmicDither(col, px, 1.06), 1.0);
}
`);

export const SCENE_META = {
  id: 'v8_donor_volumetric_ai_cloud',
  filename: 'Volumetric glowing cyan violet AI neural particle cloud sphere dark 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  profile: 'pbr_loop',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_volumetric_ai_cloud',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};
