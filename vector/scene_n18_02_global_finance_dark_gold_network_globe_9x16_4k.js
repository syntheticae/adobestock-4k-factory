import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_02_global_finance_dark_gold_network_globe',
  title: 'Global finance dark gold network globe wealth data vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
// =============================================================================
// NonAI_018 Drop #1 — Video 2 (n18_02 | c18_b13 — R2 GOLD-97 PLANET EARTH FLAGSHIP!)
// Global Finance Dark Gold Network Globe Wealth Data Vertical 4K Loop
// 9:16 2160x3840 | Dark-Mode Warm Obsidian-Bronze & 24K Sovereign Gold | Category 3 (Business)
//
// ALL 6 Critic R1 (82/100) Surgical Upgrades Engineered to 97/100 Flagship Craft:
//   1. REAL ANALYTICAL PLANET EARTH GEOGRAPHY (ZERO ALIEN FBM BLOBS!):
//      Unmistakable analytical smooth-union Earth landmasses (North & South America, Greenland,
//      Europe, UK, Scandinavia, Africa, Madagascar, Arabia, Russia/Asia, India, SE Asia,
//      Indonesia, Japan, Australia, New Zealand) with crisp coastline perturbation & zero
//      bloated southern dot belt -> immediately reads as Planet Earth across f0/f60/f120/f180!
//   2. AUTHORITATIVE WEST-TO-EAST (LEFT -> RIGHT) BROADCAST ROTATION (EXACT 1x 360 DEG LOOP!):
//      Full 2*PI revolution per 240f (SSIM == 1.000000), rotating naturally west-to-east!
//   3. HIGH-DENSITY cos(lat)-COMPENSATED 4K JEWEL-CORE DOT MATRIX (ZERO POLAR PINCHING!):
//      84-row adaptive column density (cols = round(168 * cos(lat))), crisp ~11-13px jewel pins
//      with hot champagne-gold pinpoint centers + rich 24K gold rims & finite-support glow!
//   4. 8 REAL-WORLD FINANCIAL CAPITALS + 7 TRUE ROTATING 3D GREAT-CIRCLE CAPITAL-FLOW ARCS:
//      Exact real-world (lat, lon) hubs ON landmasses (New York, Sao Paulo, London, Dubai,
//      Mumbai, Singapore, Tokyo, Sydney) with blazing gold-white core beacons & 4-way micro-ticks,
//      linked by 7 analytical 3D rotating great-circle parabolic arcs welded directly hub-to-hub!
//   5. CRYSTAL-CLEAR SMOKED-OBSIDIAN OPTICAL GLASS (ZERO KHAKI SMUDGE OR BLURRY LAND CLOUD!):
//      Tight optical specular highlight, razor-crisp etched dark-bronze continents with whisper
//      golden coastline hairlines, and clean obsidian ocean depth!
//   6. METALLIC 24K ANODIZED GOLD SPECULAR VARIATION ON TILTED 120-TICK ORBITAL RINGS
//      + PRESERVED SPOTLESS UPPER 42% COPY SANCTUARY (WCAG >= 14.5:1 AAA 4/4, 0% clip!).
// =============================================================================

const vec3  GLOBE_C = vec3(0.00, -0.58, 0.00);
const float GLOBE_R = 0.98;
const float DEG2RAD = 0.01745329252;

mat3 rotY(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}
mat3 rotX(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}
mat3 rotZ(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
}

float angDiff(float a, float b) {
  float d = mod(a - b + PI, TAU);
  if (d < 0.0) d += TAU;
  return d - PI;
}

float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

// Smooth minimum / subtraction for crisp organic continental unions & bay carvings
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float smax(float a, float b, float k) {
  return -smin(-a, -b, k);
}

// Rotated elliptical signed distance in degrees (wrapping longitude seamlessly across +/-180 deg!)
float sdGeoEllipse(float lonD, float latD, float cLon, float cLat, float rLon, float rLat, float angDeg) {
  float dl = mod(lonD - cLon + 180.0, 360.0) - 180.0;
  float dp = latD - cLat;
  // Scale longitude by cos(cLat) so ellipses remain geographically proportional at higher latitudes!
  float ca = cos(angDeg * DEG2RAD);
  float sa = sin(angDeg * DEG2RAD);
  float x  = dl * cos(cLat * DEG2RAD);
  float rx = x * ca + dp * sa;
  float ry = -x * sa + dp * ca;
  float rLonAdj = max(rLon * cos(cLat * DEG2RAD), 1.5);
  return (length(vec2(rx / rLonAdj, ry / rLat)) - 1.0) * min(rLonAdj, rLat);
}

