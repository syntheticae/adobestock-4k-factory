// Scene n45_05 (NonAI_045 — Concept c45_05, NEW V11 Seed: arch_isometric_network_map_3d, R2 Polish):
// Bright Studio 3D Isometric Dot World Map Data Network Arcs 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_isometric_network_map_3d (NEW_V11_SEED) | Genre: cyber_ai_infra
// Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC (overhead studio softbox + directional cast shadows + 3D optical glass)
// R2 Craft & Motion Upgrades:
//   1) Tangible 1x unidirectional West-to-East 3D peg-height telemetry wave (+64% height lift, dynamic shadow stretch,
//      anodized sapphire/cyan metallic sheen crest) with mathematically split-free 2-probe sampling (max chord < pitch).
//   2) True 3D cylindrical light-guide glass tubes (asymmetric directional studio specular ridge, Beer-Lambert core,
//      shaded underside negative-fill rolloff — zero flat 2D dark outline!) carrying 2 staggered high-contrast glossy
//      comet capsules (asymmetric +0.39 spacing, long luminous trail) + bold elevation-attenuated studio cast shadows
//      and gliding colored cobalt/emerald caustic pools grounded onto tabletop & pegs.
//   3) 1:1 4K geometry hygiene: circular peg-exclusion sockets (r=0.142 > 1.5x hub radius) so all 8 brushed-titanium
//      hub collars seat 100% flush on recessed ceramic pads, zero northern clipping boundary shearing Greenland/Siberia
//      into half-pegs, wider multi-ring concentric hub radar pings, and ~12% larger hero presence with clean copy-space.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n45_05',
  conceptId: 'c45_05',
  title: 'Bright studio 3D isometric dot world map data network arcs 4K',
  filename: 'Bright studio 3D isometric dot world map data network arcs 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_isometric_network_map_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL       = 2.68;
const float HEX_PITCH   = 0.094;
const float PEG_RAD     = 0.0325;
const float PEG_H_REST  = 0.044;
const float PEG_H_LIFT  = 0.028; // +64% physical 3D height lift at telemetry wave crest (max 0.072 -> split-free!)
const float SLAB_H      = 0.155;
const float HUB_R       = 0.092;
const float HUB_EXCL_R2 = 0.142 * 0.142; // Circular peg-exclusion clearance (1.54x hub radius -> 100% flush sockets!)
const vec2  PLINTH_C    = vec2(0.0, -0.02);
const vec2  PLINTH_HS   = vec2(3.78, 1.62);

// Studio overhead softbox key from upper-left-northwest -> casts crisp directional shadows southeast (+x, +z)
const vec3  L_KEY     = normalize(vec3(-0.56, 0.74, -0.37));
const vec3  L_RIM     = normalize(vec3(0.64, 0.34, 0.69));
const vec2  SH_SLOPE  = vec2(0.75676, 0.50000); // -(L_KEY.xz / L_KEY.y)

// Precomputed exact Robinson-projected tabletop coordinates for 8 global cloud/AI hubs (zero runtime cos()!)
const vec2  HUB_XZ[8] = vec2[8](
  vec2(-2.1182, -0.5699), // 0: US West (-119.0, 37.5)
  vec2(-1.3502, -0.6129), // 1: US East (-76.5, 39.5)
  vec2(-0.8812,  0.6989), // 2: Sao Paulo (-47.0, -21.5)
  vec2( 0.1260, -0.8280), // 3: Europe Core (7.5, 49.5)
  vec2( 0.4540,  0.7957), // 4: Johannesburg (24.5, -26.0)
  vec2( 1.4000, -0.2043), // 5: Mumbai (74.5, 20.5)
  vec2( 2.1465, -0.4731), // 6: East Asia (118.5, 33.0)
  vec2( 2.6816,  0.9032)  // 7: Sydney (147.0, -31.0)
);
const float HUB_SPD[8] = float[8](3.0, 1.0, 3.0, 1.0, 3.0, 1.0, 3.0, 1.0);
const float HUB_OFF[8] = float[8](0.08, 0.05, 0.37, 0.56, 0.72, 0.21, 0.44, 0.31);
const float HUB_EM[8]  = float[8](1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 1.0, 0.0);

// Precomputed 7 elevated 3D parabolic glass-fiber routing arcs (exact spanning network, 1x/2x/3x integer speeds!)
const int   ARC_IA[7]  = int[7](0, 1, 1, 3, 3, 5, 6);
const int   ARC_IB[7]  = int[7](1, 3, 2, 4, 5, 6, 7);
const float ARC_H[7]   = float[7](0.56, 1.12, 0.88, 1.02, 0.92, 0.76, 0.96);
const float ARC_SPD[7] = float[7](3.0,  1.0,  3.0,  1.0,  3.0,  2.0,  1.0);
const float ARC_OFF[7] = float[7](0.08, 0.05, 0.37, 0.56, 0.72, 0.21, 0.31);
const float ARC_EM[7]  = float[7](1.0,  0.0,  0.0,  1.0,  0.0,  1.0,  0.0);

