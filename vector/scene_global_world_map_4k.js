import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_004 Concept 1: Minimalist Luxury Global Dotted World Map & Champagne Telemetry Arcs
// - Accurate crisp micro-dot world continents (Miller-like aesthetic projection, zero text -> 100% global!)
// - 18 glowing brushed champagne-gold & emerald-teal hub connection arcs + smooth comet pulses
// - Batch 3 Audit Upgrade #1: native 1:1 256x256 dark matte grain @ alpha 7/255 (zero vertical 9:16 banding!)
// - Pre-baked static dotted continent layer onto offscreen canvas -> ultra-fast ~75-85s 4K render!
// - Exact 2*pi periodic loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
// Clean recognizable geographic continent outlines (lon -180..180, lat -60..80)
const LAND_POLYGONS = [
  // North America
  [[-168,66],[-162,70],[-140,70],[-125,70],[-112,68],[-95,69],[-82,66],[-78,61],[-65,60],[-56,52],[-60,45],[-67,44],[-71,41],[-75,35],[-81,25],[-83,30],[-90,29],[-97,26],[-97,19],[-88,21],[-84,10],[-79,8],[-84,12],[-92,15],[-105,20],[-112,24],[-117,32],[-124,41],[-124,49],[-134,57],[-148,60],[-158,56],[-165,60]],
  // Greenland
  [[-52,60],[-42,60],[-34,68],[-20,76],[-22,82],[-42,83],[-60,78],[-56,69]],
  // South America
  [[-79,9],[-74,11],[-62,10],[-50,1],[-35,-6],[-38,-15],[-41,-22],[-48,-26],[-54,-34],[-62,-39],[-66,-46],[-68,-54],[-73,-53],[-75,-44],[-72,-30],[-70,-18],[-78,-12],[-81,-5],[-79,2]],
  // Europe + Scandinavia (overlaps cleanly with Asia at lon 50..64 -> zero Ural slit!)
  [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[11,66],[18,70],[28,71],[32,68],[42,67],[64,68],[66,55],[58,46],[42,45],[36,46],[29,41],[24,37],[19,40],[15,38],[12,42],[7,44],[2,41],[-5,36]],
  // UK & Ireland
  [[-6,50],[2,51],[1,55],[-3,58],[-6,57],[-5,53]],
  // Africa
  [[-17,15],[-12,28],[-6,36],[10,37],[12,33],[22,32],[32,31],[39,21],[43,12],[51,11],[48,4],[41,-2],[40,-12],[35,-24],[28,-33],[18,-35],[15,-26],[12,-14],[9,-1],[4,4],[-5,5],[-13,9]],
  // Madagascar
  [[44,-25],[47,-25],[50,-14],[47,-13],[44,-19]],
  // Asia + Middle East + India + SEA Mainland
  [[27,41],[35,36],[35,30],[44,13],[53,16],[59,22],[56,26],[49,30],[58,25],[67,25],[73,19],[77,8],[81,14],[88,22],[94,18],[98,14],[101,3],[104,2],[103,12],[109,12],[108,21],[116,22],[121,25],[122,31],[120,36],[125,40],[129,36],[131,42],[138,47],[142,54],[152,60],[164,61],[176,66],[168,70],[140,73],[112,75],[85,73],[62,69],[54,68],[60,55],[52,47],[42,43],[38,41]],
  // Japan
  [[130,31],[136,34],[141,38],[145,44],[141,44],[138,39],[132,35]],
  // Sumatra & Java (Indonesia West)
  [[95,5],[99,2],[105,-6],[114,-8],[114,-7],[106,-5],[100,0]],
  // Borneo & Sulawesi
  [[109,1],[117,6],[119,1],[116,-3],[110,-3]],
  // Philippines
  [[120,18],[123,14],[126,7],[122,9],[120,14]],
  // New Guinea
  [[132,-2],[141,-3],[150,-10],[145,-9],[137,-5]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-13],[142,-11],[146,-18],[153,-26],[151,-35],[144,-38],[136,-35],[126,-33],[115,-34],[113,-26]],
  // New Zealand
  [[167,-46],[172,-43],[178,-37],[175,-35],[172,-40],[168,-44]],
];