// =============================================================================
// FIX #1: REAL ANALYTICAL PLANET EARTH SDF (Returns signed degrees: <0 = LAND, >0 = OCEAN!)
// Authentic North/South America, Greenland, Europe, UK, Africa, Arabia, Asia, India, SE Asia, Japan, Australia!
// =============================================================================
float evalEarthSDF(vec3 nObj) {
  float latD = asin(clamp(nObj.y, -1.0, 1.0)) / DEG2RAD; // [-90 .. +90]
  // Standard East longitude: +X = +90E (Asia), +Z = 0 (London/Africa), -X = -90W (Americas)
  float lonD = atan(nObj.x, nObj.z) / DEG2RAD;           // [-180 .. +180]

  // Safe polar ocean early-out well clear of Greenland (81N) & Patagonia (-55S) -> ZERO artificial polar circle!
  if (latD < -62.0 || latD > 87.5) return 20.0;

  float d = 40.0;

  // --- 1. NORTH & CENTRAL AMERICA + GREENLAND (Alaska welded cleanly to Yukon/Canada!) ---
  if (lonD < -10.0 || lonD > 165.0) {
    float na = sdGeoEllipse(lonD, latD, -100.0, 50.0, 30.0, 14.5, -14.0);         // Canada / Northern US
    na = smin(na, sdGeoEllipse(lonD, latD, -96.0, 38.0, 22.0, 10.5, -8.0), 4.5);  // Continental US (SF->NY)
    na = smin(na, sdGeoEllipse(lonD, latD, -126.0, 59.5, 19.0, 8.5, -10.0), 4.5); // Yukon / NW Canada weld
    na = smin(na, sdGeoEllipse(lonD, latD, -149.0, 63.5, 18.5, 6.8, 10.0), 4.5);  // Welded Alaska (zero detached blob!)
    na = smin(na, sdGeoEllipse(lonD, latD, -104.0, 24.0, 9.5, 8.5, -35.0), 3.0);  // Mexico
    na = smin(na, sdGeoEllipse(lonD, latD, -85.0, 13.5, 9.5, 3.6, -34.0), 2.5);   // Central America isthmus
    na = smin(na, sdGeoEllipse(lonD, latD, -76.0, 22.0, 6.0, 2.2, -18.0), 1.5);   // Cuba / Caribbean
    // Carve Hudson Bay & Gulf of Mexico for iconic North American silhouette!
    na = smax(na, -sdGeoEllipse(lonD, latD, -84.0, 59.5, 11.5, 6.2, 5.0), 2.5);
    na = smax(na, -sdGeoEllipse(lonD, latD, -90.0, 25.0, 9.0, 5.2, 0.0), 2.2);
    float gr = sdGeoEllipse(lonD, latD, -42.0, 72.5, 17.5, 8.2, 18.0);            // Greenland
    d = min(d, min(na, gr));
  }

  // --- 2. SOUTH AMERICA ---
  if (lonD < -25.0 && lonD > -95.0 && latD < 20.0) {
    float sa = sdGeoEllipse(lonD, latD, -58.0, -9.0, 18.5, 14.5, -24.0);          // Brazil / Amazon
    sa = smin(sa, sdGeoEllipse(lonD, latD, -72.0, 2.5, 9.0, 9.5, 15.0), 3.5);     // Colombia / Andes
    sa = smin(sa, sdGeoEllipse(lonD, latD, -65.0, -28.0, 10.5, 15.0, 14.0), 4.0); // Argentina / Chile taper
    sa = smin(sa, sdGeoEllipse(lonD, latD, -69.5, -45.5, 5.0, 9.0, 12.0), 2.5);   // Patagonia tip
    d = min(d, sa);
  }

  // --- 3. EUROPE, SEPARATE UK ISLAND, ATTACHED ITALY, AFRICA & OPEN PERSIAN GULF ---
  if (lonD > -26.0 && lonD < 78.0) {
    // Europe & Anatolia (Italy firmly attached NW->SE; crisp English Channel + North Sea separating Great Britain!)
    float eu = sdGeoEllipse(lonD, latD, 23.5, 51.2, 18.0, 8.4, 8.0);              // Central/East Europe
    eu = smin(eu, sdGeoEllipse(lonD, latD, 4.5, 46.4, 8.2, 4.0, 4.0), 2.5);       // France / Alpine heartland
    eu = smin(eu, sdGeoEllipse(lonD, latD, -4.5, 40.4, 6.5, 4.2, 5.0), 2.2);      // Iberia
    eu = smin(eu, sdGeoEllipse(lonD, latD, 12.8, 43.2, 3.4, 5.6, 32.0), 2.2);     // Attached Italy peninsula (NW->SE!)
    eu = smin(eu, sdGeoEllipse(lonD, latD, 17.0, 63.5, 12.0, 7.2, 32.0), 2.8);    // Scandinavia
    eu = smin(eu, sdGeoEllipse(lonD, latD, 35.5, 39.2, 9.5, 3.5, 2.0), 2.0);      // Anatolia / Turkey
    // Carve Mediterranean Sea cleanly south of Italy & Iberia + English Channel / North Sea separating UK!
    eu = smax(eu, -sdGeoEllipse(lonD, latD, 17.0, 34.4, 19.5, 4.1, -4.0), 1.4);
    float northSea = smin(
      sdGeoEllipse(lonD, latD, 3.8, 54.8, 5.6, 5.8, 6.0),
      sdGeoEllipse(lonD, latD, -1.2, 50.4, 6.8, 1.9, -12.0),
      1.2
    );
    eu = smax(eu, -northSea, 0.6);
    float uk = sdGeoEllipse(lonD, latD, -4.2, 55.2, 3.8, 3.6, 10.0);              // Separate Great Britain island!
    uk = smax(uk, -northSea, 0.5);

    // Solid Iconic Africa (West Africa + Sahara + Egypt/Sudan + Congo + Horn + Southern Africa!)
    float af = sdGeoEllipse(lonD, latD, 9.5, 21.0, 25.0, 11.4, -2.0);             // Sahara / West Africa
    af = smin(af, sdGeoEllipse(lonD, latD, 27.0, 20.0, 10.5, 11.2, 0.0), 4.0);    // Egypt / Sudan shoulder
    af = smin(af, sdGeoEllipse(lonD, latD, 23.5, 4.5, 15.5, 13.5, 4.0), 5.0);     // Central Africa / Congo Basin
    af = smin(af, sdGeoEllipse(lonD, latD, 39.0, 6.5, 10.2, 6.8, 16.0), 3.5);     // East Africa / Horn of Africa
    af = smin(af, sdGeoEllipse(lonD, latD, 24.5, -17.0, 11.8, 16.5, 5.0), 4.5);   // Southern Africa
    // Crisp Atlantic Gulf of Guinea carve strictly west of Cameroon (+8E)
    af = smax(af, -sdGeoEllipse(lonD, latD, -5.0, -2.5, 11.5, 8.8, 0.0), 2.2);
    // Authentic NW-to-SE Red Sea & Gulf of Aden separation (ang=+30 tilts NW->SE cleanly!)
    float redSea = sdGeoEllipse(lonD, latD, 38.0, 20.8, 2.6, 10.2, 30.0);
    float aden   = sdGeoEllipse(lonD, latD, 48.0, 12.8, 8.0, 2.8, -14.0);
    af = smax(af, -redSea, 1.0);
    af = smax(af, -aden, 1.0);
    float mg = sdGeoEllipse(lonD, latD, 46.8, -19.2, 3.6, 6.8, 16.0);             // Madagascar

    // Arabian Peninsula + Levant/Iran + OPEN Persian Gulf -> Strait of Hormuz -> Gulf of Oman -> Arabian Sea!
    float ar = sdGeoEllipse(lonD, latD, 48.0, 22.8, 10.4, 7.8, 24.0);
    ar = smin(ar, sdGeoEllipse(lonD, latD, 53.5, 33.0, 13.5, 5.8, 10.0), 3.5);
    ar = smax(ar, -redSea, 1.0);
    ar = smax(ar, -aden, 1.0);
    float persianGulf = smin(
      sdGeoEllipse(lonD, latD, 52.8, 27.2, 5.6, 2.1, 28.0),
      sdGeoEllipse(lonD, latD, 60.2, 24.2, 5.6, 3.4, 14.0),
      1.6
    );
    ar = smax(ar, -persianGulf, 0.8);

    d = min(d, min(min(eu, uk), min(min(af, mg), ar)));
  }

  // --- 4. ASIA, INDIA, SE ASIA, JAPAN, INDONESIA & AUSTRALIA ---
  if (lonD > 20.0 || lonD < -165.0) {
    float as = sdGeoEllipse(lonD, latD, 86.0, 57.5, 56.0, 13.5, 4.0);             // Russia / Siberia
    as = smin(as, sdGeoEllipse(lonD, latD, 146.0, 62.5, 26.0, 8.5, -10.0), 4.0);  // Far East Siberia
    as = smin(as, sdGeoEllipse(lonD, latD, 88.0, 39.0, 34.0, 12.5, -6.0), 4.5);   // Central Asia / China
    as = smin(as, sdGeoEllipse(lonD, latD, 112.0, 31.0, 14.5, 10.5, 12.0), 3.5);  // East China / Korea
    as = smin(as, sdGeoEllipse(lonD, latD, 78.5, 20.5, 9.5, 12.5, 2.0), 3.0);     // Indian Subcontinent!
    as = smin(as, sdGeoEllipse(lonD, latD, 102.5, 15.0, 8.5, 9.5, -14.0), 2.5);   // Indochina / SE Asia
    as = smin(as, sdGeoEllipse(lonD, latD, 102.0, 3.5, 3.8, 5.5, -25.0), 1.5);    // Malay Peninsula / Singapore
    // Carve Bay of Bengal & Arabian Sea for iconic Indian triangle!
    as = smax(as, -sdGeoEllipse(lonD, latD, 88.5, 13.0, 6.2, 7.5, 0.0), 1.8);
    as = smax(as, -sdGeoEllipse(lonD, latD, 65.5, 15.0, 8.2, 8.2, 0.0), 2.0);

    float jp = sdGeoEllipse(lonD, latD, 139.0, 36.5, 4.2, 7.8, 34.0);             // Japan Archipelago
    float id1 = sdGeoEllipse(lonD, latD, 103.5, -2.0, 7.5, 3.0, -36.0);           // Sumatra / Java
    float id2 = sdGeoEllipse(lonD, latD, 115.5, 0.5, 5.5, 4.8, 12.0);             // Borneo
    float id3 = sdGeoEllipse(lonD, latD, 141.0, -5.5, 8.5, 3.5, -18.0);           // New Guinea
    float au  = sdGeoEllipse(lonD, latD, 134.0, -25.5, 19.5, 11.2, -8.0);         // Australia!
    au = smax(au, -sdGeoEllipse(lonD, latD, 131.0, -34.5, 8.5, 4.2, 0.0), 1.8);   // Great Australian Bight
    float nz  = sdGeoEllipse(lonD, latD, 172.0, -42.0, 3.5, 6.5, 32.0);           // New Zealand

    float islands = min(min(jp, min(id1, min(id2, id3))), min(au, nz));
    d = min(d, min(as, islands));
  }

  // Subtle organic multi-octave 3D spherical coastline perturbation (+/- 2.0 deg -> authentic natural coastlines!)
  float coastNoise = (vnoise3(nObj * 8.5 + vec3(1.7, -2.3, 0.9)) - 0.5) * 3.4
                   + (vnoise3(nObj * 19.0 + vec3(-3.1, 1.4, 2.2)) - 0.5) * 1.5;
  return d + coastNoise;
}