// Color-preserving luminous studio daylight shoulder (clip252Pct == 0.000%, p98Luma >= 242, CAMBI <= 0.1)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.946) {
    float compressed = 0.946 + 0.031 * tanh((peak - 0.946) / 0.09);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 59.1));
  float n2 = hash12(px + vec2(79.7, 31.4));
  float dither = (n1 - n2) * (1.20 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float smax(float a, float b, float k) {
  return -smin(-a, -b, k);
}

float sdRoundBox2D(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

// Tangible unidirectional 1x West-to-East 3D peg-height & metallic-sheen telemetry wave (SSIM == 1.0!)
// Calibrated across continental span [-2.95..+3.15] so ALL 4 strip frames (f0/f60/f120/f180) hold a bold lifted continent crest!
float evalTelemetryWave(vec2 cXZ, float tLoop) {
  float uWave = (cXZ.x + 2.95) / 6.10 - cXZ.y * 0.036;
  float dw = fract(uWave - (tLoop + 0.12) + 0.5) - 0.5;
  // Crisp leading rise (dw > 0) + lush glowing trailing falloff (dw < 0)
  return (dw > 0.0) ? exp(-pow(dw / 0.072, 2.0)) : exp(-pow(dw / 0.155, 2.0));
}

// Fast tapered 2D capsule SDF using precomputed per-call cLat (zero per-capsule cos()!)
float sdGeoCapFast(vec2 p, vec2 a, vec2 b, float ra, float rb, float cLat) {
  vec2 pa = vec2((p.x - a.x) * cLat, p.y - a.y);
  vec2 ba = vec2((b.x - a.x) * cLat, b.y - a.y);
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h) - mix(ra, rb, h);
}

float sdGeoDisc(vec2 p, vec2 c, float rx, float ry) {
  vec2 q = (p - c) / vec2(rx, ry);
  return (length(q) - 1.0) * min(rx, ry);
}

// Robinson-inspired map projection: tabletop (mx, mz) -> geographic (lonDeg, latDeg)
vec2 mapToLonLat(vec2 mzPos) {
  float lat = 11.0 - mzPos.y * 46.5;
  float latScale = 0.64 + 0.36 * cos(clamp(lat, -70.0, 78.0) * (PI / 180.0));
  float lon = (mzPos.x * 52.0) / latScale;
  return vec2(lon, lat);
}

// Geographically recognizable world-map continental signed distance (in degrees; < 0 = land)
// Sculpted cleanly inside safe board inset (lat <= 74.5 deg) so ZERO northern Greenland/Siberia pegs ever get clipped!
float worldLandSdf(vec2 ll) {
  float d = 40.0;
  float lon = ll.x;
  float lat = ll.y;
  if (abs(lon) > 176.0 || lat < -55.0 || lat > 75.5) return d;

  float cLat = max(cos(clamp(lat, -60.0, 72.0) * (PI / 180.0)), 0.35);

  // 1) NORTH AMERICA + CENTRAL AMERICA + CARIBBEAN
  if (lon > -168.0 && lon < -50.0 && lat > 4.0 && lat < 72.0) {
    float dna = sdGeoCapFast(ll, vec2(-158.0, 62.0), vec2(-139.0, 64.0), 4.6, 5.8, cLat);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-134.0, 61.5), vec2(-115.0, 49.0), 7.0, 8.6, cLat), 3.0);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-116.0, 62.0), vec2(-95.0, 56.0), 7.6, 7.8, cLat), 3.0);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-80.0, 55.0), vec2(-62.0, 51.5), 6.6, 5.2, cLat), 2.8);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-84.0, 67.5), vec2(-69.0, 63.5), 3.6, 3.2, cLat), 2.0);
    dna = smax(dna, -sdGeoDisc(ll, vec2(-85.0, 59.0), 8.6, 6.6), 2.0); // Hudson Bay
    dna = smin(dna, sdGeoCapFast(ll, vec2(-123.0, 47.0), vec2(-116.5, 33.0), 4.6, 4.3, cLat), 2.6);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-112.0, 43.0), vec2(-84.0, 39.0), 8.2, 7.6, cLat), 3.2);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-83.0, 34.5), vec2(-69.5, 44.5), 5.6, 4.2, cLat), 2.4);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-82.0, 30.5), vec2(-80.3, 25.2), 2.3, 1.5, cLat), 1.2); // Florida
    dna = smin(dna, sdGeoCapFast(ll, vec2(-111.0, 29.5), vec2(-98.5, 19.5), 4.8, 4.0, cLat), 2.4);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-114.0, 31.0), vec2(-110.0, 23.5), 1.5, 1.2, cLat), 1.0);
    dna = smin(dna, sdGeoDisc(ll, vec2(-89.0, 20.3), 3.0, 2.5), 1.4);
    dna = smin(dna, sdGeoCapFast(ll, vec2(-92.0, 15.5), vec2(-78.5, 8.5), 2.6, 1.7, cLat), 1.5);
    dna = smax(dna, -sdGeoDisc(ll, vec2(-90.0, 25.2), 7.8, 4.8), 1.8); // Gulf of Mexico
    dna = min(dna, sdGeoCapFast(ll, vec2(-83.5, 22.4), vec2(-74.0, 19.8), 1.5, 1.4, cLat));
    d = min(d, dna);
  }

  // 2) GREENLAND & ICELAND (gracefully rounded crown below 74 deg -> ZERO clipped northern pegs!)
  if (lon > -56.0 && lon < -10.0 && lat > 56.0 && lat < 75.5) {
    float dgr = sdGeoCapFast(ll, vec2(-41.0, 61.2), vec2(-35.5, 70.8), 3.8, 5.4, cLat);
    dgr = smin(dgr, sdGeoCapFast(ll, vec2(-31.0, 70.2), vec2(-23.0, 71.8), 4.2, 3.0, cLat), 2.0);
    d = min(d, dgr);
    d = min(d, sdGeoDisc(ll, vec2(-18.5, 64.5), 3.4, 2.0));
  }

  // 3) SOUTH AMERICA
  if (lon > -86.0 && lon < -30.0 && lat > -55.0 && lat < 15.0) {
    float dsa = sdGeoCapFast(ll, vec2(-76.5, 7.5), vec2(-61.0, 7.0), 4.6, 5.2, cLat);
    dsa = smin(dsa, sdGeoCapFast(ll, vec2(-76.0, -5.5), vec2(-51.0, -4.5), 7.6, 9.2, cLat), 3.0);
    dsa = smin(dsa, sdGeoCapFast(ll, vec2(-50.0, -7.0), vec2(-36.5, -8.0), 8.2, 4.8, cLat), 2.6);
    dsa = smin(dsa, sdGeoCapFast(ll, vec2(-58.0, -15.5), vec2(-46.0, -21.5), 8.2, 5.8, cLat), 2.8);
    dsa = smin(dsa, sdGeoCapFast(ll, vec2(-67.5, -21.0), vec2(-68.5, -44.5), 6.2, 3.4, cLat), 2.6);
    dsa = smin(dsa, sdGeoCapFast(ll, vec2(-69.5, -45.5), vec2(-67.5, -51.5), 2.8, 2.0, cLat), 1.6);
    d = min(d, dsa);
  }

  // 4) EUROPE
  if (lon > -14.0 && lon < 56.0 && lat > 35.5 && lat < 72.0) {
    float deu = sdGeoCapFast(ll, vec2(-8.2, 40.0), vec2(-1.0, 41.8), 3.4, 3.2, cLat);
    deu = smin(deu, sdGeoCapFast(ll, vec2(-0.5, 46.8), vec2(18.0, 50.8), 4.8, 5.4, cLat), 2.2);
    deu = smin(deu, sdGeoCapFast(ll, vec2(10.0, 45.2), vec2(16.2, 39.2), 1.9, 1.4, cLat), 1.1);
    deu = smin(deu, sdGeoCapFast(ll, vec2(18.0, 45.0), vec2(23.8, 39.0), 3.5, 2.4, cLat), 1.6);
    deu = smin(deu, sdGeoCapFast(ll, vec2(21.0, 52.5), vec2(48.0, 58.0), 7.5, 9.2, cLat), 3.0);
    float dsc = sdGeoCapFast(ll, vec2(7.0, 60.2), vec2(21.0, 67.8), 3.2, 3.8, cLat);
    dsc = smin(dsc, sdGeoCapFast(ll, vec2(16.0, 58.5), vec2(26.5, 63.5), 3.2, 3.6, cLat), 1.8);
    deu = min(deu, dsc);
    deu = min(deu, sdGeoCapFast(ll, vec2(-3.0, 51.5), vec2(-4.2, 57.5), 2.4, 2.1, cLat));
    deu = min(deu, sdGeoDisc(ll, vec2(-8.2, 53.2), 2.1, 1.6));
    d = min(d, deu);
  }

  // 5) AFRICA + MADAGASCAR
  if (lon > -22.0 && lon < 56.0 && lat > -38.0 && lat < 36.5) {
    float daf = sdGeoCapFast(ll, vec2(-15.5, 14.5), vec2(8.0, 31.2), 6.5, 5.2, cLat);
    daf = smin(daf, sdGeoCapFast(ll, vec2(-13.5, 11.5), vec2(6.5, 9.0), 5.2, 6.0, cLat), 2.4);
    daf = smin(daf, sdGeoCapFast(ll, vec2(-7.0, 22.8), vec2(28.5, 25.0), 8.6, 8.0, cLat), 3.2);
    daf = smin(daf, sdGeoCapFast(ll, vec2(13.5, 5.0), vec2(32.0, -1.5), 7.6, 7.6, cLat), 3.0);
    daf = smin(daf, sdGeoCapFast(ll, vec2(35.0, 10.5), vec2(49.5, 10.2), 6.4, 3.0, cLat), 2.2);
    daf = smin(daf, sdGeoCapFast(ll, vec2(23.0, -11.5), vec2(24.0, -30.5), 8.2, 5.2, cLat), 3.0);
    daf = smax(daf, -sdGeoDisc(ll, vec2(1.0, 0.5), 7.2, 5.8), 1.8);
    daf = smax(daf, -sdGeoCapFast(ll, vec2(-4.0, 36.5), vec2(31.0, 34.2), 3.4, 3.5, cLat), 1.2);
    daf = smax(daf, -sdGeoCapFast(ll, vec2(34.0, 27.5), vec2(42.5, 13.0), 2.3, 2.1, cLat), 1.0);
    daf = min(daf, sdGeoCapFast(ll, vec2(45.5, -24.5), vec2(49.2, -14.5), 2.1, 1.9, cLat));
    d = min(d, daf);
  }

  // 6) MIDDLE EAST, ASIA, INDIA, JAPAN, SE ASIA & INDONESIA (Siberia gracefully contoured below 72 deg!)
  if (lon > 26.0 && lon < 175.0 && lat > -12.0 && lat < 73.5) {
    float das = sdGeoCapFast(ll, vec2(28.0, 39.2), vec2(42.5, 39.0), 3.1, 3.3, cLat);
    float dArab = sdGeoCapFast(ll, vec2(40.0, 28.8), vec2(55.0, 19.5), 5.2, 5.0, cLat);
    dArab = smin(dArab, sdGeoDisc(ll, vec2(45.5, 15.2), 3.3, 2.7), 1.8);
    dArab = smax(dArab, -sdGeoCapFast(ll, vec2(34.0, 27.5), vec2(42.5, 13.0), 2.5, 2.2, cLat), 1.0);
    das = smin(das, dArab, 2.0);
    das = smin(das, sdGeoCapFast(ll, vec2(48.0, 34.5), vec2(78.0, 46.0), 7.5, 10.2, cLat), 3.2);
    das = smin(das, sdGeoCapFast(ll, vec2(49.0, 58.5), vec2(106.0, 62.5), 9.6, 8.8, cLat), 3.5);
    das = smin(das, sdGeoCapFast(ll, vec2(108.0, 61.0), vec2(161.0, 64.0), 8.2, 5.2, cLat), 3.2);
    das = smin(das, sdGeoCapFast(ll, vec2(158.0, 57.5), vec2(156.0, 51.5), 2.4, 1.7, cLat), 1.2);
    float dInd = sdGeoCapFast(ll, vec2(69.5, 26.5), vec2(86.0, 25.0), 6.2, 5.6, cLat);
    dInd = smin(dInd, sdGeoCapFast(ll, vec2(76.5, 22.5), vec2(77.5, 9.2), 6.2, 2.3, cLat), 2.0);
    das = smin(das, dInd, 2.4);
    das = smin(das, sdGeoCapFast(ll, vec2(84.0, 41.0), vec2(117.5, 35.5), 11.2, 10.0, cLat), 3.5);
    das = smin(das, sdGeoCapFast(ll, vec2(117.0, 30.5), vec2(113.0, 23.5), 6.8, 5.0, cLat), 2.4);
    das = smin(das, sdGeoCapFast(ll, vec2(121.0, 45.0), vec2(131.0, 46.5), 5.6, 4.4, cLat), 2.2);
    das = smin(das, sdGeoCapFast(ll, vec2(127.0, 39.5), vec2(128.0, 35.2), 2.2, 1.8, cLat), 1.0);
    das = smin(das, sdGeoCapFast(ll, vec2(98.0, 20.5), vec2(105.5, 11.5), 4.6, 3.6, cLat), 2.0);
    das = smin(das, sdGeoCapFast(ll, vec2(99.8, 12.0), vec2(103.5, 2.0), 2.0, 1.6, cLat), 1.2);
    das = smax(das, -sdGeoDisc(ll, vec2(88.5, 15.0), 6.0, 6.2), 1.8);
    das = min(das, sdGeoCapFast(ll, vec2(131.0, 33.2), vec2(140.5, 39.5), 2.1, 2.1, cLat));
    das = min(das, sdGeoDisc(ll, vec2(143.5, 43.4), 2.4, 1.9));
    das = min(das, sdGeoCapFast(ll, vec2(121.0, 16.5), vec2(125.0, 7.8), 2.1, 2.0, cLat));
    das = min(das, sdGeoCapFast(ll, vec2(96.5, 3.5), vec2(105.0, -5.5), 2.1, 2.0, cLat));
    das = min(das, sdGeoCapFast(ll, vec2(106.8, -7.2), vec2(115.2, -8.2), 1.7, 1.6, cLat));
    das = min(das, sdGeoDisc(ll, vec2(114.5, 0.2), 3.6, 3.4));
    das = min(das, sdGeoCapFast(ll, vec2(134.5, -2.8), vec2(148.5, -8.5), 2.7, 2.3, cLat));
    d = min(d, das);
  }

  // 7) AUSTRALIA & NEW ZEALAND
  if (lon > 110.0 && lon < 178.0 && lat > -50.0 && lat < -9.0) {
    float dau = sdGeoCapFast(ll, vec2(118.0, -24.0), vec2(138.0, -25.0), 7.2, 7.8, cLat);
    dau = smin(dau, sdGeoCapFast(ll, vec2(142.5, -16.5), vec2(148.5, -34.0), 5.2, 5.5, cLat), 2.6);
    dau = smin(dau, sdGeoDisc(ll, vec2(131.5, -14.5), 3.8, 2.8), 1.8);
    dau = smax(dau, -sdGeoDisc(ll, vec2(130.5, -34.5), 6.2, 3.6), 1.6);
    dau = smax(dau, -sdGeoDisc(ll, vec2(139.0, -14.0), 3.2, 3.0), 1.2);
    dau = min(dau, sdGeoDisc(ll, vec2(146.5, -42.2), 2.0, 1.8));
    dau = min(dau, sdGeoCapFast(ll, vec2(168.0, -45.2), vec2(175.5, -36.5), 1.9, 1.8, cLat));
    d = min(d, dau);
  }

  return d;
}