const HUBS = [
  { id: 'sf',  lon: -122.4, lat: 37.8,  hero: true  },
  { id: 'ny',  lon: -74.0,  lat: 40.7,  hero: true  },
  { id: 'sp',  lon: -46.6,  lat: -23.5, hero: false },
  { id: 'lon', lon: -0.1,   lat: 51.5,  hero: true  },
  { id: 'zur', lon: 8.5,    lat: 47.4,  hero: false },
  { id: 'lag', lon: 3.4,    lat: 6.5,   hero: false },
  { id: 'jnb', lon: 28.0,   lat: -26.2, hero: false },
  { id: 'dxb', lon: 55.3,   lat: 25.2,  hero: true  },
  { id: 'bom', lon: 72.8,   lat: 19.1,  hero: false },
  { id: 'sgp', lon: 103.8,  lat: 1.3,   hero: true  },
  { id: 'jkt', lon: 106.8,  lat: -6.2,  hero: false },
  { id: 'hkg', lon: 114.2,  lat: 22.3,  hero: false },
  { id: 'tyo', lon: 139.7,  lat: 35.7,  hero: true  },
  { id: 'syd', lon: 151.2,  lat: -33.9, hero: true  },
];

const ARCS = [
  ['sf', 'ny', 0], ['ny', 'lon', 1], ['lon', 'dxb', 2], ['dxb', 'sgp', 3],
  ['sgp', 'tyo', 4], ['tyo', 'syd', 5], ['sf', 'sp', 6], ['ny', 'sp', 7],
  ['lon', 'jnb', 8], ['dxb', 'bom', 9], ['bom', 'sgp', 10], ['sgp', 'syd', 11],
  ['lon', 'zur', 12], ['zur', 'dxb', 13], ['dxb', 'jnb', 14], ['sgp', 'hkg', 15],
  ['hkg', 'tyo', 16], ['ny', 'dxb', 17], ['lon', 'lag', 18], ['jkt', 'syd', 19],
  ['lon', 'tyo', 20], ['dxb', 'syd', 21],
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const hit = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi + 1e-9) + xi);
    if (hit) inside = !inside;
  }
  return inside;
}

function isLand(lon, lat) {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (pointInPoly(lon, lat, LAND_POLYGONS[i])) return true;
  }
  return false;
}

function initWorldAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._worldCache && window._worldCache.key === key) return window._worldCache;
  const isPortrait = H > W;

  // Map viewport projection (equirectangular-Miller aesthetic)
  // Landscape: Full globe (-168..180, -56..80) with generous clean upper copy-space!
  // Portrait: Zoomed EMEA -> Indo-Pacific powerhouse corridor (-16..152, -46..74) with tall arcs & header space!
  const lonMin = isPortrait ? -16 : -170;
  const lonMax = isPortrait ? 154 : 182;
  const latMin = isPortrait ? -48 : -58;
  const latMax = isPortrait ? 74 : 82;

  const mapL = W * (isPortrait ? 0.04 : 0.045);
  const mapR = W * (isPortrait ? 0.96 : 0.955);
  const mapT = H * (isPortrait ? 0.25 : 0.20);
  const mapB = H * (isPortrait ? 0.84 : 0.89);
  const mapW = mapR - mapL;
  const mapH = mapB - mapT;

  function project(lon, lat) {
    const xn = (lon - lonMin) / (lonMax - lonMin);
    // Gentle Miller-like compression of high latitudes for executive aesthetic proportions
    const latRad = (lat * Math.PI) / 180;
    const minRad = (latMin * Math.PI) / 180;
    const maxRad = (latMax * Math.PI) / 180;
    const my = Math.asinh(Math.tan(latRad * 0.72));
    const myMin = Math.asinh(Math.tan(minRad * 0.72));
    const myMax = Math.asinh(Math.tan(maxRad * 0.72));
    const yn = 1 - (my - myMin) / (myMax - myMin);
    return { x: mapL + xn * mapW, y: mapT + yn * mapH };
  }

  // 1) Pre-bake entire static dotted world map + refined cartographic graticule ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Deep midnight obsidian slate radial backdrop
  const bg = bx.createRadialGradient(
    W * 0.50, H * (isPortrait ? 0.52 : 0.50), 60 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68
  );
  bg.addColorStop(0.0, '#111A2B');
  bg.addColorStop(0.40, '#0A101C');
  bg.addColorStop(0.78, '#060A12');
  bg.addColorStop(1.0, '#030509');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle ambient warm champagne & cool teal executive backlight behind hubs
  const glow1 = bx.createRadialGradient(W * 0.52, H * 0.50, 20 * S, W * 0.52, H * 0.50, (isPortrait ? 900 : 1280) * S);
  glow1.addColorStop(0.0, 'rgba(218, 176, 94, 0.085)');
  glow1.addColorStop(0.45, 'rgba(42, 168, 152, 0.042)');
  glow1.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  bx.fillStyle = glow1;
  bx.fillRect(0, 0, W, H);

  // Quiet cartographic latitude/longitude graticule hairlines (zero text!)
  bx.strokeStyle = 'rgba(136, 164, 204, 0.065)';
  bx.lineWidth = 1.2 * S;
  bx.beginPath();
  for (let lat = -40; lat <= 60; lat += 20) {
    const p1 = project(lonMin, lat);
    const p2 = project(lonMax, lat);
    if (p1.y < mapT || p1.y > mapB) continue;
    bx.moveTo(mapL, p1.y); bx.lineTo(mapR, p2.y);
  }
  for (let lon = -150; lon <= 150; lon += 30) {
    if (lon < lonMin || lon > lonMax) continue;
    const p1 = project(lon, latMax);
    const p2 = project(lon, latMin);
    bx.moveTo(p1.x, mapT); bx.lineTo(p2.x, mapB);
  }
  bx.stroke();

  // Equator subtle dashed accent
  const eq = project(0, 0);
  if (eq.y >= mapT && eq.y <= mapB) {
    bx.save();
    bx.setLineDash([7 * S, 9 * S]);
    bx.strokeStyle = 'rgba(222, 186, 114, 0.14)';
    bx.lineWidth = 1.4 * S;
    bx.beginPath();
    bx.moveTo(mapL, eq.y); bx.lineTo(mapR, eq.y);
    bx.stroke();
    bx.restore();
  }

  // Crisp architectural micro-dot continents (hexagonal staggered matrix for ultra-refined cartography!)
  const dotSpacing = (isPortrait ? 20.5 : 22.0) * S;
  const dotRadius = (isPortrait ? 4.2 : 4.3) * S;
  const cols = Math.floor(mapW / dotSpacing);
  const rows = Math.floor(mapH / (dotSpacing * 0.88));
  const minRad = (latMin * Math.PI) / 180;
  const maxRad = (latMax * Math.PI) / 180;
  const myMin = Math.asinh(Math.tan(minRad * 0.72));
  const myMax = Math.asinh(Math.tan(maxRad * 0.72));

  for (let r = 0; r <= rows; r++) {
    const py = mapT + r * dotSpacing * 0.88;
    const yn = (py - mapT) / mapH;
    const my = myMax - yn * (myMax - myMin);
    const lat = (Math.atan(Math.sinh(my)) / 0.72) * (180 / Math.PI);
    const xOff = (r % 2) * dotSpacing * 0.5;
    for (let c = 0; c <= cols; c++) {
      const px = mapL + c * dotSpacing + xOff;
      if (px > mapR) continue;
      const lon = lonMin + ((px - mapL) / mapW) * (lonMax - lonMin);
      if (isLand(lon, lat)) {
        // Subtle coastal luminance lift near northern & mid commercial belts
        const latFactor = 0.62 + 0.38 * Math.cos(((lat - 22) / 70) * Math.PI * 0.5);
        const alpha = 0.34 + 0.38 * Math.max(0, latFactor);
        bx.fillStyle = 'rgba(148, 174, 210, ' + alpha.toFixed(3) + ')';
        bx.beginPath();
        bx.arc(px, py, dotRadius, 0, Math.PI * 2);
        bx.fill();
      } else if ((r % 3 === 0) && (c % 3 === 0)) {
        // Whisper-quiet ocean coordinate micro-specks (adds luxury drafting depth!)
        bx.fillStyle = 'rgba(116, 142, 180, 0.075)';
        bx.beginPath();
        bx.arc(px, py, 1.5 * S, 0, Math.PI * 2);
        bx.fill();
      }
    }
  }

  // Subtle Swiss architectural corner brackets
  const pad = (isPortrait ? 76 : 86) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(222, 186, 114, 0.28)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) Batch 3 Audit Upgrade #1: Native 1:1 256x256 2-channel matte obsidian grain @ alpha 7/255!
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 73917;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = (sd >>> 24) > 128 ? 255 : 0;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v1;
    gid.data[i + 1] = Math.round((v1 + v2) * 0.5);
    gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  // 3) Pre-baked glowing hub node & comet sprites (zero runtime shadowBlur!)
  function makeGlowSprite(sz, rgbCore, rgbMid, hasRing) {
    const c = document.createElement('canvas');
    c.width = sz; c.height = sz;
    const x = c.getContext('2d');
    const m = sz * 0.5;
    const g = x.createRadialGradient(m, m, 1, m, m, m);
    g.addColorStop(0.0, 'rgba(255, 250, 232, 1.0)');
    g.addColorStop(0.18, 'rgba(' + rgbCore + ', 0.88)');
    g.addColorStop(0.48, 'rgba(' + rgbMid + ', 0.24)');
    g.addColorStop(1.0, 'rgba(' + rgbMid + ', 0)');
    x.fillStyle = g;
    x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
    if (hasRing) {
      x.strokeStyle = 'rgba(' + rgbCore + ', 0.72)';
      x.lineWidth = Math.max(1.5, sz * 0.022);
      x.beginPath(); x.arc(m, m, m * 0.34, 0, Math.PI * 2); x.stroke();
    }
    return c;
  }

  // 4) Pre-project hubs & curved great-circle Bezier arcs inside active viewport
  const hubMap = {};
  const visibleHubs = [];
  for (const h of HUBS) {
    if (h.lon < lonMin + 2 || h.lon > lonMax - 2 || h.lat < latMin + 2 || h.lat > latMax - 2) continue;
    const p = project(h.lon, h.lat);
    const entry = { ...h, x: p.x, y: p.y };
    hubMap[h.id] = entry;
    visibleHubs.push(entry);
  }

  const visibleArcs = [];
  for (const [aId, bId, idx] of ARCS) {
    const a = hubMap[aId];
    const b = hubMap[bId];
    if (!a || !b) continue;
    const mx = (a.x + b.x) * 0.5;
    const my = (a.y + b.y) * 0.5;
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const lift = Math.min(dist * 0.34, (isPortrait ? 380 : 340) * S);
    const isTeal = (idx % 3) === 2;
    visibleArcs.push({
      ax: a.x, ay: a.y,
      bx: b.x, by: b.y,
      cx: mx, cy: my - lift,
      isTeal,
      phaseOffset: (idx * 0.137) % 1.0,
      speedMult: (idx % 4) === 0 ? 2 : 1, // exact integer wraps per loop -> SSIM = 1.000000!
    });
  }

  window._worldCache = {
    key,
    bgCanvas,
    grainCanvas: gc,
    hubGold: makeGlowSprite(Math.round(92 * S), '244, 208, 128', '214, 168, 76', true),
    hubTeal: makeGlowSprite(Math.round(72 * S), '104, 232, 198', '42, 196, 158', true),
    cometGold: makeGlowSprite(Math.round(48 * S), '252, 224, 154', '224, 174, 78', false),
    cometTeal: makeGlowSprite(Math.round(42 * S), '128, 246, 214', '56, 208, 172', false),
    visibleHubs,
    visibleArcs,
  };
  return window._worldCache;
}