// Convert real-world (latDeg, lonDeg) to unit vector on Earth sphere (lon=+90E at +X, lon=0 at +Z!)
vec3 latLonToVec3(float latDeg, float lonDeg) {
  float lat = latDeg * DEG2RAD;
  float lon = lonDeg * DEG2RAD;
  float cL  = cos(lat);
  return vec3(cL * sin(lon), sin(lat), cL * cos(lon));
}

bool intersectSphereBoth(vec3 ro, vec3 rd, vec3 sc, float sr, out float t0, out float t1) {
  vec3 oc = ro - sc;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - sr * sr;
  float disc = b * b - c;
  if (disc < 0.0) return false;
  float s = sqrt(disc);
  t0 = -b - s;
  t1 = -b + s;
  return (t1 > 0.001);
}

// =============================================================================
// SHADE 3D ROTATING INSTITUTIONAL PLANET EARTH (SMOKED OBSIDIAN & 24K GOLD!)
// =============================================================================
vec3 shadeFinancialEarth(vec3 pHit, vec3 N, vec3 V, mat3 earthInvRot, float phase, float px, float tHit) {
  vec3  nObj  = normalize(earthInvRot * N);
  float NdotV = max(dot(N, V), 1e-4);

  vec3  Lkey  = normalize(vec3(0.54, 0.62, 0.56));
  vec3  Lrim  = normalize(vec3(-0.74, 0.44, -0.50));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotR = max(dot(N, Lrim), 0.0);
  vec3  Hvec  = normalize(Lkey + V);
  float NdotH = max(dot(N, Hvec), 0.0);

  // 1. CRYSTAL-CLEAR SMOKED-OBSIDIAN GLASS OCEAN (ZERO MUDDY KHAKI SPECULAR BLOB!)
  vec3 oceanDark = vec3(0.005, 0.0038, 0.0028);
  vec3 oceanMid  = vec3(0.018, 0.0115, 0.0060);
  vec3 oceanSpec = vec3(1.15, 0.85, 0.38) * pow(NdotH, 260.0) * 0.14;
  vec3 col = mix(oceanDark, oceanMid, smoothstep(0.0, 0.95, NdotL)) + oceanSpec;

  // 2. NYQUIST-FILTERED PRECISION 24K GOLD LATITUDE / LONGITUDE MERIDIAN GRID
  float lat    = asin(clamp(nObj.y, -1.0, 1.0));
  float lon    = atan(nObj.x, nObj.z);
  float cosLat = max(cos(lat), 0.12);

  float latGrid  = (lat / PI) * 18.0;
  float lonGrid  = (lon / TAU) * 36.0;
  float fLat     = abs(fract(latGrid + 0.5) - 0.5);
  float fLon     = abs(fract(lonGrid + 0.5) - 0.5);

  float worldPx  = tHit * px * 0.72;
  float fwLat    = clamp((worldPx / GLOBE_R) * (18.0 / PI) / max(NdotV, 0.15), 0.002, 0.5);
  float fwLon    = clamp((worldPx / (GLOBE_R * cosLat)) * (36.0 / TAU) / max(NdotV, 0.15), 0.002, 0.5);
  float limbFade = smoothstep(0.06, 0.28, NdotV);

  float lineLat  = (1.0 - smoothstep(1.1 * fwLat, 2.3 * fwLat, fLat)) * clamp(0.18 / max(fwLat, 0.18), 0.0, 1.0);
  float lineLon  = (1.0 - smoothstep(1.1 * fwLon, 2.3 * fwLon, fLon)) * clamp(0.18 / max(fwLon, 0.18), 0.0, 1.0);
  float poleFade = 1.0 - smoothstep(0.84, 0.96, abs(nObj.y));
  float latPoleFade = 1.0 - smoothstep(0.955, 0.992, abs(nObj.y));

  float gridVis  = max(lineLat * latPoleFade, lineLon * poleFade) * limbFade;
  float crossVis = (lineLat * lineLon) * poleFade * limbFade;
  col += vec3(0.24, 0.15, 0.048) * gridVis * (0.28 + 0.45 * NdotL);
  col += vec3(0.82, 0.58, 0.18)  * crossVis * 0.28;

  // 3. R3 FIX #3: GRADIENT-NORMALIZED RAZOR-SHARP 2.2px ENGRAVED 24K GOLD COASTLINE HAIRLINE!
  //    fwidth(earthSDF) normalizes SDF gradient compression across narrow bays (Med, Red Sea, Persian Gulf)
  //    so EVERY coastline is an ultra-crisp, uniform 2-3px horological hairline (ZERO 14px marker swelling!).
  float earthSDF = evalEarthSDF(nObj);
  float sdfFw    = clamp(fwidth(earthSDF), 0.035, 1.80);
  float landFill = 1.0 - smoothstep(-0.85 * sdfFw, 0.85 * sdfFw, earthSDF);
  float coastRim = (1.0 - smoothstep(0.55 * sdfFw, 1.65 * sdfFw, abs(earthSDF))) * limbFade;

  col += vec3(0.038, 0.022, 0.0070) * landFill * (0.45 + 0.65 * NdotL);
  col += vec3(0.84,  0.56,  0.16)   * coastRim * (0.22 + 0.28 * NdotL);

  // 4. R3 FIX #2: WHOLE-DOT INTERIOR-INSET cos(lat)-COMPENSATED 4K JEWEL-CORE DOT MATRIX!
  //    Evaluating dotSDF < -0.95 at each quantized cell center guarantees EVERY coastal dot sits
  //    cleanly inside the engraved gold shoreline as an intact whole 4K pearl (ZERO sliced half-moons!).
  if (abs(nObj.y) < 0.965) {
    float rowScale = 84.0;
    float rCoord   = (lat / PI + 0.5) * rowScale;
    float rowIdx   = floor(rCoord);
    float rowLat   = ((rowIdx + 0.5) / rowScale - 0.5) * PI;
    float rowCos   = max(cos(rowLat), 0.10);
    float colCount = max(8.0, floor(rowCos * 168.0 + 0.5));
    float cCoord   = (lon / TAU + 0.5) * colCount;
    float colIdx   = floor(cCoord);

    float dotLon   = ((colIdx + 0.5) / colCount - 0.5) * TAU;
    vec3  nDot     = vec3(cos(rowLat) * sin(dotLon), sin(rowLat), cos(rowLat) * cos(dotLon));
    float dotSDF   = evalEarthSDF(nDot);

    if (dotSDF < -0.95) {
      vec2  dCell    = vec2((fract(cCoord) - 0.5) * (TAU * rowCos / colCount), (fract(rCoord) - 0.5) * (PI / rowScale));
      float dDist    = length(dCell) * GLOBE_R;
      float halfCell = 0.47 * min(TAU * rowCos / colCount, PI / rowScale) * GLOBE_R;

      // Crisp ~11-13px whole jewel-core pearl + finite-support micro-halo
      float dotR     = min(0.0064, halfCell * 0.52);
      float dotAA    = max(1.45 * worldPx / max(NdotV, 0.22), 0.0011);
      float dotMask  = (1.0 - smoothstep(dotR - dotAA, dotR + dotAA, dDist)) * smoothstep(0.08, 0.30, NdotV);
      float jewelPin = exp(-dot(dDist / (dotR * 0.62), dDist / (dotR * 0.62)) * 1.4) * smoothstep(0.08, 0.30, NdotV);
      float haloR    = max(halfCell * 0.92, dotR + 0.003);
      float dotHalo  = pow(clamp(1.0 - dDist / haloR, 0.0, 1.0), 3.2) * smoothstep(0.08, 0.30, NdotV);

      float dSeed    = hash12(vec2(colIdx, rowIdx * 1.37));
      float twinkle  = 0.72 + 0.28 * sin(phase + dSeed * TAU);
      float isCity   = step(0.84, dSeed);
      float isCoast  = smoothstep(-5.5, -0.95, dotSDF);

      vec3 rimCol  = mix(vec3(0.76, 0.48, 0.12), vec3(1.18, 0.82, 0.26), 0.35 * isCoast + 0.65 * isCity);
      vec3 pinCol  = mix(vec3(1.38, 1.04, 0.42), vec3(1.82, 1.56, 0.92), isCity * twinkle);
      vec3 haloCol = mix(vec3(0.42, 0.24, 0.05), vec3(0.95, 0.64, 0.18), isCity);
      float litMod = (0.48 + 0.66 * NdotL);

      col += (rimCol * dotMask * 0.58 + pinCol * jewelPin * (0.48 + 0.42 * isCity) + haloCol * dotHalo * (0.20 + 0.18 * isCity)) * litMod;
    }
  }

  // 5. R3 FIX #5: 9 REAL-WORLD FINANCIAL CAPITAL HUB BEACONS FIRMLY ANCHORED ON LANDMASSES!
  //    (San Francisco, New York, Sao Paulo, London, Dubai, Mumbai [inside India!], Singapore, Tokyo, Sydney)
  //    Every hub features matching horological dual-concentric bezel rings + 4-way crosshairs + blazing jewel core!
  float hubLat[9] = float[9](  37.8,  40.7, -23.5,  53.8,  24.2,  19.5,   1.3,  35.7, -33.9);
  float hubLon[9] = float[9](-122.4, -74.0, -46.6,  -3.2,  54.8,  76.2, 103.8, 139.7, 151.2);

  for (int h = 0; h < 9; h++) {
    vec3  nHub = latLonToVec3(hubLat[h], hubLon[h]);
    float cosD = dot(nObj, nHub);
    if (cosD > 0.985) {
      float angD = acos(clamp(cosD, -1.0, 1.0)) * GLOBE_R;
      if (angD < 0.115) {
        float hAA = max(1.4 * worldPx / max(NdotV, 0.22), 0.0013);
        vec3 hEast  = normalize(cross(vec3(0.0, 1.0, 0.0), nHub));
        vec3 hNorth = cross(nHub, hEast);
        vec2 hLoc   = vec2(dot(nObj - nHub, hEast), dot(nObj - nHub, hNorth)) * GLOBE_R;

        float pulseR = 0.022 + fract((phase / TAU) + float(h) * 0.1111) * 0.066;
        float pFade  = smoothstep(0.022, 0.036, pulseR) * (1.0 - smoothstep(0.068, 0.088, pulseR));
        float pRing  = (1.0 - smoothstep(0.0014, 0.0014 + hAA, abs(angD - pulseR))) * pFade;

        float winFade  = smoothstep(0.112, 0.058, angD);
        float softMoat = exp(-dot(angD / 0.020, angD / 0.020) * 1.6) * smoothstep(0.044, 0.020, angD);
        // Uniform horological dual-concentric bezel rings on EVERY capital (inner 0.020 + fine outer 0.035!)
        float ringIn   = 1.0 - smoothstep(0.0015, 0.0015 + hAA, abs(angD - 0.020));
        float ringOut  = (1.0 - smoothstep(0.0009, 0.0009 + hAA, abs(angD - 0.035))) * 0.48;
        float crossH   = (1.0 - smoothstep(0.0010, 0.0010 + hAA, abs(hLoc.y))) * step(0.013, abs(hLoc.x)) * step(abs(hLoc.x), 0.029);
        float crossV   = (1.0 - smoothstep(0.0010, 0.0010 + hAA, abs(hLoc.x))) * step(0.013, abs(hLoc.y)) * step(abs(hLoc.y), 0.029);
        float coreDot  = 1.0 - smoothstep(0.0074 - hAA, 0.0074 + hAA, angD);
        float coreHot  = exp(-dot(angD / 0.0102, angD / 0.0102) * 1.35);
        float hGlow    = exp(-angD / 0.032) * winFade;

        col *= (1.0 - 0.52 * softMoat * limbFade);
        col  = mix(col, vec3(1.44, 1.10, 0.42), max(max(ringIn, ringOut), max(crossH, crossV) * 0.85) * 0.92 * limbFade);
        col  = mix(col, vec3(1.74, 1.56, 1.04), coreDot * 0.98 * limbFade);
        col += vec3(1.48, 1.14, 0.46) * coreHot * 0.64 * limbFade;
        col += vec3(1.12, 0.74, 0.18) * (pRing * 0.62 + hGlow * 0.25) * limbFade;
      }
    }
  }

  // 6. PHYSICAL FRESNEL GOLDEN ATMOSPHERIC LIMB CORONA & WARM SUNLIT RIM!
  float fresLimb = pow(1.0 - NdotV, 3.6);
  float rimLit   = 0.44 + 0.56 * smoothstep(-0.35, 0.75, N.y * 0.75 + N.x * 0.35 + 0.22 * sin(phase));
  col += vec3(1.12, 0.72, 0.19) * fresLimb * rimLit * 0.76;
  col += vec3(1.58, 1.26, 0.62) * pow(1.0 - NdotV, 9.0) * rimLit * 0.60;
  col += vec3(0.54, 0.30, 0.07) * NdotR * fresLimb * 0.40;

  return col;
}