// Evaluate discrete hex peg membership with circular exclusion clearance around ALL 8 hub pedestals!
float evalDiscretePegSdf(vec2 cXZ) {
  // Enforce generous safe plinth inset so ZERO peg centers sit near the slab bevel border
  if (abs(cXZ.x) > 3.52 || cXZ.y < -1.42 || cXZ.y > 1.40) return 40.0;
  // Circular peg-exclusion clearance around all 8 hub sockets -> 100% flush machined titanium pedestals!
  for (int h = 0; h < 8; h++) {
    vec2 dh = cXZ - HUB_XZ[h];
    if (dot(dh, dh) < HUB_EXCL_R2) return 40.0;
  }
  return worldLandSdf(mapToLonLat(cXZ));
}

// Exact O(1) hexagonal grid cell snapping on tabletop plane (x, z)
vec2 nearestHexCenter(vec2 p, float pitch) {
  vec2 s = vec2(pitch, pitch * 1.7320508);
  vec2 h = s * 0.5;
  vec2 a = mod(p, s) - h;
  vec2 b = mod(p - h, s) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  return p - gv;
}

// Exact analytic ray intersection against ONE vertical capped 3D chamfered cylindrical peg
float intersectPegCylinder(
  vec3 ro, vec3 rd, vec2 cXZ, float rad, float hPeg, float aaWorld,
  out vec3 Npeg, out float isTop, out float bevelMix, out float alphaCov
) {
  Npeg = vec3(0.0, 1.0, 0.0);
  isTop = 0.0;
  bevelMix = 0.0;
  alphaCov = 0.0;

  float tTop = (hPeg - ro.y) / rd.y;
  vec2 dTopV = (ro.xz + rd.xz * tTop) - cXZ;
  float rTop = length(dTopV);

  vec2 oc = ro.xz - cXZ;
  float A = dot(rd.xz, rd.xz);
  float B = dot(oc, rd.xz);
  float C = dot(oc, oc) - rad * rad;
  float disc = B * B - A * C;

  float covTop = 1.0 - smoothstep(rad - aaWorld * 0.65, rad + aaWorld * 0.85, rTop);
  if (covTop > 0.002 && tTop > 0.0) {
    float uR = clamp(rTop / max(rad, 1e-4), 0.0, 1.0);
    float bev = smoothstep(0.64, 0.98, uR);
    vec2 dirXZ = (rTop > 1e-5) ? (dTopV / rTop) : vec2(0.0);
    Npeg = normalize(vec3(dirXZ * (0.68 * bev), 1.0 - 0.24 * bev));
    isTop = 1.0;
    bevelMix = bev;
    if (rTop <= rad - aaWorld * 0.35 || disc < 0.0) {
      alphaCov = covTop;
      return tTop;
    }
  }

  if (disc > 0.0 && A > 1e-6) {
    float sq = sqrt(disc);
    float tSide = (-B - sq) / A;
    if (tSide > 0.0) {
      float yHit = ro.y + rd.y * tSide;
      if (yHit >= -aaWorld * 0.6 && yHit <= hPeg + aaWorld * 0.6) {
        vec2 pHitXZ = oc + rd.xz * tSide;
        vec2 nXZ = normalize(pHitXZ);
        float topRim = smoothstep(hPeg - rad * 0.28, hPeg, yHit);
        vec3 Nside = normalize(vec3(nXZ * (1.0 - 0.26 * topRim), 0.46 * topRim));
        float yCov = smoothstep(-aaWorld * 0.6, aaWorld * 0.6, yHit)
                   * (1.0 - smoothstep(hPeg, hPeg + aaWorld * 1.1, yHit));
        float bDist = length(oc - rd.xz * (B / A));
        float silCov = 1.0 - smoothstep(rad - aaWorld * 0.70, rad + aaWorld * 0.85, bDist);
        float sideCov = yCov * silCov;

        if (covTop > 0.002 && tTop > 0.0) {
          float wTop = covTop;
          Npeg = normalize(mix(Nside, Npeg, wTop));
          isTop = wTop;
          bevelMix = mix(topRim, bevelMix, wTop);
          alphaCov = clamp(covTop + sideCov * (1.0 - covTop), 0.0, 1.0);
          return mix(tSide, tTop, wTop);
        }
        Npeg = Nside;
        isTop = 0.0;
        bevelMix = topRim;
        alphaCov = sideCov;
        return tSide;
      }
    }
  }

  if (covTop > 0.002 && tTop > 0.0) {
    alphaCov = covTop;
    return tTop;
  }
  return -1.0;
}

// Evaluate dual-capsule staggered comet envelope along arc parameter s (asymmetric +0.39 spacing)
// Strict C1 zero-at-boundary tail window guarantees ZERO wrap seam or transverse brightness cut anywhere!
void evalDualComet(float s, float tLoop, float speed, float pOff, out float headEnv, out float tailEnv) {
  float p1 = -0.15 + 1.70 * fract(tLoop * speed + pOff);
  float ds1 = p1 - s;
  float h1 = (ds1 < 0.0) ? exp(-pow(ds1 / 0.036, 2.0)) : exp(-pow(ds1 / 0.120, 2.0));
  float w1 = smoothstep(-0.028, 0.016, ds1) * (1.0 - smoothstep(0.24, 0.44, ds1));
  float t1 = w1 * exp(-max(ds1, 0.0) * 1.95);

  float p2 = -0.15 + 1.70 * fract(tLoop * speed + pOff + 0.39);
  float ds2 = p2 - s;
  float h2 = (ds2 < 0.0) ? exp(-pow(ds2 / 0.030, 2.0)) : exp(-pow(ds2 / 0.092, 2.0));
  float w2 = smoothstep(-0.024, 0.014, ds2) * (1.0 - smoothstep(0.20, 0.40, ds2));
  float t2 = w2 * exp(-max(ds2, 0.0) * 2.30);

  headEnv = max(h1, h2 * 0.86);
  tailEnv = max(t1, t2 * 0.82);
}