function quadPt(ax, ay, cx, cy, bx, by, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * ax + 2 * mt * t * cx + t * t * bx,
    y: mt * mt * ay + 2 * mt * t * cy + t * t * by,
  };
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initWorldAssets(W, H, S);

  // 1) Blit pre-baked dotted world map + graticule (0.2ms!)
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw batched static base telemetry arcs (golden + teal)
  ctx.save();
  ctx.lineCap = 'round';
  const goldPath = new Path2D();
  const tealPath = new Path2D();
  for (const arc of cache.visibleArcs) {
    const p = arc.isTeal ? tealPath : goldPath;
    p.moveTo(arc.ax, arc.ay);
    p.quadraticCurveTo(arc.cx, arc.cy, arc.bx, arc.by);
  }
  ctx.strokeStyle = 'rgba(228, 188, 108, 0.28)';
  ctx.lineWidth = 2.2 * S;
  ctx.stroke(goldPath);
  ctx.strokeStyle = 'rgba(84, 218, 186, 0.24)';
  ctx.lineWidth = 2.0 * S;
  ctx.stroke(tealPath);

  // 3) Smooth luminous comet trails gliding along great-circle arcs (exact 2*pi loop!)
  ctx.globalCompositeOperation = 'screen';
  for (const arc of cache.visibleArcs) {
    const tHead = (u * arc.speedMult + arc.phaseOffset) % 1.0;
    const endFade = Math.sin(tHead * Math.PI);
    const tailLen = 0.20;
    const segs = 10;

    // Tapered glowing ribbon tail
    for (let s = 0; s < segs; s++) {
      const f0 = Math.max(0, tHead - (tailLen * (s + 1)) / segs);
      const f1 = Math.max(0, tHead - (tailLen * s) / segs);
      if (f1 <= f0 + 1e-4) continue;
      const p0 = quadPt(arc.ax, arc.ay, arc.cx, arc.cy, arc.bx, arc.by, f0);
      const p1 = quadPt(arc.ax, arc.ay, arc.cx, arc.cy, arc.bx, arc.by, f1);
      const frac = 1 - s / segs;
      ctx.strokeStyle = arc.isTeal
        ? 'rgba(116, 244, 210, ' + (0.78 * frac * frac * endFade).toFixed(4) + ')'
        : 'rgba(250, 220, 148, ' + (0.86 * frac * frac * endFade).toFixed(4) + ')';
      ctx.lineWidth = (1.6 + 3.6 * frac) * S;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    // Comet head beacon sprite
    const head = quadPt(arc.ax, arc.ay, arc.cx, arc.cy, arc.bx, arc.by, tHead);
    const sp = arc.isTeal ? cache.cometTeal : cache.cometGold;
    const sz = sp.width * (0.78 + 0.32 * endFade);
    ctx.globalAlpha = Math.min(1, endFade * 1.3);
    ctx.drawImage(sp, head.x - sz * 0.5, head.y - sz * 0.5, sz, sz);
  }
  ctx.globalAlpha = 1.0;

  // 4) Pulsing global hub nodes + expanding radar rings (exact periodic expansion!)
  for (let i = 0; i < cache.visibleHubs.length; i++) {
    const h = cache.visibleHubs[i];
    const sp = h.hero ? cache.hubGold : cache.hubTeal;
    const breathe = 0.90 + 0.14 * Math.sin(phase * 2 + i * 1.1);
    const sz = sp.width * breathe;
    ctx.drawImage(sp, h.x - sz * 0.5, h.y - sz * 0.5, sz, sz);

    // Expanding architectural radar ring on hero hubs
    if (h.hero) {
      const rp = (u + i * 0.19) % 1.0;
      const rad = (14 + rp * 54) * S;
      const rAlpha = (1 - rp) * (1 - rp) * 0.58;
      if (rAlpha > 0.02) {
        ctx.strokeStyle = 'rgba(244, 208, 128, ' + rAlpha.toFixed(4) + ')';
        ctx.lineWidth = 1.6 * S;
        ctx.beginPath();
        ctx.arc(h.x, h.y, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  ctx.restore();

  // 5) Native 1:1 256x256 matte obsidian anti-banding grain @ alpha 7/255
  const pat = ctx.createPattern(cache.grainCanvas, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
}
`;

function parseArgs(argv) {
  const args = { aspect: '16:9', still: -1, fps: 24, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--aspect') args.aspect = argv[++i];
    else if (argv[i] === '--still') args.still = Number(argv[++i]);
    else if (argv[i] === '--fps') args.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') args.outDir = argv[++i];
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const isVertical = args.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'worldmap_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `worldmap_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist global dotted world map gold network arcs vertical 4K.mp4'
      : 'Minimalist global dotted world map gold network arcs dark 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  let lastLog = 0;
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    onProgress: (cur, tot) => {
      if (cur === 1 || cur === tot || cur - lastLog >= 40) {
        lastLog = cur;
        console.log(`Progress: ${cur}/${tot} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`DONE: ${outPath} (${elapsed}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, `worldmap_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.48);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

