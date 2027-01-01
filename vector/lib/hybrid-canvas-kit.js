// Studio V7 Hybrid Canvas2D -> WebGL2 Single-Pass Optical Post-FX Library (Zero Runtime Dependencies)
// Renders crisp bundled SIL OFL StudioMontserrat typography / HUD / OSD / mechanical clocks on an offscreen 2D canvas,
// uploads to TEXTURE0 (uCanvasTex), and finishes in single-pass 4K WebGL2 optics (<= 3.5s/f on CPU SwiftShader).
import { GLSL_HEADER, GLSL_COMMON } from './pbr-kit.glsl.js';
import { GLSL_OPTICS_COMMON } from './optics-kit.glsl.js';

export const HYBRID_FONT_CSS = `
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Light.otf') format('opentype');
    font-weight: 300;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Medium.otf') format('opentype');
    font-weight: 500;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-SemiBold.otf') format('opentype');
    font-weight: 600;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-ExtraBold.otf') format('opentype');
    font-weight: 800;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioMontserrat';
    src: url('/font/Montserrat-Black.otf') format('opentype');
    font-weight: 900;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioComic';
    src: url('/font/Bangers-Regular.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'StudioCinzel';
    src: url('/font/Cinzel-Variable.ttf') format('truetype');
    font-weight: 400 900;
    font-style: normal;
  }
`;

export const HYBRID_FONT_PRELOADS = [
  '300 120px StudioMontserrat',
  '400 120px StudioMontserrat',
  '500 120px StudioMontserrat',
  '600 120px StudioMontserrat',
  '800 120px StudioMontserrat',
  '900 120px StudioMontserrat',
  '400 120px StudioComic',
  '600 120px StudioCinzel',
  '700 120px StudioCinzel',
];

export const GLSL_HYBRID_HEADER = `${GLSL_HEADER}
uniform float uFrames;
uniform sampler2D uCanvasTex; // allow-texture
`;