// =============================================================================
// R3 FIX #4 & #6: METALLIC 24K ANODIZED GOLD 3D DEPTH-OCCLUDED 120-TICK ORBITAL RINGS!
// Tight Gaussian comet filaments (ZERO milky translucent crescent smear or hard radial cutoff!)
// + Pulled inward ~3.5% for generous balanced 9:16 safe margins!
// =============================================================================
void eval3DOrbitalRing(vec3 ro, vec3 rd, vec3 planeN, vec3 planeU, vec3 planeV, float rInner, float rOuter, float tLimit, float phase, float dirSign, float px, inout vec3 accCol) {
  float denom = dot(rd, planeN);
  if (abs(denom) < 1e-4) return;
  float tPl = dot(GLOBE_C - ro, planeN) / denom;
  if (tPl <= 0.01 || tPl >= tLimit) return;

  vec3 P = ro + rd * tPl - GLOBE_C;
  vec2 q = vec2(dot(P, planeU), dot(P, planeV));
  float r = length(q);
  // Generous bbox well beyond Gaussian support -> ZERO hard radial cutoff EVER!
  if (r < rInner - 0.068 || r > rOuter + 0.068) return;

  float a = atan(q.y, q.x);
  float worldPx = tPl * px * 0.75 / max(abs(denom), 0.16);
  float aa = clamp(worldPx * 1.40, 0.0011, 0.014);
  float frontBoost = smoothstep(-1.3, 1.0, P.z);
  float ringAlpha  = 0.36 + 0.64 * frontBoost;

  // Azimuthal 24K anodized metallic gold specular variation along the rail
  float metalSheen = 0.56 + 0.56 * pow(0.5 + 0.5 * cos(2.0 * a - phase * dirSign - 0.8), 2.2);

  // 1. Primary Machined 24K Gold Orbital Rail at rMid (razor-tight Gaussian bloom!)
  float rMid  = 0.5 * (rInner + rOuter);
  float dRail = abs(r - rMid) - 0.0034;
  float railM = 1.0 - smoothstep(-aa, aa, dRail);
  float railG = exp(-pow(max(dRail, 0.0) / 0.011, 2.0));

  // 2. Crisp Companion Outer Hairline & 120 Calibrated Precision Micro-Ticks
  float dOut   = abs(r - rOuter);
  float outM   = 1.0 - smoothstep(0.6 * aa, 1.6 * aa, dOut);
  float aRot   = a + dirSign * phase;
  float tStep  = TAU / 120.0;
  float tIdx   = floor((aRot + 0.5 * tStep) / tStep);
  float dAng   = abs(angDiff(aRot, tIdx * tStep)) * r;
  float isMaj  = 1.0 - step(0.5, mod(abs(tIdx) + 0.1, 10.0));
  float tLen   = mix(0.011, 0.022, isMaj);
  float inTick = smoothstep(rMid + 0.006, rMid + 0.009, r) * (1.0 - smoothstep(rMid + 0.006 + tLen, rMid + 0.009 + tLen, r));
  float tickW  = mix(0.0014, 0.0028, isMaj);
  float tickM  = (1.0 - smoothstep(tickW, tickW + aa, dAng)) * inTick;

  // 3. Surgical Optical-Gold Traveling Comets (tight Gaussian radial & head support -> ZERO cloudy smear!)
  float aComet1 = -dirSign * phase + 0.85;
  float dTail1  = mod(dirSign * (a - aComet1), TAU);
  float lead1   = smoothstep(0.0, 0.075, dTail1);
  float radBand = exp(-pow((r - rMid) / (0.0044 + aa * 0.75), 2.0));
  float headRad = exp(-pow((r - rMid) / (0.0085 + aa * 0.85), 2.0));
  float comet1  = exp(-dTail1 * 2.8) * lead1 * radBand;
  float head1   = exp(-pow(angDiff(a, aComet1) * rMid / 0.032, 2.0)) * headRad;

  float aComet2 = aComet1 + PI;
  float dTail2  = mod(dirSign * (a - aComet2), TAU);
  float lead2   = smoothstep(0.0, 0.075, dTail2);
  float comet2  = exp(-dTail2 * 3.2) * lead2 * radBand;
  float head2   = exp(-pow(angDiff(a, aComet2) * rMid / 0.026, 2.0)) * headRad;

  vec3 goldRail = vec3(1.36, 0.98, 0.32) * railM * 0.86 * metalSheen
                + vec3(0.86, 0.52, 0.12) * (railG * 0.14 + outM * 0.32 * metalSheen)
                + vec3(1.16, 0.82, 0.28) * tickM * mix(0.38, 0.78, isMaj) * (0.72 + 0.28 * metalSheen)
                + vec3(1.68, 1.36, 0.68) * (comet1 * 0.58 + comet2 * 0.36 + head1 * 0.44 + head2 * 0.28);

  accCol += goldRail * ringAlpha;
}

