// Shared Optical, Biotech & Fintech WebGL2 GLSL 300 ES Primitives Library (Zero Runtime Overhead)
// Companion to pbr-kit.glsl.js: encodes NonAI_018..NonAI_019 Gold-96/97 optics without dual-pass or slow SDF raymarching.
import { GLSL_HEADER, GLSL_COMMON } from './pbr-kit.glsl.js';

export const GLSL_OPTICS_COMMON = `
// C-infinity isotropic 3D gyroid value (O(1) internal chromatin/mineral texture — NOT for full-frame raymarching!)
float gyroid3(vec3 p) {
  return dot(sin(p), cos(p.yzx));
}

// Analytical 3D gradient of gyroid3(p) for tangent-projected organic surface variation
vec3 gyroid3Grad(vec3 p) {
  vec3 sp = sin(p);
  vec3 cp = cos(p);
  return vec3(
    cp.x * cp.y - sp.z * sp.x,
    cp.y * cp.z - sp.x * sp.y,
    cp.z * cp.x - sp.y * sp.z
  );
}

// Curved Octane studio dome outer-meniscus grazing-arc reflection (clears center nucleus, zero Blinn-Phong dots)
float evalGrazingDomeArc(vec3 R, vec3 N, vec3 V, vec3 keyDir) {
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float rimBand = smoothstep(0.68, 0.94, 1.0 - ndv);
  float arcAlign = smoothstep(0.32, 0.92, dot(normalize(R), normalize(keyDir)));
  float crescent = exp(-pow((dot(N, normalize(keyDir)) - 0.36) * 4.2, 2.0));
  return rimBand * (0.45 * arcAlign + 0.55 * crescent);
}

// Beer-Lambert volumetric spectral absorption through optical crystal/fluid thickness
vec3 evalBeerLambert(float thickness, vec3 absorbCoeff) {
  return exp(-max(thickness, 0.0) * max(absorbCoeff, vec3(0.0)));
}

// O(1) sub-pixel AA analytical 2D segment SDF (neural axons, data connectors, glowing trajectories — zero dual-pass!)
float sdSegGlow2D(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

// Soft core + optical halo falloff from signed distance (single-pass glow without bloom FBO)
float evalFilamentGlow(float d, float coreW, float haloW) {
  float core = exp(-pow(max(d, 0.0) / max(coreW, 1e-5), 2.0));
  float halo = exp(-max(d, 0.0) / max(haloW, 1e-5));
  return core + 0.28 * halo;
}

// C1-continuous horizon vanishing blend (zero tonal step seam at rd.y == 0)
vec3 blendHorizonC1(vec3 deckCol, vec3 skyCol, float fogAmt) {
  return mix(deckCol, skyCol, clamp(fogAmt, 0.0, 1.0));
}
`;

export function composeOpticsFragmentShader(extraParts, body) {
  const list = Array.isArray(extraParts) ? extraParts : (extraParts ? [extraParts] : []);
  return [GLSL_HEADER, GLSL_COMMON, GLSL_OPTICS_COMMON, ...list, body].join('\n');
}