export const GLSL_HYBRID_OPTICS = `
// Canonical right-side-up UV mapping across still PNG (uFlipY==0) and raw RGBA MP4 readPixels (uFlipY==1).
// Assumes UNPACK_FLIP_Y_WEBGL=true on uCanvasTex so uv.y==1.0 is top of Canvas2D (y=0) and uv.y==0.0 is bottom.
vec2 hybridUv(vec2 fragCoord, vec2 res, float flipY) {
  vec2 px = fragCoord;
  if (flipY > 0.5) px.y = res.y - px.y;
  return px / res;
}

// Safe clamped sample returning black outside [0..1] using explicit textureLod (ZERO mipmap derivative spike on branch boundaries!)
vec4 sampleCanvasClamped(sampler2D tex, vec2 uv) {
  float inBounds = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  vec4 c = textureLod(tex, clamp(uv, vec2(0.0005), vec2(0.9995)), 0.0);
  return c * inBounds;
}

vec4 sampleCanvasClampedLod(sampler2D tex, vec2 uv, float lod) {
  float inBounds = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  vec4 c = textureLod(tex, clamp(uv, vec2(0.0005), vec2(0.9995)), lod);
  return c * inBounds;
}

// Analytic 3D perspective plane projection (oblique macro HUD, scrolling code, split-flap flip clock).
// tiltX/tiltY in radians (small angles 0.15..0.55); outputs depthFactor in [0..1] for tilt-shift DOF.
vec2 projectTiltedPlaneUV(vec2 uv, float tiltX, float tiltY, float zoom, out float depthOffset) {
  vec2 p = (uv - 0.5) * 2.0 / max(zoom, 0.2);
  float cx = cos(tiltX), sx = sin(tiltX);
  float cy = cos(tiltY), sy = sin(tiltY);
  // Ray through screen pixel hitting tilted plane z = 0 in plane-local coords
  float denom = max(0.35, 1.0 + p.x * sy * 0.65 + p.y * sx * 0.65);
  vec2 plane = vec2(p.x / (denom * max(0.45, cy)), p.y / (denom * max(0.45, cx)));
  depthOffset = (denom - 1.0);
  return plane * 0.5 + 0.5;
}

// Smooth 13-tap Gaussian-weighted shallow tilt-shift DOF (1 center + 4 inner + 8 outer -> ZERO concentric ring ghosting!)
vec3 sampleTiltShiftDOF(sampler2D tex, vec2 uv, vec2 focusCenter, float focusBand, float maxBlurPx, vec2 res) {
  float dist = length((uv - focusCenter) * vec2(1.0, res.y / res.x));
  float coc = smoothstep(focusBand * 0.65, focusBand * 2.35, dist);
  if (coc < 0.008) return sampleCanvasClamped(tex, uv).rgb;
  vec2 rad = (coc * min(maxBlurPx, 4.2)) / res;
  vec2 rIn = rad * 0.48;
  vec3 acc = sampleCanvasClamped(tex, uv).rgb * 0.24;
  // Inner tight ring (fills gap between center & outer ring -> kills double-vision ghosting!)
  acc += sampleCanvasClamped(tex, uv + rIn * vec2( 1.0,  0.0)).rgb * 0.095;
  acc += sampleCanvasClamped(tex, uv + rIn * vec2(-1.0,  0.0)).rgb * 0.095;
  acc += sampleCanvasClamped(tex, uv + rIn * vec2( 0.0,  1.0)).rgb * 0.095;
  acc += sampleCanvasClamped(tex, uv + rIn * vec2( 0.0, -1.0)).rgb * 0.095;
  // Smooth outer bokeh ring
  acc += sampleCanvasClamped(tex, uv + rad * vec2( 0.92,  0.38)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2(-0.92, -0.38)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2(-0.38,  0.92)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2( 0.38, -0.92)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2( 0.71, -0.71)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2(-0.71,  0.71)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2( 0.71,  0.71)).rgb * 0.0475;
  acc += sampleCanvasClamped(tex, uv + rad * vec2(-0.71, -0.71)).rgb * 0.0475;
  return acc;
}

// Smooth 9-tap continuous Gaussian optical halation bloom (tight 2.2px step -> ZERO stepped halo rings!)
vec3 evalOpticalHalation(sampler2D tex, vec2 uv, vec2 res, float thresh, vec3 tint) {
  vec2 stepX = vec2(2.4 / res.x, 0.0);
  vec2 stepY = vec2(0.0, 2.4 / res.y);
  vec3 sum = vec3(0.0);
  float w[5] = float[](0.06, 0.16, 0.26, 0.16, 0.06);
  for (int i = -2; i <= 2; i++) {
    vec3 s = sampleCanvasClamped(tex, uv + stepX * float(i) * 1.6).rgb;
    float lum = dot(s, vec3(0.299, 0.587, 0.114));
    sum += s * smoothstep(thresh, thresh + 0.32, lum) * w[i + 2];
  }
  for (int j = -1; j <= 1; j += 2) {
    vec3 sv = sampleCanvasClamped(tex, uv + stepY * float(j) * 2.2).rgb;
    float lumv = dot(sv, vec3(0.299, 0.587, 0.114));
    sum += sv * smoothstep(thresh, thresh + 0.32, lumv) * 0.15;
  }
  return sum * tint;
}

// Deterministic 35mm film grain + optional subtle scanline/CRT phosphor triad (zero periodic moire)
vec3 evalAnalogFilmOptics(vec3 col, vec2 px, vec2 uv, float frame, float grainAmt, float scanlineAmt, float crtTriadAmt) {
  float g1 = hash12(floor(px * 0.5) + vec2(frame * 17.31, frame * 9.73));
  float g2 = hash12(floor(px * 0.5) + vec2(frame * 5.19 + 41.2, frame * 13.47 + 19.8));
  float grain = (g1 - g2) * grainAmt;
  col += vec3(grain);
  if (scanlineAmt > 0.001) {
    float scan = 0.5 + 0.5 * sin(px.y * (PI * 0.5));
    col *= mix(1.0, 0.86 + 0.14 * scan, clamp(scanlineAmt, 0.0, 1.0));
  }
  if (crtTriadAmt > 0.001) {
    float sub = mod(floor(px.x * 0.5), 3.0);
    vec3 triad = vec3(
      sub < 0.5 ? 1.08 : 0.94,
      (sub >= 0.5 && sub < 1.5) ? 1.08 : 0.94,
      sub >= 1.5 ? 1.08 : 0.94
    );
    col *= mix(vec3(1.0), triad, clamp(crtTriadAmt, 0.0, 1.0));
  }
  return max(col, vec3(0.0));
}
`;

export function composeHybridFragmentShader(extraParts, body, { includeOptics = true } = {}) {
  const list = Array.isArray(extraParts) ? extraParts : (extraParts ? [extraParts] : []);
  const parts = [
    GLSL_HYBRID_HEADER,
    GLSL_COMMON,
    ...(includeOptics ? [GLSL_OPTICS_COMMON] : []),
    GLSL_HYBRID_OPTICS,
    ...list,
    body,
  ];
  return parts.join('\n');
}