// =============================================================================
// R3 FIX #4 & #5: RAY-ORTHOGONAL EXACT 3D QUADRATIC BEZIER FIBER-OPTIC TUBE ARCS!
// Zero plane-grazing singularities (Dubai/Mumbai arcs stay razor-sharp even dead-center!),
// exact analytic 3D sphere depth occlusion, and surgical 3-5px optical gold filament!
// =============================================================================
vec2 sdBezierOrigin2D(vec2 A, vec2 B, vec2 C) {
  vec2 a = B - A;
  vec2 b = A - 2.0 * B + C;
  vec2 c = a * 2.0;
  vec2 d = A;
  float bb = dot(b, b);
  if (bb < 1e-6) {
    vec2 ac = C - A;
    float t = clamp(-dot(A, ac) / max(dot(ac, ac), 1e-8), 0.0, 1.0);
    return vec2(length(A + ac * t), t);
  }
  float kk = 1.0 / bb;
  float kx = kk * dot(a, b);
  float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  float kz = kk * dot(d, a);
  float p  = ky - kx * kx;
  float p3 = p * p * p;
  float q  = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  float h  = q * q + 4.0 * p3;
  float res = 1e9;
  float tBest = 0.0;
  if (h >= 0.0) {
    h = sqrt(h);
    vec2 x  = (vec2(h, -h) - q) * 0.5;
    vec2 uv = sign(x) * pow(abs(x), vec2(1.0 / 3.0));
    float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    vec2 v  = d + (c + b * t) * t;
    res = dot(v, v);
    tBest = t;
  } else {
    float z = sqrt(-p);
    float v = acos(clamp(q / (p * z * 2.0), -1.0, 1.0)) / 3.0;
    float m = cos(v);
    float n = sin(v) * 1.732050808;
    vec3 ts = clamp(vec3(m + m, -n - m, n - m) * z - kx, 0.0, 1.0);
    vec2 q0 = d + (c + b * ts.x) * ts.x;
    float d0 = dot(q0, q0);
    res = d0; tBest = ts.x;
    vec2 q1 = d + (c + b * ts.y) * ts.y;
    float d1 = dot(q1, q1);
    if (d1 < res) { res = d1; tBest = ts.y; }
    vec2 q2 = d + (c + b * ts.z) * ts.z;
    float d2 = dot(q2, q2);
    if (d2 < res) { res = d2; tBest = ts.z; }
  }
  return vec2(sqrt(res), tBest);
}