// Bold, physically grounded studio softbox cast shadows & gliding colored caustic pools from all 7 elevated arcs!
vec4 evaluateArcFloorShadows(vec2 pfXZ, float tLoop) {
  float shAcc = 0.0;
  vec3 caustAcc = vec3(0.0);

  for (int i = 0; i < 7; i++) {
    vec2 A = HUB_XZ[ARC_IA[i]];
    vec2 B = HUB_XZ[ARC_IB[i]];
    float hArc = ARC_H[i];

    vec2 M = 0.5 * (A + B) + SH_SLOPE * hArc;
    vec2 bMin = min(min(A, B), M) - vec2(0.32);
    vec2 bMax = max(max(A, B), M) + vec2(0.32);
    if (pfXZ.x < bMin.x || pfXZ.x > bMax.x || pfXZ.y < bMin.y || pfXZ.y > bMax.y) continue;

    // Single exact Newton refinement on quadratic shadow projection S(s)
    vec2 D = B - A;
    float s = clamp(dot(pfXZ - A, D) / max(dot(D, D), 1e-4), 0.0, 1.0);
    vec2 peakOff = SH_SLOPE * (4.0 * hArc);
    vec2 S1 = A + D * s + peakOff * (s * (1.0 - s));
    vec2 Sp1 = D + peakOff * (1.0 - 2.0 * s);
    s = clamp(s - clamp(dot(S1 - pfXZ, Sp1) / max(dot(Sp1, Sp1), 1e-4), -0.28, 0.28), 0.0, 1.0);

    float u4 = 4.0 * s * (1.0 - s);
    float yElev = 0.088 + hArc * u4 * (1.30 - 0.30 * u4);
    vec2 Sfinal = A + D * s + SH_SLOPE * yElev;
    float dist = length(pfXZ - Sfinal);

    // Clearly readable elevation-attenuated studio softbox shadow ribbon: crisp near hub -> unmistakable curved shadow at apex!
    float sigma = 0.024 + 0.068 * yElev;
    float shDensity = mix(0.68, 0.46, clamp(yElev / 1.15, 0.0, 1.0));
    float endSoft = smoothstep(0.0, 0.022, s) * smoothstep(1.0, 0.978, s);
    float sh = exp(-pow(dist / sigma, 2.0)) * shDensity * endSoft;
    shAcc = max(shAcc, sh);

    // Prominent gliding colored cobalt/emerald optical caustic pool tracking BOTH flying comet capsules overhead!
    float headC, tailC;
    evalDualComet(s, tLoop, ARC_SPD[i], ARC_OFF[i], headC, tailC);
    float cometEnv = clamp(headC + tailC * 0.72, 0.0, 1.3);
    if (cometEnv > 0.015) {
      vec3 caustTint = (ARC_EM[i] > 0.5) ? vec3(0.02, 0.62, 0.46) : vec3(0.04, 0.36, 0.95);
      float cSigma = sigma * 1.42;
      caustAcc += caustTint * exp(-pow(dist / cSigma, 2.0)) * cometEnv * endSoft * 0.34;
    }
  }
  return vec4(caustAcc, clamp(shAcc, 0.0, 0.72));
}

// 8 Flush-Seated Machined 3D Brushed-Titanium Hub Collars + Pulsing Optical Domes + Wide Multi-Ring Radar Pings!
vec4 evaluateHubs(vec3 ro, vec3 rd, vec2 pfXZ, float aaFloor, float tLoop, out float tHub, out vec3 rippleRgb, out float rippleA, out float hubSh) {
  tHub = 1e6;
  vec4 hwOut = vec4(0.0);
  rippleRgb = vec3(0.0);
  rippleA = 0.0;
  hubSh = 0.0;

  for (int i = 0; i < 8; i++) {
    vec2 hXZ = HUB_XZ[i];
    vec2 dV = pfXZ - hXZ;
    float d2 = dot(dV, dV);
    if (d2 > 0.46) continue;

    float dFloor = sqrt(d2);
    float pSpeed = HUB_SPD[i];
    float pOff   = HUB_OFF[i];
    bool isEmerald = (HUB_EM[i] > 0.5);

    vec3 jewelBase = isEmerald ? vec3(0.008, 0.34, 0.26) : vec3(0.015, 0.19, 0.62);
    vec3 jewelGlow = isEmerald ? vec3(0.020, 0.66, 0.50) : vec3(0.045, 0.42, 0.94);

    // 1) Crisp multi-ring concentric radar pings sweeping wide across ceramic tabletop (dramatic 4-frame progression!)
    float p = fract(tLoop * pSpeed + pOff);
    float r1 = 0.105 + 0.52 * p;
    float f1 = smoothstep(0.0, 0.05, p) * pow(1.0 - p, 1.25);
    float ring1 = (1.0 - smoothstep(0.0110 - aaFloor * 0.5, 0.0110 + aaFloor * 1.1, abs(dFloor - r1))) * f1 * 0.96;

    float p2 = fract(p + 0.38);
    float r2 = 0.105 + 0.48 * p2;
    float f2 = smoothstep(0.0, 0.06, p2) * pow(1.0 - p2, 1.45);
    float ring2 = (1.0 - smoothstep(0.0075 - aaFloor * 0.5, 0.0075 + aaFloor * 1.1, abs(dFloor - r2))) * f2 * 0.68;

    float p3 = fract(p + 0.72);
    float r3 = 0.105 + 0.42 * p3;
    float f3 = smoothstep(0.0, 0.07, p3) * pow(1.0 - p3, 1.60);
    float ring3 = (1.0 - smoothstep(0.0055 - aaFloor * 0.5, 0.0055 + aaFloor * 1.1, abs(dFloor - r3))) * f3 * 0.44;

    // Subtle glowing ceramic socket halo + recessed machined socket hairline ring around flush pedestal
    float pulseWave = 0.5 + 0.5 * cos(uPhase * pSpeed + pOff * TAU);
    float aura = exp(-d2 / 0.036) * (0.18 + 0.24 * pulseWave);
    float rA = clamp(max(ring1, max(ring2, ring3)) + aura, 0.0, 0.96);
    if (rA > 0.002) {
      rippleRgb = mix(rippleRgb, jewelGlow, clamp(rA / max(rippleA + rA, 1e-4), 0.0, 1.0));
      rippleA = max(rippleA, rA);
    }

    // 2) Clean studio contact AO + southeast directional cast shadow for flush-seated titanium hub socket
    if (dFloor < 0.28) {
      float aoHub = exp(-pow(max(dFloor - HUB_R * 0.92, 0.0) / 0.038, 2.0)) * 0.42;
      vec2 shOffH = SH_SLOPE * 0.048;
      float rShH = length((pfXZ - (hXZ + shOffH)) / vec2(1.16, 1.04));
      float shCastH = (1.0 - smoothstep(HUB_R * 0.55, HUB_R * 1.48, rShH)) * 0.44;
      hubSh = max(hubSh, clamp(max(aoHub, shCastH), 0.0, 0.52));

      // 3) Exact 3D machined brushed-titanium hub collar + noticeably pulsing optical sapphire/emerald dome!
      float aa = max(aaFloor * 0.88, 0.0016);
      vec3 Ncol; float isTop, bev, colCov;
      float tCol = intersectPegCylinder(ro, rd, hXZ, HUB_R, 0.058, aa, Ncol, isTop, bev, colCov);

      vec3 domeC = vec3(hXZ.x, 0.048, hXZ.y);
      float domeR = 0.056;
      vec3 ocD = ro - domeC;
      float t0D = -dot(ocD, rd);
      float dAxisD = length(ocD + rd * t0D);
      float discD = domeR * domeR - dAxisD * dAxisD;
      float domeCov = 1.0 - smoothstep(domeR - aa * 0.8, domeR + aa * 0.7, dAxisD);
      float tDome = (discD > 0.0) ? (t0D - sqrt(max(discD, 0.0))) : 1e6;
      bool hitDome = (domeCov > 0.003 && discD > 0.0 && (ro.y + rd.y * tDome) > 0.042);

      if (tCol > 0.0 && colCov > 0.003 && tCol < tHub) {
        vec3 V = -rd;
        vec3 H = normalize(L_KEY + V);
        float ndl = clamp(dot(Ncol, L_KEY), 0.0, 1.0);
        float ndh = clamp(dot(Ncol, H), 0.0, 1.0);
        float fres = pow(1.0 - clamp(dot(Ncol, V), 0.0, 1.0), 3.0);
        vec3 tiShadow = vec3(0.11, 0.18, 0.29);
        vec3 tiMid    = vec3(0.54, 0.63, 0.75);
        vec3 tiBright = vec3(0.96, 0.98, 1.00);
        vec3 cCol = mix(tiShadow, tiMid, smoothstep(0.05, 0.85, ndl * 0.78 + 0.22));
        cCol = mix(cCol, tiBright, clamp(pow(ndh, 18.0) * 0.88 + bev * ndl * 0.50 + fres * 0.22, 0.0, 0.92));
        hwOut = vec4(cCol, colCov);
        tHub = tCol;
      }

      if (hitDome && tDome <= tHub + 0.015) {
        vec3 Pd = ro + rd * tDome;
        vec3 Nd = normalize(Pd - domeC);
        vec3 V = -rd;
        float ndv = clamp(dot(Nd, V), 0.0, 1.0);
        float ndl = clamp(dot(Nd, L_KEY), 0.0, 1.0);
        vec3 H = normalize(L_KEY + V);
        float spec = pow(clamp(dot(Nd, H), 0.0, 1.0), 40.0);
        float pulseB = 0.25 + 0.75 * pulseWave;

        vec3 dCol = mix(jewelBase * 0.48, jewelGlow * (0.85 + 0.65 * pulseB), smoothstep(0.10, 0.84, ndv));
        dCol = mix(dCol, vec3(0.84, 0.98, 1.00), clamp(pow(ndv, 2.6) * (0.28 + 0.54 * pulseB) + spec * 0.95, 0.0, 0.96));
        dCol *= 0.85 + 0.20 * ndl;
        hwOut.rgb = mix(hwOut.rgb, dCol, domeCov);
        hwOut.a = max(hwOut.a, domeCov);
        tHub = min(tHub, tDome);
      }
    }
  }
  return hwOut;
}

