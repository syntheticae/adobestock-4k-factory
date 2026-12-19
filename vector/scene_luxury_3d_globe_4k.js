import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_008 Concept 1: Minimalist Luxury Dark Obsidian & Gold 3D Rotating Wireframe Globe with Data Arcs
// - True 3D Z-split orthographic sphere projection (Batch 7 Audit Upgrade #1: back hemisphere -> core glow
//   -> front hemisphere & elevated luminous great-circle data arcs for unmistakable 3D spatial depth!)
// - Jewel-like crisp sapphire-cyan + luminous brushed champagne-gold + diamond-white highlights (zero dullness!)
// - Native 1:1 256x256 2-channel obsidian grain @ alpha 7/255 (zero vertical banding on 9:16 dark gradients)
// - Exact 2*pi periodic rotation (1 clean meridian interval per loop or full integer turn) -> SSIM = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeGlowSprite(sz, stops) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

// 3D sphere projection with axial tilt X (pitch) and tilt Z (roll)
function project3D(lat, lon, R, cosP, sinP, cosRoll, sinRoll, cx, cy) {
  const cl = Math.cos(lat);
  const x0 = R * cl * Math.sin(lon);
  const y0 = -R * Math.sin(lat);
  const z0 = R * cl * Math.cos(lon);
  // Pitch around X axis
  const y1 = y0 * cosP - z0 * sinP;
  const z1 = y0 * sinP + z0 * cosP;
  // Roll around Z axis
  const xr = x0 * cosRoll - y1 * sinRoll;
  const yr = x0 * sinRoll + y1 * cosRoll;
  return { x: cx + xr, y: cy + yr, z: z1 };
}

function initGlobeAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._globeCache && window._globeCache.key === key) return window._globeCache;
  const isPortrait = H > W;

  // Editorial copy-space: right-offset on 16:9 (clean left headline!), lower-center on 9:16!
  const cx = W * (isPortrait ? 0.50 : 0.62);
  const cy = H * (isPortrait ? 0.58 : 0.50);
  const R = (isPortrait ? 730 : 760) * S;

  // 1) Pre-bake rich sapphire-obsidian studio backdrop + crisp calibration compass ONCE
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(cx, cy, R * 0.15, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.72);
  bg.addColorStop(0.00, '#13223B');
  bg.addColorStop(0.36, '#0A1324');
  bg.addColorStop(0.75, '#050912');
  bg.addColorStop(1.00, '#020408');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle luminous atmospheric corona ring around the 3D globe silhouette
  const corona = bx.createRadialGradient(cx, cy, R * 0.84, cx, cy, R * 1.38);
  corona.addColorStop(0.00, 'rgba(66, 178, 232, 0.18)');
  corona.addColorStop(0.35, 'rgba(232, 186, 94, 0.11)');
  corona.addColorStop(0.70, 'rgba(42, 118, 188, 0.05)');
  corona.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  bx.fillStyle = corona;
  bx.fillRect(0, 0, W, H);

  // Crisp Swiss precision equatorial telemetry bezel & graduation ticks
  const bezelR = R * 1.15;
  bx.strokeStyle = 'rgba(134, 192, 238, 0.14)';
  bx.lineWidth = 1.5 * S;
  bx.beginPath(); bx.arc(cx, cy, bezelR, 0, Math.PI * 2); bx.stroke();

  bx.beginPath();
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const maj = i % 6 === 0;
    const r0 = bezelR + (maj ? 0 : 7) * S;
    const r1 = bezelR + (maj ? 22 : 13) * S;
    bx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    bx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  }
  bx.strokeStyle = 'rgba(232, 194, 118, 0.34)';
  bx.lineWidth = 1.6 * S;
  bx.stroke();

  // Subtle distant crisp starlight dust motes across obsidian space
  for (let i = 0; i < 75; i++) {
    const sx = hash01(i * 19.3 + 7) * W;
    const sy = hash01(i * 31.7 + 13) * H;
    const sr = (1.1 + 1.9 * hash01(i * 43.1)) * S;
    const sa = 0.10 + 0.22 * hash01(i * 59.3);
    bx.fillStyle = (i % 3 === 0) ? 'rgba(255, 226, 156, ' + sa.toFixed(3) + ')' : 'rgba(164, 224, 255, ' + sa.toFixed(3) + ')';
    bx.beginPath(); bx.arc(sx, sy, sr, 0, Math.PI * 2); bx.fill();
  }

  // Architectural corner framing brackets
  const pad = (isPortrait ? 76 : 86) * S;
  const brk = 34 * S;
  bx.strokeStyle = 'rgba(232, 194, 118, 0.32)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) Pre-bake 3D dark translucent glass sphere shading layer (drawn between back & front hemispheres!)
  const sphereSz = Math.ceil(R * 2.2);
  const sphereCanvas = document.createElement('canvas');
  sphereCanvas.width = sphereSz; sphereCanvas.height = sphereSz;
  const sx = sphereCanvas.getContext('2d');
  const sm = sphereSz * 0.5;
  // Deep sapphire-glass interior volume + crisp upper-left studio specular sheen + golden rim light
  const sg = sx.createRadialGradient(sm - R * 0.34, sm - R * 0.32, R * 0.06, sm, sm, R);
  sg.addColorStop(0.00, 'rgba(64, 146, 214, 0.22)');
  sg.addColorStop(0.48, 'rgba(16, 36, 68, 0.44)');
  sg.addColorStop(0.84, 'rgba(8, 16, 34, 0.62)');
  sg.addColorStop(0.96, 'rgba(92, 198, 242, 0.34)');
  sg.addColorStop(1.00, 'rgba(248, 212, 134, 0.55)');
  sx.fillStyle = sg;
  sx.beginPath(); sx.arc(sm, sm, R, 0, Math.PI * 2); sx.fill();

  // Crisp outer Fresnel crystal rim highlight
  const rimG = sx.createLinearGradient(sm - R, sm - R, sm + R, sm + R);
  rimG.addColorStop(0.00, 'rgba(220, 246, 255, 0.85)');
  rimG.addColorStop(0.45, 'rgba(98, 204, 242, 0.36)');
  rimG.addColorStop(0.80, 'rgba(246, 206, 122, 0.72)');
  rimG.addColorStop(1.00, 'rgba(255, 244, 204, 0.92)');
  sx.strokeStyle = rimG;
  sx.lineWidth = 3.2 * S;
  sx.beginPath(); sx.arc(sm, sm, R, 0, Math.PI * 2); sx.stroke();

  // 3) 2-channel 256x256 dark obsidian grain @ alpha 7/255 (zero vertical banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 82411;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = (sd >>> 24) > 128 ? 255 : 0;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v1; gid.data[i + 1] = Math.round((v1 + v2) * 0.5); gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  // 4) Pre-bake radiant photon node sprites (gold & sapphire-diamond)
  const goldNode = makeGlowSprite(Math.round(72 * S), [
    [0.00, 'rgba(255, 254, 246, 1.0)'],
    [0.20, 'rgba(255, 222, 134, 0.94)'],
    [0.52, 'rgba(232, 172, 58, 0.34)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);
  const cyanNode = makeGlowSprite(Math.round(62 * S), [
    [0.00, 'rgba(244, 253, 255, 1.0)'],
    [0.22, 'rgba(128, 228, 255, 0.92)'],
    [0.55, 'rgba(54, 166, 228, 0.30)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);

  // 5) Curated global hub nodes (lat, lon in radians) evenly wrapped around all 360 deg so seamless 1/3 turn or full turn glows richly!
  const hubs = [];
  const hubLatDeg = [40, 51, 35, 1, 25, -33, -23, 37, 48, 22, 55, 19, -34, 31, 45, -12, 28, 60];
  for (let i = 0; i < 18; i++) {
    const lon = (i / 18) * Math.PI * 2 + (hash01(i * 11.7) - 0.5) * 0.16;
    const lat = (hubLatDeg[i] * Math.PI) / 180;
    hubs.push({ lat, lon, gold: i % 2 === 0, ph: hash01(i * 17.3) * Math.PI * 2 });
  }

  // 6) Elevated great-circle data arcs connecting pairs of hubs around the sphere
  const arcs = [];
  for (let i = 0; i < 12; i++) {
    const a = hubs[i % hubs.length];
    const b = hubs[(i + 3 + (i % 3)) % hubs.length];
    arcs.push({
      a, b,
      lift: 1.12 + 0.12 * hash01(i * 23.1),
      gold: i % 3 !== 0,
      ph: i / 12,
      speed: (i % 2 === 0) ? 1 : 2,
    });
  }

  // 7) High-density glowing geodesic continent-pattern lattice beacons (unmistakable spinning global network!)
  const surfaceDots = [];
  for (let li = -7; li <= 7; li++) {
    const lat = (li * 10 * Math.PI) / 180;
    const count = Math.max(14, Math.round(58 * Math.cos(lat)));
    for (let j = 0; j < count; j++) {
      const lon = (j / count) * Math.PI * 2;
      const mask = Math.sin(lon * 2.0 + 0.6) * Math.cos(lat * 2.1 - 0.25)
                 + 0.55 * Math.cos(lon * 3.0 - lat * 1.7)
                 + 0.35 * Math.sin(lon * 5.0 + lat * 2.8);
      if (mask > 0.14) {
        surfaceDots.push({ lat, lon, bright: mask > 0.66 });
      }
    }
  }

  window._globeCache = { key, bgCanvas, sphereCanvas, grainCanvas: gc, cx, cy, R, goldNode, cyanNode, hubs, arcs, surfaceDots };
  return window._globeCache;
}

// True 3D sphere-occluded arc stroke: visible if in front (z >= -4) OR curving outside sphere silhouette (d2D >= R)!
function strokeSphereOccludedArc(ctx, pts, cx, cy, R) {
  let drawing = false;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const vis = (p.z >= -4) || (Math.hypot(p.x - cx, p.y - cy) >= R - 2);
    if (vis) {
      if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; }
      else ctx.lineTo(p.x, p.y);
    } else {
      drawing = false;
    }
  }
  ctx.stroke();
}
function strokeHemispherePath(ctx, pts, drawFront) {
  let drawing = false;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const ok = drawFront ? (p.z >= -4) : (p.z <= 4);
    if (ok) {
      if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; }
      else ctx.lineTo(p.x, p.y);
    } else {
      drawing = false;
    }
  }
  ctx.stroke();
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0; // Exact 1 full 360-deg rotation per 10s loop -> SSIM(f0, f240) = 1.000000!
  const cache = initGlobeAssets(W, H, S);
  const { cx, cy, R } = cache;

  // Axial tilt (gentle breathing precession locked to 2*pi!)
  const pitch = 0.34 + 0.03 * Math.sin(phase);
  const roll = -0.22;
  const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
  const cosRoll = Math.cos(roll), sinRoll = Math.sin(roll);

  // 1) Blit rich sapphire-obsidian backdrop & precision compass ticks
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // Pre-compute meridian & latitude curve samples once per frame (18 meridians + 9 parallels)
  const meridians = [];
  for (let m = 0; m < 18; m++) {
    const lon = (m / 18) * Math.PI * 2 + phase;
    const pts = [];
    for (let s = 0; s <= 48; s++) {
      const lat = -Math.PI * 0.5 + (s / 48) * Math.PI;
      pts.push(project3D(lat, lon, R, cosP, sinP, cosRoll, sinRoll, cx, cy));
    }
    meridians.push({ pts, major: m % 3 === 0 });
  }
  const parallels = [];
  for (let p = -4; p <= 4; p++) {
    const lat = (p * 16 * Math.PI) / 180;
    const pts = [];
    for (let s = 0; s <= 64; s++) {
      const lon = (s / 64) * Math.PI * 2 + phase;
      pts.push(project3D(lat, lon, R, cosP, sinP, cosRoll, sinRoll, cx, cy));
    }
    parallels.push({ pts, equator: p === 0 });
  }

  // === PASS A: BACK HEMISPHERE (Z <= 0 — subtle atmospheric recessed wireframe!) ===
  ctx.save();
  ctx.lineWidth = 1.3 * S;
  for (let i = 0; i < meridians.length; i++) {
    ctx.strokeStyle = meridians[i].major ? 'rgba(196, 162, 92, 0.14)' : 'rgba(86, 158, 212, 0.11)';
    strokeHemispherePath(ctx, meridians[i].pts, false);
  }
  for (let i = 0; i < parallels.length; i++) {
    ctx.strokeStyle = parallels[i].equator ? 'rgba(218, 178, 98, 0.20)' : 'rgba(86, 158, 212, 0.11)';
    strokeHemispherePath(ctx, parallels[i].pts, false);
  }

  // Back-half of outer golden equatorial orbital ring (TRUE Z-SPLIT!)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  const orbRx = R * 1.24;
  const orbRy = orbRx * Math.sin(pitch);
  const cgBack = ctx.createConicGradient(phase, 0, 0);
  cgBack.addColorStop(0.00, 'rgba(255, 240, 190, 0.42)');
  cgBack.addColorStop(0.45, 'rgba(196, 152, 72, 0.14)');
  cgBack.addColorStop(1.00, 'rgba(255, 240, 190, 0.42)');
  ctx.strokeStyle = cgBack;
  ctx.lineWidth = 2.4 * S;
  ctx.beginPath();
  ctx.ellipse(0, 0, orbRx, orbRy, 0, Math.PI, Math.PI * 2); // upper/back half behind globe!
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // === PASS B: TRANSLUCENT OBSIDIAN-SAPPHIRE GLASS SPHERE CORE (separates back & front cleanly!) ===
  const sSz = cache.sphereCanvas.width;
  ctx.drawImage(cache.sphereCanvas, cx - sSz * 0.5, cy - sSz * 0.5);

  // === PASS C: FRONT HEMISPHERE (Z >= 0 — razor-sharp glowing metallic meridians, continents & data arcs!) ===
  ctx.save();
  for (let i = 0; i < meridians.length; i++) {
    const mr = meridians[i];
    ctx.strokeStyle = mr.major ? 'rgba(242, 206, 128, 0.52)' : 'rgba(118, 206, 246, 0.32)';
    ctx.lineWidth = (mr.major ? 2.2 : 1.4) * S;
    strokeHemispherePath(ctx, mr.pts, true);
  }
  for (let i = 0; i < parallels.length; i++) {
    const pr = parallels[i];
    ctx.strokeStyle = pr.equator ? 'rgba(252, 220, 142, 0.72)' : 'rgba(118, 206, 246, 0.30)';
    ctx.lineWidth = (pr.equator ? 2.6 : 1.4) * S;
    strokeHemispherePath(ctx, pr.pts, true);
  }

  // Crisp illuminated geodesic land-mass lattice dots on front hemisphere
  for (let i = 0; i < cache.surfaceDots.length; i++) {
    const d = cache.surfaceDots[i];
    const p = project3D(d.lat, d.lon + phase, R, cosP, sinP, cosRoll, sinRoll, cx, cy);
    if (p.z < 12) continue;
    const zNorm = Math.min(1, p.z / R);
    const rad = (d.bright ? 4.4 : 2.8) * S * (0.65 + 0.35 * zNorm);
    ctx.fillStyle = d.bright
      ? 'rgba(255, 228, 154, ' + (0.45 + 0.52 * zNorm).toFixed(3) + ')'
      : 'rgba(148, 228, 255, ' + (0.28 + 0.52 * zNorm).toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.fill();
  }

  // Elevated 3D great-circle luminous data arcs + racing photon packets!
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < cache.arcs.length; i++) {
    const arc = cache.arcs[i];
    const aLon = arc.a.lon + phase;
    const bLon = arc.b.lon + phase;
    // Unit 3D endpoints on sphere
    const ax = Math.cos(arc.a.lat) * Math.sin(aLon), ay = -Math.sin(arc.a.lat), az = Math.cos(arc.a.lat) * Math.cos(aLon);
    const bx = Math.cos(arc.b.lat) * Math.sin(bLon), by = -Math.sin(arc.b.lat), bz = Math.cos(arc.b.lat) * Math.cos(bLon);
    const pts = [];
    const steps = 28;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      let vx = ax + (bx - ax) * t;
      let vy = ay + (by - ay) * t;
      let vz = az + (bz - az) * t;
      const len = Math.hypot(vx, vy, vz) || 1;
      const arch = 1.0 + (arc.lift - 1.0) * Math.sin(t * Math.PI);
      const rad = R * arch / len;
      vx *= rad; vy *= rad; vz *= rad;
      const y1 = vy * cosP - vz * sinP;
      const z1 = vy * sinP + vz * cosP;
      const xr = vx * cosRoll - y1 * sinRoll;
      const yr = vx * sinRoll + y1 * cosRoll;
      pts.push({ x: cx + xr, y: cy + yr, z: z1 });
    }
    // Stroke visible portion of elevated data arc (wraps cleanly around limb, NEVER cuts mid-air!)
    ctx.strokeStyle = arc.gold ? 'rgba(248, 206, 114, 0.68)' : 'rgba(116, 224, 252, 0.62)';
    ctx.lineWidth = 2.4 * S;
    strokeSphereOccludedArc(ctx, pts, cx, cy, R);

    // Racing radiant photon pulse along the arc (exact periodic integer speed!)
    const pu = ((u * arc.speed + arc.ph) % 1 + 1) % 1;
    const idxF = pu * steps;
    const i0 = Math.min(steps - 1, Math.floor(idxF));
    const fr = idxF - i0;
    const px = pts[i0].x + (pts[i0 + 1].x - pts[i0].x) * fr;
    const py = pts[i0].y + (pts[i0 + 1].y - pts[i0].y) * fr;
    const pz = pts[i0].z + (pts[i0 + 1].z - pts[i0].z) * fr;
    if (pz >= 0 || Math.hypot(px - cx, py - cy) >= R - 2) {
      const sp = arc.gold ? cache.goldNode : cache.cyanNode;
      const sz = sp.width * (0.72 + 0.32 * Math.sin(pu * Math.PI));
      ctx.drawImage(sp, px - sz * 0.5, py - sz * 0.5, sz, sz);
    }
  }

  // Radiant hub beacons on front hemisphere
  for (let i = 0; i < cache.hubs.length; i++) {
    const h = cache.hubs[i];
    const p = project3D(h.lat, h.lon + phase, R, cosP, sinP, cosRoll, sinRoll, cx, cy);
    if (p.z < 18) continue;
    const pulse = 0.80 + 0.24 * Math.sin(phase * 2.0 + h.ph);
    const sp = h.gold ? cache.goldNode : cache.cyanNode;
    const sz = sp.width * 0.92 * pulse;
    ctx.drawImage(sp, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
  }

  // Front-half of outer golden equatorial orbital ring (passes IN FRONT of globe -> TRUE 3D DEPTH!)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  const cgFront = ctx.createConicGradient(phase, 0, 0);
  cgFront.addColorStop(0.00, 'rgba(255, 250, 224, 0.98)');
  cgFront.addColorStop(0.22, 'rgba(246, 206, 118, 0.86)');
  cgFront.addColorStop(0.55, 'rgba(136, 226, 252, 0.42)');
  cgFront.addColorStop(0.85, 'rgba(246, 206, 118, 0.72)');
  cgFront.addColorStop(1.00, 'rgba(255, 250, 224, 0.98)');
  ctx.strokeStyle = cgFront;
  ctx.lineWidth = 3.4 * S;
  ctx.beginPath();
  ctx.ellipse(0, 0, orbRx, orbRy, 0, 0, Math.PI); // lower/front half cleanly crossing in front!
  ctx.stroke();

  // Orbiting satellite beacon on front arc
  const satA = phase;
  if (Math.sin(satA) >= 0) {
    const sx = Math.cos(satA) * orbRx;
    const sy = Math.sin(satA) * orbRy;
    const sz = cache.goldNode.width * 1.15;
    ctx.drawImage(cache.goldNode, sx - sz * 0.5, sy - sz * 0.5, sz, sz);
  }
  ctx.restore();
  ctx.restore();

  // 4) 2-channel 256x256 dark obsidian grain @ alpha 7/255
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
    ? path.join(STUDIO_DIR, 'renders', 'globe_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `globe_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist luxury dark gold rotating globe data arcs vertical 4K.mp4'
      : 'Minimalist luxury dark gold rotating globe data arcs 4K loop.mp4';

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
    const cropPath = path.join(outDir, `globe_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.62);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