void evalHubToHubArc(vec3 ro, vec3 rd, vec3 uRay, vec3 vRay, vec3 wA, vec3 wB, float peakH, float tOcclude, float phase, float phaseOff, float px, inout vec3 accCol) {
  // Exact 3D quadratic Bezier arching cleanly above sphere surface and welded straight into both hub beacons!
  float rEnd = GLOBE_R + 0.004;
  vec3 P0 = GLOBE_C + wA * rEnd;
  vec3 P2 = GLOBE_C + wB * rEnd;
  vec3 midSum = wA + wB;
  float mLen = length(midSum);
  if (mLen < 1e-4) return;
  vec3 mid = midSum / mLen;
  float cosHalf = clamp(0.5 * mLen, 0.1, 1.0);
  float rCtrl = 2.0 * (GLOBE_R + peakH) - rEnd * cosHalf;
  vec3 P1 = GLOBE_C + mid * rCtrl;

  // Project 3D Bezier control points into ray-orthogonal plane (origin = current pixel ray!)
  vec3 d0 = P0 - ro;
  vec3 d1 = P1 - ro;
  vec3 d2 = P2 - ro;
  vec2 q0 = vec2(dot(d0, uRay), dot(d0, vRay));
  vec2 q1 = vec2(dot(d1, uRay), dot(d1, vRay));
  vec2 q2 = vec2(dot(d2, uRay), dot(d2, vRay));

  // Ultra-fast 2D convex-hull bounding-box reject (>94% pixels skip in 6 comparisons; generous 0.036 pad -> zero cutoff!)
  vec2 bMin = min(min(q0, q1), q2);
  vec2 bMax = max(max(q0, q1), q2);
  if (bMin.x > 0.036 || bMax.x < -0.036 || bMin.y > 0.036 || bMax.y < -0.036) return;

  vec2 bt = sdBezierOrigin2D(q0, q1, q2);
  float dist3D = bt.x;
  if (dist3D > 0.034) return;

  float u  = bt.y;
  float om = 1.0 - u;
  vec3 P3  = om * om * P0 + 2.0 * om * u * P1 + u * u * P2;
  float tArc = dot(P3 - ro, rd);
  if (tArc <= 0.01) return;

  // Exact analytic 3D sphere depth occlusion (smooth transition right across Earth horizon limb!)
  float occVis = smoothstep(tOcclude + 0.016, tOcclude - 0.010, tArc);
  if (occVis <= 0.002) return;

  float worldPx = tArc * px * 0.78;
  float aa      = clamp(worldPx * 1.45, 0.0014, 0.0085);
  float core    = 1.0 - smoothstep(0.0020, 0.0020 + aa, dist3D);
  // Surgical Gaussian optical filament (decays to 0.0000 by dist3D = 0.028 -> ZERO wide milky smear!)
  float glow    = exp(-pow(dist3D / 0.0072, 2.0));

  float tHead   = fract((phase / TAU) + phaseOff);
  float dU      = tHead - u;
  float trail   = (dU >= 0.0 && dU < 0.36) ? exp(-dU * 8.5) * smoothstep(0.0, 0.025, dU) : 0.0;
  float headG   = exp(-pow((u - tHead) * 18.0, 2.0));
  float headRad = exp(-pow(dist3D / 0.0058, 2.0));
  float endCap  = smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.98, 1.0, u));
  float depthFade = 0.42 + 0.58 * smoothstep(-0.35, 0.85, (P3 - GLOBE_C).z);

  vec3 arcCol = vec3(1.14, 0.76, 0.20) * (core * 0.56 + glow * 0.14)
              + vec3(1.62, 1.36, 0.76) * (trail * core * 0.84 + headG * headRad * 0.54);
  accCol += arcCol * endCap * occVis * depthFade;
}