// 7 Elevated 3D Parabolic Cylindrical Glass Light-Guide Tubes + 2 Staggered Glossy Comet Capsules (O(1) Analytic)
// Returns PREMULTIPLIED RGBA vec4(premulRGB, accAlpha) for mathematically seam-free 3D cross-arc compositing!
vec4 evaluateElevatedArcs(vec3 ro, vec3 rd, float tFloorHit, float pxScale, float tLoop) {
  vec3 accPremul = vec3(0.0);
  float accAlpha = 0.0;
  float bestT = 1e6;

  // Conservative 3D canopy slab reject (covers full height of Arc 1 apex y=1.22 with zero clipping!)
  if (rd.y >= -0.02) return vec4(0.0);
  float tYHi = (1.38 - ro.y) / rd.y;
  float tYLo = (-0.05 - ro.y) / rd.y;
  vec3 pMid = ro + rd * (0.5 * (max(tYHi, 0.0) + max(tYLo, 0.0)));
  if (pMid.x < -3.45 || pMid.x > 3.65 || pMid.z < -2.45 || pMid.z > 1.85) return vec4(0.0);

  for (int i = 0; i < 7; i++) {
    vec2 A2 = HUB_XZ[ARC_IA[i]];
    vec2 B2 = HUB_XZ[ARC_IB[i]];
    float hArc = ARC_H[i];

    // Anchor cleanly into the elevated glowing hub dome crown (y=0.088 > max lifted peg height 0.072!)
    vec3 A = vec3(A2.x, 0.088, A2.y);
    vec3 B = vec3(B2.x, 0.088, B2.y);
    vec2 D2 = B2 - A2;
    float L = length(D2);
    vec2 U2 = D2 / max(L, 1e-4);
    vec3 W = vec3(-U2.y, 0.0, U2.x);

    float denom = dot(rd, W);
    float s = 0.5;
    bool seeded = false;
    if (abs(denom) > 0.16) {
      float tP = dot(A - ro, W) / denom;
      if (tP > 0.2 && tP < tFloorHit + 0.65) {
        vec3 Pp = ro + rd * tP;
        if (Pp.y > -0.22 && Pp.y < hArc + 0.42) {
          float sRaw = dot(Pp.xz - A2, U2) / L;
          if (sRaw > -0.15 && sRaw < 1.15) {
            s = clamp(sRaw, 0.0, 1.0);
            seeded = true;
          } else {
            continue;
          }
        } else {
          continue;
        }
      } else {
        continue;
      }
    }
    if (!seeded) {
      float bestD2 = 1e9;
      for (int k = 0; k < 5; k++) {
        float sk = (0.5 + float(k)) / 5.0;
        float u4k = 4.0 * sk * (1.0 - sk);
        vec3 Qk = mix(A, B, sk) + vec3(0.0, hArc * u4k * (1.30 - 0.30 * u4k), 0.0);
        vec3 Ek = Qk - ro;
        vec3 perpK = Ek - rd * dot(Ek, rd);
        float d2 = dot(perpK, perpK);
        if (d2 < bestD2) { bestD2 = d2; s = sk; }
      }
      if (bestD2 > 0.14) continue;
    }

    // 2 exact Gauss-Newton steps on steeper architectural arch y(s) = yEnd + hArc * u4 * (1.30 - 0.30 * u4)
    vec3 Q = vec3(0.0);
    vec3 Tvec = vec3(1.0, 0.0, 0.0);
    for (int g = 0; g < 2; g++) {
      float u4g = 4.0 * s * (1.0 - s);
      float elevG = u4g * (1.30 - 0.30 * u4g);
      float dElevG = 4.0 * (1.0 - 2.0 * s) * (1.30 - 0.60 * u4g);
      Q = mix(A, B, s) + vec3(0.0, hArc * elevG, 0.0);
      Tvec = (B - A) + vec3(0.0, hArc * dElevG, 0.0);
      vec3 E = (Q - ro) - rd * dot(Q - ro, rd);
      vec3 Es = Tvec - rd * dot(Tvec, rd);
      float stepS = clamp(dot(E, Es) / max(dot(Es, Es), 1e-5), -0.24, 0.24);
      s = clamp(s - stepS, 0.0, 1.0);
    }

    float u4f = 4.0 * s * (1.0 - s);
    float elev = u4f * (1.30 - 0.30 * u4f);
    float dElev = 4.0 * (1.0 - 2.0 * s) * (1.30 - 0.60 * u4f);
    Q = mix(A, B, s) + vec3(0.0, hArc * elev, 0.0);
    Tvec = normalize((B - A) + vec3(0.0, hArc * dElev, 0.0));

    vec3 Dq = Q - ro;
    float tQ = dot(Dq, rd);
    if (tQ <= 0.2 || tQ > tFloorHit + 0.065) continue;

    vec3 perp = (ro + rd * tQ) - Q;
    float d3D = length(perp);
    if (d3D > 0.11) continue;

    bool isEmerald = (ARC_EM[i] > 0.5);
    float aa = max(pxScale * tQ * 0.95, 0.0018);
    // Substantial machined 3D optical glass light-guide rod (clear cylindrical shading at 1080p & 4K!)
    float rTube = 0.0200 + 0.0052 * elev;

    // 2 staggered glossy unidirectional photon comet capsules with strict zero-at-boundary tail taper!
    float headEnv, tailEnv;
    evalDualComet(s, tLoop, ARC_SPD[i], ARC_OFF[i], headEnv, tailEnv);
    float endFade = smoothstep(0.0, 0.022, s) * smoothstep(1.0, 0.978, s);
    float pulse = clamp((headEnv * 1.40 + tailEnv * 1.05) * endFade, 0.0, 1.50);

    // TRUE 3D CYLINDRICAL CROSS-SECTION NORMAL (asymmetric sunlit upper-left flank -> shaded lower-right underside!)
    float uRad = clamp(d3D / max(rTube, 1e-4), 0.0, 1.0);
    float zCyl = sqrt(max(1.0 - uRad * uRad, 0.0));
    vec3 Nside = (d3D > 1e-5) ? (perp / d3D) : vec3(0.0, 1.0, 0.0);
    vec3 Nface = normalize(-rd + Tvec * dot(rd, Tvec));
    vec3 Ntube = normalize(Nside * uRad + Nface * zCyl);

    vec3 V = -rd;
    vec3 Hkey = normalize(L_KEY + V);
    vec3 Hrim = normalize(L_RIM + V);
    float ndlKey    = dot(Ntube, L_KEY); // Signed [-1..+1]: sunlit flank (+1) vs shaded underside (-1)!
    float cylWrap   = clamp(ndlKey * 0.5 + 0.5, 0.0, 1.0);
    float specRidge = pow(clamp(dot(Ntube, Hkey), 0.0, 1.0), 34.0);
    float specSoft  = pow(clamp(dot(Ntube, Hkey), 0.0, 1.0), 9.0);
    float rimGlint  = pow(clamp(dot(Ntube, Hrim), 0.0, 1.0), 16.0);
    float fresnel   = pow(1.0 - zCyl, 2.6);

    // Calibrated for TRUE premultiplied alpha (no accidental 0.54x darkening!) — crisp crystal glass vs bold comets!
    vec3 shadowUnder = isEmerald ? vec3(0.015, 0.240, 0.200) : vec3(0.025, 0.165, 0.440);
    vec3 glassMid    = isEmerald ? vec3(0.085, 0.470, 0.405) : vec3(0.115, 0.340, 0.680);
    vec3 sunlitBody  = isEmerald ? vec3(0.240, 0.720, 0.630) : vec3(0.260, 0.560, 0.900);
    vec3 cometDeep   = isEmerald ? vec3(0.004, 0.380, 0.275) : vec3(0.006, 0.165, 0.760);
    vec3 cometGlow   = isEmerald ? vec3(0.020, 0.820, 0.620) : vec3(0.045, 0.500, 1.000);
    vec3 pinCore     = isEmerald ? vec3(0.920, 1.000, 0.975) : vec3(0.925, 0.980, 1.000);

    float covTube = 1.0 - smoothstep(rTube - aa * 0.60, rTube + aa * 0.95, d3D);

    // Asymmetric 3D cylinder light-guide shading: shaded underside -> crystal jewel body -> glossy sunlit ridge!
    vec3 tubeCol = mix(shadowUnder, glassMid, smoothstep(0.14, 0.62, cylWrap));
    tubeCol = mix(tubeCol, sunlitBody, smoothstep(0.55, 0.96, cylWrap) * 0.82 + specSoft * 0.28);
    float darkSideRim = fresnel * smoothstep(0.55, 0.12, cylWrap);
    float litSideRim  = fresnel * smoothstep(0.45, 0.92, cylWrap);
    tubeCol = mix(tubeCol, shadowUnder * 0.72, darkSideRim * 0.52);
    tubeCol = mix(tubeCol, vec3(0.96, 0.99, 1.00), clamp(specRidge * 0.92 + litSideRim * 0.52 + rimGlint * 0.28, 0.0, 0.92));

    // High-contrast glossy 3D comet capsule & long luminous wake surging visibly inside the optical glass rod!
    float covComet  = exp(-pow(d3D / max(rTube * (1.00 + 0.26 * headEnv * endFade), 1e-4), 2.0)) * clamp(pulse, 0.0, 1.0);
    float covPin    = exp(-pow(d3D / max(rTube * 0.50, 1e-4), 2.0)) * headEnv * endFade;
    float tightAura = exp(-pow(d3D / max(rTube * (1.42 + 0.36 * headEnv), 1e-4), 2.0)) * (0.28 * headEnv + 0.14 * tailEnv) * endFade;

    vec3 capShaded = mix(cometDeep, cometGlow, smoothstep(0.15, 0.88, cylWrap) * 0.72 + headEnv * 0.28);
    vec3 arcCol = mix(cometGlow, tubeCol, covTube * 0.94);
    arcCol = mix(arcCol, capShaded, clamp(covComet * 0.92, 0.0, 0.94));
    arcCol = mix(arcCol, pinCore,   clamp(covPin * 0.92, 0.0, 0.92));
    // Glossy 3D directional softbox highlight rides cleanly OVER the comet capsule so it reads as solid 3D glass!
    arcCol = mix(arcCol, vec3(0.97, 0.99, 1.00), specRidge * covTube * 0.58);

    // High-readability optical glass opacity (0.82 core / 0.94 rim) so descending feet NEVER fade behind dark pegs!
    float tubeA = covTube * mix(0.82, 0.94, fresnel * 0.80 + darkSideRim * 0.35);
    float arcA = clamp(max(tubeA, covComet * 0.98) + tightAura, 0.0, 0.98);

    if (arcA > 0.0005) {
      // Exact Porter-Duff PREMULTIPLIED-ALPHA front/back depth compositing (ZERO cross-arc cut seam!)
      if (tQ < bestT) {
        accPremul = arcCol * arcA + accPremul * (1.0 - arcA);
        accAlpha  = arcA + accAlpha * (1.0 - arcA);
        bestT = tQ;
      } else {
        accPremul = accPremul + arcCol * arcA * (1.0 - accAlpha);
        accAlpha  = accAlpha + arcA * (1.0 - accAlpha);
      }
    }
  }
  return vec4(accPremul, accAlpha);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;
  float tLoop = uPhase / TAU;

  // =========================================================================
  // 1) LOCKED 85MM OBLIQUE STUDIO CAMERA (~37 deg tilt, ~16 deg yaw, +10% Larger Hero Presence!)
  //    Full 3D chamfered plinth (including mitered bottom-left corner & floor shadow) sits cleanly inside all 4 margins!
  // =========================================================================
  vec3 ro     = vec3(-2.20, 4.22, 5.58);
  vec3 target = vec3(-0.48, 0.28, -0.52);
  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float pxScale = (2.0 / uRes.y) / FOCAL;

  // =========================================================================
  // 2) LAYER 1: SCULPTED BRIGHT ARCHITECTURAL STUDIO INFINITY CYCLORAMA
  //    Upper-left softbox key matches L_KEY NW -> SE shadows!
  //    Copy-space spans sRGB ~220..247 -> WCAG(#1E1A17) >= 13.5:1, qCenterStd >= 4.4, clip252 == 0.000%!
  // =========================================================================
  vec2 keyD = (uv - vec2(0.12, 0.98)) * vec2(1.08, 1.38);
  float softboxKey = exp(-dot(keyD, keyD) * 1.85);
  float topSweep   = smoothstep(0.02, 0.98, uv.y);
  float leftSweep  = smoothstep(1.05, 0.02, uv.x);
  float lumBase    = 0.585 + 0.175 * topSweep + 0.195 * softboxKey + 0.050 * leftSweep;
  float coveCurve  = exp(-pow((uv.y - 0.48) / 0.16, 2.0)) * 0.015;
  lumBase -= coveCurve;

  vec3 coolFill   = vec3(0.905, 0.942, 0.990);
  vec3 studioKey  = vec3(0.982, 0.992, 1.000);
  vec3 col = mix(coolFill, studioKey, clamp(softboxKey * 0.78 + topSweep * 0.22, 0.0, 1.0)) * lumBase;

  // Fine ~0.55% matte studio cyclorama paper micro-grain (zero banding, zero salt-pepper)
  vec2 gCoord = px * (1080.0 / max(uRes.y, 1.0));
  float grainFine = (vnoise(gCoord * 0.52 + vec2(11.3, 37.9)) - 0.5);
  float grainSoft = (vnoise(gCoord * 0.15 + vec2(4.7, 23.1)) - 0.5);
  col *= 1.0 + grainFine * 0.009 + grainSoft * 0.008;

  // =========================================================================
  // 3) 3D ARCHITECTURAL ALABASTER PLINTH SLAB (y = 0 top, y = -SLAB_H studio floor!)
  // =========================================================================
  float tTop   = (rd.y < -0.002) ? (-ro.y / rd.y) : 1e6;
  float tBase  = (rd.y < -0.002) ? ((-SLAB_H - ro.y) / rd.y) : 1e6;
  float tSurface = tBase;

  // 3A) Studio infinity floor drop shadow beneath the 3D architectural map plinth slab
  if (tBase > 0.0 && tBase < 38.0) {
    vec2 pBaseXZ = ro.xz + rd.xz * tBase;
    vec2 plinthShOff = SH_SLOPE * (SLAB_H * 1.15);
    float dShSlab = sdRoundBox2D((pBaseXZ - plinthShOff) - PLINTH_C, PLINTH_HS, 0.025);
    float dAoSlab = sdRoundBox2D(pBaseXZ - PLINTH_C, PLINTH_HS, 0.025);
    float slabSh  = (1.0 - smoothstep(-0.04, 0.34, dShSlab)) * 0.28;
    float slabAO  = exp(-max(dAoSlab, 0.0) / 0.075) * 0.32;
    float slabShadow = clamp(max(slabSh, slabAO), 0.0, 0.46);
    col = mix(col, col * vec3(0.44, 0.56, 0.74), slabShadow);
  }

  // 3B) Visible front-South & West 3D beveled vertical architectural side walls of the plinth slab
  if (tTop > 0.0 && tTop < 38.0) {
    vec2 pfTopXZ = ro.xz + rd.xz * tTop;
    float dFrame = sdRoundBox2D(pfTopXZ - PLINTH_C, PLINTH_HS, 0.025);
    float aaFloor = max(pxScale * tTop / max(abs(rd.y), 0.22), 0.0018);

    float bestSideT = 1e6;
    vec3 sideN = vec3(0.0, 0.0, 1.0);
    float sideY = 0.0;
    float zFront = PLINTH_C.y + PLINTH_HS.y;
    if (rd.z < -0.001) {
      float tS = (zFront - ro.z) / rd.z;
      if (tS > 0.0 && tS < tBase + 0.02) {
        vec3 pS = ro + rd * tS;
        if (pS.y <= 0.002 && pS.y >= -SLAB_H - 0.002 && abs(pS.x - PLINTH_C.x) <= PLINTH_HS.x) {
          bestSideT = tS;
          sideN = vec3(0.0, 0.0, 1.0);
          sideY = pS.y;
        }
      }
    }
    float xWest = PLINTH_C.x - PLINTH_HS.x;
    if (rd.x > 0.001) {
      float tW = (xWest - ro.x) / rd.x;
      if (tW > 0.0 && tW < bestSideT && tW < tBase + 0.02) {
        vec3 pW = ro + rd * tW;
        if (pW.y <= 0.002 && pW.y >= -SLAB_H - 0.002 && abs(pW.z - PLINTH_C.y) <= PLINTH_HS.y) {
          bestSideT = tW;
          sideN = vec3(-1.0, 0.0, 0.0);
          sideY = pW.y;
        }
      }
    }
    if (bestSideT < 1e5 && dFrame > -aaFloor) {
      float ndlS = clamp(dot(sideN, L_KEY), 0.0, 1.0);
      float baseAO = mix(0.74, 1.0, smoothstep(-SLAB_H, -SLAB_H * 0.25, sideY));
      float topBev = smoothstep(-0.025, 0.0, sideY);
      vec3 slabWallCol = mix(vec3(0.58, 0.67, 0.78), vec3(0.84, 0.89, 0.95), ndlS * 0.75 + topBev * 0.25) * baseAO;
      float sideCov = smoothstep(-SLAB_H - aaFloor, -SLAB_H + aaFloor, sideY);
      col = mix(col, slabWallCol, sideCov);
      tSurface = min(tSurface, bestSideT);
    }

    // 3C) Plinth Top Deck (y = 0.0)
    float insidePlinth = 1.0 - smoothstep(-aaFloor * 0.9, aaFloor * 0.9, dFrame);
    if (insidePlinth > 0.002) {
      vec3 deckCol = col;
      // Gentle Scheimpflug optical DOF: razor-sharp core, subtly soft far-rear & extreme near corners!
      float dofDist = max(abs(pfTopXZ.y + 0.08) - 1.08, 0.0) * 0.65 + max(abs(pfTopXZ.x) - 3.25, 0.0) * 0.28;
      float aaDof = aaFloor * (1.0 + clamp(dofDist * 1.15, 0.0, 1.6));

      vec3 slabTopCol = mix(vec3(0.835, 0.880, 0.935), vec3(0.928, 0.955, 0.988),
                            clamp(0.45 + 0.32 * smoothstep(-3.6, 3.2, -pfTopXZ.x) + 0.23 * smoothstep(1.5, -1.5, pfTopXZ.y), 0.0, 1.0));
      slabTopCol *= 1.0 + grainFine * 0.008 + grainSoft * 0.007;

      float edgeRim = smoothstep(-0.042, -0.003, dFrame);
      float nwRim = clamp((-pfTopXZ.x / 3.78) * 0.5 + (-pfTopXZ.y / 1.62) * 0.5 + 0.5, 0.0, 1.0);
      slabTopCol = mix(slabTopCol, mix(vec3(0.68, 0.76, 0.86), vec3(0.98, 0.99, 1.00), nwRim), edgeRim * 0.55);

      float dInner = dFrame + 0.075;
      float innerBorder = 1.0 - smoothstep(0.0035 - aaDof * 0.5, 0.0035 + aaDof * 1.0, abs(dInner));
      float inGallery = smoothstep(-0.075, -0.062, dFrame) * (1.0 - smoothstep(-0.015, 0.0, dFrame));
      if (inGallery > 0.01) {
        float tickX = abs(fract(pfTopXZ.x * 3.5 + 0.5) - 0.5) / 3.5;
        float tickZ = abs(fract(pfTopXZ.y * 3.5 + 0.5) - 0.5) / 3.5;
        float dTick = (abs(pfTopXZ.y - PLINTH_C.y) > 1.50) ? tickX : tickZ;
        float covTick = (1.0 - smoothstep(0.0038 - aaDof * 0.5, 0.0038 + aaDof * 0.9, dTick)) * inGallery;
        slabTopCol = mix(slabTopCol, vec3(0.46, 0.58, 0.72), covTick * 0.52);
      }
      slabTopCol = mix(slabTopCol, vec3(0.48, 0.60, 0.74), innerBorder * 0.36);

      // Engraved Nyquist-safe 15-degree geographic lat/lon drafting gridlines
      float inMap = 1.0 - smoothstep(-aaDof, aaDof, dInner);
      if (inMap > 0.005) {
        vec2 llFloor = mapToLonLat(pfTopXZ);
        float dLon = abs(fract(llFloor.x / 15.0 + 0.5) - 0.5) * 15.0;
        float dLat = abs(fract(llFloor.y / 15.0 + 0.5) - 0.5) * 15.0;
        float degPerWorldX = 52.0 / (0.64 + 0.36 * cos(clamp(llFloor.y, -70.0, 78.0) * (PI / 180.0)));
        float lineLon = 1.0 - smoothstep(0.0024 - aaDof * 0.5, 0.0024 + aaDof * 1.1, dLon / degPerWorldX);
        float lineLat = 1.0 - smoothstep(0.0024 - aaDof * 0.5, 0.0024 + aaDof * 1.1, dLat / 46.5);
        float eqLine  = 1.0 - smoothstep(0.0042 - aaDof * 0.5, 0.0042 + aaDof * 0.9, abs(llFloor.y / 46.5));
        slabTopCol = mix(slabTopCol, vec3(0.54, 0.65, 0.79), max(lineLon, lineLat) * 0.25 * inMap);
        slabTopCol = mix(slabTopCol, vec3(0.40, 0.55, 0.74), eqLine * 0.22 * inMap);
      }

      // =========================================================================
      // 4) SINGLE-DISPATCH DEDUPLICATED O(1) HEX CELL LOOKUPS (1x lexical evalDiscretePegSdf!)
      //    Dynamic wave-matched probe height (y = hLocal - 0.008 & y = 0.0) -> ZERO split pegs even at +64% lift!
      //    Generous plinth bounds -> ZERO horizontal clipping of Greenland/Siberia!
      // =========================================================================
      vec4 arcSh = vec4(0.0);
      if (pfTopXZ.x > -2.35 && pfTopXZ.x < 3.58 && pfTopXZ.y > -1.08 && pfTopXZ.y < 1.56) {
        arcSh = evaluateArcFloorShadows(pfTopXZ, tLoop);
      }

      float localWaveEst = evalTelemetryWave(pfTopXZ, tLoop);
      float hEst = PEG_H_REST + PEG_H_LIFT * localWaveEst;
      vec2 shPegOff = SH_SLOPE * (hEst * 0.72); // Cast shadow stretches dynamically with lifted wave pegs!
      float tHiPlane = (max(hEst - 0.008, 0.032) - ro.y) / rd.y;

      vec2 cBase = nearestHexCenter(pfTopXZ, HEX_PITCH);
      vec2 cSh   = nearestHexCenter(pfTopXZ - shPegOff, HEX_PITCH);
      vec2 cHi   = nearestHexCenter(ro.xz + rd.xz * tHiPlane, HEX_PITCH);

      vec2 cells[3];
      cells[0] = cBase;
      cells[1] = cSh;
      cells[2] = cHi;
      float dLands[3];
      dLands[0] = 40.0;
      dLands[1] = 40.0;
      dLands[2] = 40.0;

      // Wide bounds strictly outside all discrete land centers -> zero pixel-guillotine clipping!
      if (abs(pfTopXZ.x) < 3.68 && pfTopXZ.y > -1.58 && pfTopXZ.y < 1.54) {
        for (int k = 0; k < 3; k++) {
          if (k == 1 && dot(cells[1] - cells[0], cells[1] - cells[0]) < 1e-6) {
            dLands[1] = dLands[0];
          } else if (k == 2 && dot(cells[2] - cells[0], cells[2] - cells[0]) < 1e-6) {
            dLands[2] = dLands[0];
          } else if (k == 2 && dot(cells[2] - cells[1], cells[2] - cells[1]) < 1e-6) {
            dLands[2] = dLands[1];
          } else {
            dLands[k] = evalDiscretePegSdf(cells[k]);
          }
        }
      }
      float dLandBase = dLands[0];
      float dLandSh   = dLands[1];
      float dLandHi   = dLands[2];

      // Subtle bathymetric continental shelf soft shadow wash around coastal pegs
      if (dLandBase < 6.5 && dLandBase > -1.0) {
        float shelfHalo = smoothstep(6.5, 0.0, dLandBase) * 0.22;
        slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.90, 0.945, 0.99), shelfHalo * inMap);
      }

      // 4A) Tight ambient occlusion collar immediately under base peg
      if (dLandBase < 0.0) {
        float rAo = length(pfTopXZ - cBase);
        float aoRing = exp(-pow(max(rAo - PEG_RAD * 0.88, 0.0) / (PEG_RAD * 0.55), 2.0)) * 0.30;
        slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.36, 0.48, 0.66), aoRing);
      }

      // 4B) O(1) Peg dynamic southeast drop shadow (stretches cleanly when telemetry wave lifts peg!)
      if (dLandSh < 0.0) {
        float shWave = evalTelemetryWave(cSh, tLoop);
        vec2 dpSh = pfTopXZ - (cSh + SH_SLOPE * ((PEG_H_REST + PEG_H_LIFT * shWave) * 0.72));
        float rSh = length(dpSh / vec2(1.18 + 0.24 * shWave, 1.06 + 0.14 * shWave));
        float shPeg = (1.0 - smoothstep(PEG_RAD * 0.38, PEG_RAD * (1.48 + 0.22 * shWave), rSh)) * (0.40 + 0.12 * shWave);
        slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.34, 0.46, 0.65), shPeg);
      }

      // 4C) Bold, elevation-attenuated studio cast shadows & gliding colored caustic pools from all 7 elevated arcs!
      slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.20, 0.32, 0.50), arcSh.a);
      slabTopCol += arcSh.rgb;

      // 4D) Wide multi-ring hub radar pings, flush hub socket shadows & 3D titanium hub hardware
      float tHub = 1e6;
      vec3 rippleRgb = vec3(0.0);
      float rippleA = 0.0;
      float hubSh = 0.0;
      vec4 hubHw = vec4(0.0);
      if (pfTopXZ.x > -2.85 && pfTopXZ.x < 3.40 && pfTopXZ.y > -1.48 && pfTopXZ.y < 1.54) {
        hubHw = evaluateHubs(ro, rd, pfTopXZ, aaDof, tLoop, tHub, rippleRgb, rippleA, hubSh);
      }
      if (hubSh > 0.002) {
        slabTopCol = mix(slabTopCol, slabTopCol * vec3(0.32, 0.44, 0.62), hubSh);
      }
      if (rippleA > 0.002) {
        slabTopCol = mix(slabTopCol, rippleRgb, rippleA * 0.84);
      }

      deckCol = slabTopCol;
      tSurface = min(tSurface, tTop);

      // 5) LAYER 2: O(1) ANALYTIC 3D CHAMFERED CYLINDRICAL CONTINENTAL PEG MATRIX WITH TANGIBLE 3D HEIGHT WAVE!
      if (dLandHi < 0.0 || dLandBase < 0.0) {
        bool sameHiBase = (dot(cHi - cBase, cHi - cBase) < 1e-6);
        float bestPegT = 1e6;
        vec3 bestN = vec3(0.0, 1.0, 0.0);
        float bestTop = 0.0, bestBev = 0.0, bestCov = 0.0;
        vec2 bestCenter = cHi;
        float bestLandD = 0.0;
        float bestWave  = 0.0;

        for (int ci = 0; ci < 2; ci++) {
          if (ci == 1 && sameHiBase) continue;
          vec2 cTry = (ci == 0) ? cHi : cBase;
          float landD = (ci == 0) ? dLandHi : dLandBase;
          if (landD >= 0.0) continue; // Whole intact pegs only — zero sliced half-dots, zero hub collisions!

          float wAmt = evalTelemetryWave(cTry, tLoop);
          float hBase = mix(0.040, 0.046, clamp(-landD / 8.0, 0.0, 1.0));
          float hPeg  = hBase + PEG_H_LIFT * wAmt; // Physical +64% 3D height lift along unidirectional wave crest!
          vec3 Np; float isT, bv, cov;
          float tP = intersectPegCylinder(ro, rd, cTry, PEG_RAD, hPeg, aaDof, Np, isT, bv, cov);
          if (tP > 0.0 && cov > 0.002 && tP < bestPegT) {
            bestPegT = tP;
            bestN = Np;
            bestTop = isT;
            bestBev = bv;
            bestCov = cov;
            bestCenter = cTry;
            bestLandD = landD;
            bestWave = wAmt;
          }
        }

        if (bestCov > 0.002 && bestPegT < tHub) {
          vec3 Ppeg = ro + rd * bestPegT;
          vec3 V = -rd;
          vec3 Hkey = normalize(L_KEY + V);
          float ndl = clamp(dot(bestN, L_KEY), 0.0, 1.0);
          float ndh = clamp(dot(bestN, Hkey), 0.0, 1.0);
          float ndv = clamp(dot(bestN, V), 0.0, 1.0);

          float cellRand = hash12(bestCenter * 41.7 + vec2(3.1, 7.9));
          float inlandLift = clamp(-bestLandD / 10.0, 0.0, 1.0);

          // Resting satin architectural ceramic-slate pegs -> gleaming anodized cobalt/cyan metallic crest as wave lifts!
          vec3 restTopSh  = vec3(0.32, 0.42, 0.55);
          vec3 restTopLit = mix(vec3(0.47, 0.58, 0.72), vec3(0.58, 0.69, 0.81), inlandLift * 0.65);
          vec3 restWallSh = vec3(0.17, 0.26, 0.39);
          vec3 restWallLt = vec3(0.42, 0.53, 0.68);

          // Bold anodized sapphire-cobalt / ocean-cyan metallic crest palette for lifted wave pegs!
          bool isCyanPin  = (cellRand > 0.62);
          vec3 waveTopSh  = isCyanPin ? vec3(0.015, 0.32, 0.44) : vec3(0.020, 0.17, 0.56);
          vec3 waveTopLit = isCyanPin ? vec3(0.055, 0.64, 0.78) : vec3(0.085, 0.42, 0.94);
          vec3 waveWallSh = isCyanPin ? vec3(0.008, 0.18, 0.28) : vec3(0.010, 0.09, 0.34);
          vec3 waveWallLt = isCyanPin ? vec3(0.035, 0.48, 0.62) : vec3(0.050, 0.30, 0.76);

          float wMix = smoothstep(0.08, 0.88, bestWave);
          vec3 topShadow  = mix(restTopSh,  waveTopSh,  wMix * 0.92);
          vec3 topSatin   = mix(restTopLit, waveTopLit, wMix * 0.92);
          vec3 wallShadow = mix(restWallSh, waveWallSh, wMix * 0.88);
          vec3 wallLit    = mix(restWallLt, waveWallLt, wMix * 0.88);

          float wallAO = mix(0.62, 1.0, smoothstep(0.0, 0.032, Ppeg.y));
          vec3 sideCol = mix(wallShadow, wallLit, smoothstep(0.04, 0.86, ndl)) * wallAO;
          vec3 capCol  = mix(topShadow, topSatin, smoothstep(0.16, 0.92, ndl * 0.72 + 0.28));

          float nwCatch = bestBev * smoothstep(0.32, 0.95, ndl) * (0.58 + 0.32 * wMix);
          float seDark  = bestBev * smoothstep(0.46, 0.04, ndl) * 0.38;
          float specCap = pow(ndh, mix(18.0, 28.0, wMix)) * (0.28 + 0.56 * bestBev + 0.42 * wMix);

          vec3 pegCol = mix(sideCol, capCol, bestTop);
          pegCol *= 1.0 - seDark;
          // Gleaming anodized sky-cyan/white metallic specular crest gliding across lifted wave bevels!
          vec3 sheenHi = mix(vec3(0.95, 0.98, 1.00), vec3(0.76, 0.96, 1.00), wMix * 0.65);
          pegCol = mix(pegCol, sheenHi, clamp(nwCatch + specCap, 0.0, 0.88));

          // Ground floating arc cast shadows & gliding colored caustic pools directly over peg tops!
          pegCol = mix(pegCol, pegCol * vec3(0.38, 0.50, 0.68), arcSh.a * 0.88);
          pegCol += arcSh.rgb * 0.95;
          pegCol += vec3(0.84, 0.92, 1.00) * pow(1.0 - ndv, 3.0) * (0.09 + 0.14 * wMix) * (1.0 - bestTop);

          deckCol = mix(deckCol, pegCol, bestCov);
          tSurface = min(tSurface, bestPegT);
        }
      }

      if (hubHw.a > 0.002) {
        deckCol = mix(deckCol, hubHw.rgb, hubHw.a);
        tSurface = min(tSurface, tHub);
      }

      col = mix(col, deckCol, insidePlinth);
    }
  }

  // =========================================================================
  // 6) LAYER 4: 7 ELEVATED 3D PARABOLIC OPTICAL GLASS LIGHT-GUIDE ARCS + DUAL COMETS (PREMULTIPLIED OVER)
  // =========================================================================
  vec4 arcs = evaluateElevatedArcs(ro, rd, tSurface, pxScale, tLoop);
  if (arcs.a > 0.0005) {
    col = col * (1.0 - arcs.a) + arcs.rgb;
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