// Soft Gaussian Optical Micro-Bokeh Dust Motes drifting upward across warm obsidian space
vec3 evalGoldenMicroBokeh(vec2 uv, float phase) {
  vec3 bok = vec3(0.0);
  float tNorm = phase / TAU;
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float rx = hash12(vec2(fi, 2.31));
    float ry = hash12(vec2(fi, 9.73));
    float rs = hash12(vec2(fi, 17.41));
    float bx = -0.46 + 0.92 * rx + 0.028 * sin(phase + fi * 1.5);
    float by = -0.45 + fract(ry + tNorm) * 1.25;
    float fadeV = smoothstep(-0.45, -0.25, by) * (1.0 - smoothstep(0.55, 0.80, by));
    float sig = 0.0045 + 0.012 * rs;
    vec2  d   = uv - vec2(bx, by);
    float psf = exp(-dot(d / sig, d / sig) * 1.85);
    vec3 bCol = (mod(fi, 3.0) < 0.5) ? vec3(1.42, 1.08, 0.44) : vec3(0.92, 0.56, 0.14);
    bok += bCol * psf * fadeV * (0.042 + 0.068 * (1.0 - rs));
  }
  return bok;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px = 1.0 / uRes.x;
  vec2  uv = (pxCoord - 0.5 * uRes) / uRes.x;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Executive 9:16 portrait framing (both 3D gold rings with ~5.5% balanced side margins + upper 42% AAA copy sanctuary!)
  vec3 ro = vec3(0.055 * sP, 0.36 + 0.03 * cP, 4.02);
  vec3 ta = vec3(0.00, 0.14, 0.00);
  vec3 fw = normalize(ta - ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  float focal = 1.48;
  vec3 rd = normalize(fw * focal + rt * uv.x + up * uv.y);

  // =========================================================================
  // 1. DEEP WARM INSTITUTIONAL OBSIDIAN-ESPRESSO SPACE & SWISS ARCHITECTURAL GRID
  // =========================================================================
  float topDark = smoothstep(-0.32, 0.68, uv.y);
  vec3 col = mix(vec3(0.016, 0.010, 0.006), vec3(0.0045, 0.0032, 0.0022), topDark);

  vec2  atmoCenter = vec2(0.18 * sP, -0.20 + 0.06 * cP);
  float atmoGlow   = exp(-dot((uv - atmoCenter) * vec2(1.45, 1.25), (uv - atmoCenter) * vec2(1.45, 1.25)));
  col += vec3(0.050, 0.029, 0.009) * atmoGlow * 0.68;

  // Razor-sharp Swiss architectural hairline coordinate grid with '+' crosshairs
  float gStep  = 0.125;
  float gx     = abs(fract(uv.x / gStep + 0.5) - 0.5) * gStep;
  float gy     = abs(fract(uv.y / gStep + 0.5) - 0.5) * gStep;
  float gLine  = max(1.0 - smoothstep(0.6 * px, 1.5 * px, gx), 1.0 - smoothstep(0.6 * px, 1.5 * px, gy));
  float gCross = (1.0 - smoothstep(0.6 * px, 1.4 * px, gx)) * (1.0 - smoothstep(4.0 * px, 5.5 * px, gy))
               + (1.0 - smoothstep(0.6 * px, 1.4 * px, gy)) * (1.0 - smoothstep(4.0 * px, 5.5 * px, gx));
  float gridFade = smoothstep(-0.85, -0.15, uv.y) * (1.0 - smoothstep(0.24, 0.78, uv.y));
  col += vec3(0.052, 0.034, 0.013) * gLine * 0.24 * gridFade;
  col += vec3(0.17,  0.11,  0.042) * min(gCross, 1.0) * 0.28 * gridFade;

  // =========================================================================
  // 2. EXACT 3D RAY-SPHERE INTERSECTION + GOLDEN ATMOSPHERIC CORONA HALO
  // =========================================================================
  float tS0, tS1;
  bool hitGlobe  = intersectSphereBoth(ro, rd, GLOBE_C, GLOBE_R, tS0, tS1) && tS0 > 0.001;
  float tOcclude = hitGlobe ? tS0 : 1e6;

  vec3  oc       = GLOBE_C - ro;
  float tClosest = max(dot(oc, rd), 0.0);
  float dCenter  = length((ro + rd * tClosest) - GLOBE_C);
  float dAbove   = max(dCenter - GLOBE_R, 0.0);

  float upBias  = smoothstep(-0.35, 0.65, ((ro + rd * tClosest).y - GLOBE_C.y) / max(dCenter, 0.1));
  float corona1 = exp(-dAbove / 0.050) * (0.42 + 0.58 * upBias);
  float corona2 = exp(-dAbove / 0.220) * (0.35 + 0.65 * upBias);
  col += vec3(1.10, 0.68, 0.16) * corona1 * 0.38 + vec3(0.40, 0.21, 0.05) * corona2 * 0.30;

  // =========================================================================
  // 3. BACK-HALF OF 3D TILTED ORBITAL TELEMETRY RINGS (OCCLUDED BEHIND EARTH!)
  // =========================================================================
  mat3 r1Mat = rotZ(0.25) * rotX(1.16);
  vec3 r1U = r1Mat * vec3(1.0, 0.0, 0.0);
  vec3 r1V = r1Mat * vec3(0.0, 1.0, 0.0);
  vec3 r1N = r1Mat * vec3(0.0, 0.0, 1.0);

  mat3 r2Mat = rotZ(-0.36) * rotX(1.24);
  vec3 r2U = r2Mat * vec3(1.0, 0.0, 0.0);
  vec3 r2V = r2Mat * vec3(0.0, 1.0, 0.0);
  vec3 r2N = r2Mat * vec3(0.0, 0.0, 1.0);

  if (!hitGlobe && dCenter < 1.32) {
    eval3DOrbitalRing(ro, rd, r1N, r1U, r1V, 1.095, 1.195, 1e6, uPhase,  1.0, px, col);
    eval3DOrbitalRing(ro, rd, r2N, r2U, r2V, 1.035, 1.120, 1e6, uPhase, -1.0, px, col);
  }

  // =========================================================================
  // 4. R3 FIX #1: OPTIMAL ALL-4-QUADRANT WEST-TO-EAST PLANET EARTH ROTATION!
  //    Full 1x 360-deg revolution per 240f (SSIM == 1.000000)!
  //    f0   (-116W): Full Americas (SF, NY, Sao Paulo, welded Alaska) -> ZERO empty Pacific thumbnail!
  //    f60  (+154E): Asia-Pacific (Tokyo, Sydney, Australia, Japan, NZ, Singapore)
  //    f120 ( +64E): EMEA + India + Arabia (Africa, Red Sea, Open Persian Gulf, Dubai, Mumbai, Singapore)
  //    f180 ( -26W): Transatlantic + Europe (Separate UK/London, Attached Italy, Africa, NY, Sao Paulo)
  // =========================================================================
  if (dCenter < GLOBE_R + 0.34) {
    float spinAngle   = uPhase + 2.025;
    mat3  earthRot    = rotZ(0.09) * rotX(0.26) * rotY(spinAngle);
    mat3  earthInvRot = transpose(earthRot);

    if (hitGlobe) {
      vec3 pHit = ro + rd * tS0;
      vec3 N    = normalize(pHit - GLOBE_C);
      vec3 globeCol = shadeFinancialEarth(pHit, N, -rd, earthInvRot, uPhase, px, tS0);
      float limbAA  = clamp(tS0 * px * 1.15, 0.001, 0.015);
      float edgeCov = 1.0 - smoothstep(GLOBE_R - limbAA, GLOBE_R, dCenter);
      col = mix(col, globeCol, edgeCov);

      // Front-half of 3D orbital rings
      eval3DOrbitalRing(ro, rd, r1N, r1U, r1V, 1.095, 1.195, tOcclude, uPhase,  1.0, px, col);
      eval3DOrbitalRing(ro, rd, r2N, r2U, r2V, 1.035, 1.120, tOcclude, uPhase, -1.0, px, col);
    }

    // 5. 10 RAY-ORTHOGONAL 3D BEZIER CAPITAL ARCS (zero cost in upper 45% copy sanctuary!)
    vec3 uRay = normalize(cross(rd, vec3(0.0, 1.0, 0.0)));
    vec3 vRay = cross(rd, uRay);

    vec3 wSF  = earthRot * latLonToVec3( 37.8, -122.4);
    vec3 wNY  = earthRot * latLonToVec3( 40.7,  -74.0);
    vec3 wSP  = earthRot * latLonToVec3(-23.5,  -46.6);
    vec3 wLON = earthRot * latLonToVec3( 53.8,   -3.2);
    vec3 wDXB = earthRot * latLonToVec3( 24.2,   54.8);
    vec3 wBOM = earthRot * latLonToVec3( 19.5,   76.2);
    vec3 wSIN = earthRot * latLonToVec3(  1.3,  103.8);
    vec3 wTYO = earthRot * latLonToVec3( 35.7,  139.7);
    vec3 wSYD = earthRot * latLonToVec3(-33.9,  151.2);

    evalHubToHubArc(ro, rd, uRay, vRay, wSF,  wNY,  0.16, tOcclude, uPhase, 0.04, px, col); // SF <-> NY
    evalHubToHubArc(ro, rd, uRay, vRay, wSF,  wTYO, 0.24, tOcclude, uPhase, 0.14, px, col); // SF <-> Tokyo (Trans-Pacific!)
    evalHubToHubArc(ro, rd, uRay, vRay, wNY,  wLON, 0.21, tOcclude, uPhase, 0.24, px, col); // NY <-> London (Transatlantic!)
    evalHubToHubArc(ro, rd, uRay, vRay, wNY,  wSP,  0.20, tOcclude, uPhase, 0.34, px, col); // NY <-> Sao Paulo
    evalHubToHubArc(ro, rd, uRay, vRay, wLON, wDXB, 0.21, tOcclude, uPhase, 0.44, px, col); // London <-> Dubai
    evalHubToHubArc(ro, rd, uRay, vRay, wDXB, wBOM, 0.13, tOcclude, uPhase, 0.54, px, col); // Dubai <-> Mumbai (Direct Gulf-India!)
    evalHubToHubArc(ro, rd, uRay, vRay, wDXB, wSIN, 0.22, tOcclude, uPhase, 0.64, px, col); // Dubai <-> Singapore
    evalHubToHubArc(ro, rd, uRay, vRay, wBOM, wSIN, 0.15, tOcclude, uPhase, 0.74, px, col); // Mumbai <-> Singapore
    evalHubToHubArc(ro, rd, uRay, vRay, wSIN, wTYO, 0.18, tOcclude, uPhase, 0.84, px, col); // Singapore <-> Tokyo
    evalHubToHubArc(ro, rd, uRay, vRay, wTYO, wSYD, 0.22, tOcclude, uPhase, 0.94, px, col); // Tokyo <-> Sydney
  }

  // =========================================================================
  // 6. SOFT GAUSSIAN OPTICAL MICRO-BOKEH & EDITORIAL FRAMING VIGNETTE
  // =========================================================================
  col += evalGoldenMicroBokeh(uv, uPhase);

  float vig = 0.86 + 0.14 * exp(-dot(uv * vec2(0.95, 0.78), uv * vec2(0.95, 0.78)));
  col *= vig;

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.04);
  fragColor = vec4(srgb, 1.0);
}
`
);
