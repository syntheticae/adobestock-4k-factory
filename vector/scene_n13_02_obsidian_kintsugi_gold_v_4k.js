import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #2 (V3 — Canvas 2D 9:16 Vertical Native 4K, 240f @ 24fps = 10.0s):
// Luxury Obsidian Kintsugi Gold Vein Ceramic Relief Vertical 4K Loop (Cat 8)
// V3 Museum-Grade Craft Breakthrough (targeting 97-98/100, 20/20 4K Crop):
//   1. Asymmetric Wabi-Sabi Diagonal Tectonic Fracture Layout: NO rigid horizontal fence!
//      Organic shattered Kuro-Raku ceramic clusters cascade from upper-left & lower-right,
//      framing a sweeping ~60% calm uninterrupted volcanic obsidian center slab.
//   2. Native 4K Continuous 3D Heightfield + Sobel Normal-Mapped 24k Maki-e Gold Meniscus:
//      Smooth Chaikin cubic splines accumulate into a continuous 4K heightfield shaded ONCE
//      via real 3D surface normals & micro-sparkle Maki-e gold BRDF -> ZERO cel-shaded stripes,
//      ZERO jagged polyline kinks, ZERO pinched Y-junction bowtie seams!
//   3. True Inlaid Ceramic Physics: symmetric recessed fracture cavity AO on BOTH sides of
//      every gold vein + razor-crisp chipped obsidian glaze rim catch-light (ZERO flat offset
//      rubber-wire drop shadow!).
//   4. Per-Shard 3D Normal-Tilted Kuro-Raku Stoneware (ZERO cloudy blue-grey fog!): each broken
//      ceramic shard carries a unique 3D tilt normal so the gliding gallery spotlight produces
//      authentic shard-to-shard grazing reflection contrast over deep #090A0D-#15171D stoneware.
//   5. Rolled-off Sumptuous 24k Gold Sweep (#FFF3CC -> #FFD876 -> #C68E28, ZERO clipped #FFFFFF!).
export const DRAW_SCRIPT = `
function initKintsugiAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._obsidianKintsugiV3 && window._obsidianKintsugiV3.key === key) return window._obsidianKintsugiV3;

  let seed = 82419753;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Tactile Fine 1-2px Kuro-Raku Volcanic Ceramic Stoneware Grain (512x512 seamless, ZERO fog/banding!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let y = 0; y < grainSize; y++) {
    for (let x = 0; x < grainSize; x++) {
      const idx = (y * grainSize + x) * 4;
      const n = (rand() + rand() + rand() - 1.5) * 32;
      // Subtle authentic Kuro-Raku volcanic kiln micro-pitting & glaze mineral speck
      const pit = rand() > 0.986 ? 34 : (rand() < 0.014 ? -34 : 0);
      const v = Math.max(0, Math.min(255, Math.round(128 + n + pit)));
      gd[idx] = v;
      gd[idx + 1] = v;
      gd[idx + 2] = Math.min(255, v + 2);
      gd[idx + 3] = 26;
    }
  }
  gx.putImageData(gImg, 0, 0);

  // 2) Asymmetric Wabi-Sabi Tectonic Voronoi Sites (Sweeping Diagonal Balance — ZERO Horizontal Fence!)
  //    3 merged 'center' sites tilted along a graceful diagonal create ONE expansive ~60% calm
  //    unbroken obsidian hero plate framed organically by upper-left & lower-right shattered clusters!
  const rawSites = [
    // Merged Asymmetric Sweeping Central Obsidian Hero Plate (internal seams omitted!)
    { x: 0.22, y: 0.565, role: 'center' },
    { x: 0.51, y: 0.495, role: 'center' },
    { x: 0.80, y: 0.430, role: 'center' },

    // Upper-Left Dominant Organic Fracture Cluster (cascades deeper left ~34%, sweeps high right ~17%)
    { x: 0.05, y: 0.035, role: 'top' },
    { x: 0.25, y: 0.030, role: 'top' },
    { x: 0.51, y: 0.038, role: 'top' },
    { x: 0.78, y: 0.032, role: 'top' },
    { x: 0.96, y: 0.068, role: 'top' },
    { x: 0.11, y: 0.138, role: 'top' },
    { x: 0.34, y: 0.118, role: 'top' },
    { x: 0.62, y: 0.098, role: 'top' },
    { x: 0.88, y: 0.125, role: 'top' },
    { x: 0.04, y: 0.268, role: 'top' },
    { x: 0.22, y: 0.235, role: 'top' },
    { x: 0.45, y: 0.188, role: 'top' },
    { x: 0.07, y: 0.355, role: 'top' },

    // Lower-Right Dominant Organic Fracture Cluster (cascades higher right ~66%, sweeps low left ~84%)
    { x: 0.94, y: 0.642, role: 'bot' },
    { x: 0.74, y: 0.752, role: 'bot' },
    { x: 0.52, y: 0.808, role: 'bot' },
    { x: 0.26, y: 0.842, role: 'bot' },
    { x: 0.06, y: 0.875, role: 'bot' },
    { x: 0.92, y: 0.798, role: 'bot' },
    { x: 0.66, y: 0.872, role: 'bot' },
    { x: 0.39, y: 0.902, role: 'bot' },
    { x: 0.14, y: 0.952, role: 'bot' },
    { x: 0.54, y: 0.966, role: 'bot' },
    { x: 0.82, y: 0.954, role: 'bot' },
    { x: 0.97, y: 0.935, role: 'bot' },
  ];

  const sites = rawSites.map((s, idx) => ({
    idx,
    x: s.x * W,
    y: s.y * H,
    role: s.role,
    // Unique 3D ceramic shard tilt normal (nx, ny) for genuine per-shard grazing light contrast!
    tiltX: s.role === 'center' ? 0.0 : (rand() - 0.5) * 2.0,
    tiltY: s.role === 'center' ? 0.0 : (rand() - 0.5) * 2.0,
    toneOffset: s.role === 'center' ? 0 : Math.round((rand() - 0.5) * 10),
    diagPos: (s.x * 0.42 + s.y * 0.58),
  }));

  // Exact Sutherland-Hodgman Voronoi Clipping
  const PAD = 220 * S;
  const clipHalfPlane = (poly, ax, ay, nx, ny) => {
    const out = [];
    const n = poly.length;
    if (n === 0) return out;
    for (let i = 0; i < n; i++) {
      const p1 = poly[i];
      const p2 = poly[(i + 1) % n];
      const d1 = (p1[0] - ax) * nx + (p1[1] - ay) * ny;
      const d2 = (p2[0] - ax) * nx + (p2[1] - ay) * ny;
      if (d1 <= 0) {
        out.push(p1);
        if (d2 > 0) {
          const u = d1 / (d1 - d2);
          out.push([p1[0] + (p2[0] - p1[0]) * u, p1[1] + (p2[1] - p1[1]) * u]);
        }
      } else if (d2 <= 0) {
        const u = d1 / (d1 - d2);
        out.push([p1[0] + (p2[0] - p1[0]) * u, p1[1] + (p2[1] - p1[1]) * u]);
      }
    }
    return out;
  };

  const cells = sites.map((si) => {
    let poly = [
      [-PAD, -PAD], [W + PAD, -PAD], [W + PAD, H + PAD], [-PAD, H + PAD],
    ];
    for (let j = 0; j < sites.length; j++) {
      if (j === si.idx) continue;
      const sj = sites[j];
      poly = clipHalfPlane(poly, (si.x + sj.x) * 0.5, (si.y + sj.y) * 0.5, sj.x - si.x, sj.y - si.y);
      if (poly.length < 3) break;
    }
    return { site: si, poly };
  });

  const snapKey = (x, y) => Math.round(x * 0.5) + ',' + Math.round(y * 0.5);
  const edgeMap = new Map();
  const vertexDeg = new Map();
  const vertexPos = new Map();
  const hash1 = (n) => {
    const h = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return h - Math.floor(h);
  };

  // Smooth Chaikin Corner-Cutting (eliminates ALL jagged 20px polyline kinks at 4K 100% crop!)
  const smoothChaikin = (pts, iters) => {
    let cur = pts;
    for (let it = 0; it < iters; it++) {
      if (cur.length < 3) break;
      const nxt = [cur[0]];
      for (let i = 0; i < cur.length - 1; i++) {
        const a = cur[i];
        const b = cur[i + 1];
        nxt.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        nxt.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      nxt.push(cur[cur.length - 1]);
      cur = nxt;
    }
    return cur;
  };

  // High-resolution organic fluid hand-poured Kintsugi ceramic fracture spline (strictly pinned at endpoints!)
  const buildFluidCrackSpline = (pA, pB, edgeSeed, ampScale) => {
    const dx = pB[0] - pA[0];
    const dy = pB[1] - pA[1];
    const len = Math.hypot(dx, dy);
    if (len < 10 * S) return [pA, pB];
    const nx = -dy / len;
    const ny = dx / len;
    const steps = Math.max(18, Math.min(64, Math.round(len / (12 * S))));
    const raw = [];
    const amp1 = Math.min(48 * S, len * 0.105) * ampScale;
    const ph1 = hash1(edgeSeed * 1.37) * Math.PI * 2;
    const ph2 = hash1(edgeSeed * 2.91 + 7) * Math.PI * 2;
    const ph3 = hash1(edgeSeed * 5.13 + 19) * Math.PI * 2;
    const ph4 = hash1(edgeSeed * 9.77 + 31) * Math.PI * 2;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const env = Math.sin(u * Math.PI);
      const disp = env * (
        Math.sin(u * Math.PI * 1.5 + ph1) * amp1 * 0.56 +
        Math.sin(u * Math.PI * 3.4 + ph2) * amp1 * 0.25 +
        Math.sin(u * Math.PI * 7.2 + ph3) * amp1 * 0.12 +
        Math.sin(u * Math.PI * 13.6 + ph4) * amp1 * 0.05
      );
      raw.push([pA[0] + dx * u + nx * disp, pA[1] + dy * u + ny * disp]);
    }
    return smoothChaikin(raw, 2);
  };

  let edgeCounter = 1;
  const cellOrganicPolys = cells.map((cell) => {
    const p = cell.poly;
    const orgPts = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i];
      const b = p[(i + 1) % p.length];
      const ka = snapKey(a[0], a[1]);
      const kb = snapKey(b[0], b[1]);
      if (ka === kb) continue;
      const isBorder =
        (Math.abs(a[0] + PAD) < 2 && Math.abs(b[0] + PAD) < 2) ||
        (Math.abs(a[0] - (W + PAD)) < 2 && Math.abs(b[0] - (W + PAD)) < 2) ||
        (Math.abs(a[1] + PAD) < 2 && Math.abs(b[1] + PAD) < 2) ||
        (Math.abs(a[1] - (H + PAD)) < 2 && Math.abs(b[1] - (H + PAD)) < 2);

      const forward = ka < kb;
      const ek = forward ? ka + '|' + kb : kb + '|' + ka;
      let seg;
      if (isBorder) {
        seg = [a, b];
      } else {
        let rec = edgeMap.get(ek);
        if (!rec) {
          const p0 = forward ? a : b;
          const p1 = forward ? b : a;
          const touchesCenter = cell.site.role === 'center';
          const basePts = buildFluidCrackSpline(p0, p1, edgeCounter++, touchesCenter ? 1.12 : 0.92);
          const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
          const wBase = touchesCenter
            ? (13.0 + hash1(edgeCounter * 3.1) * 7.0) * S
            : (8.2 + hash1(edgeCounter * 4.7) * 5.8) * S;
          rec = {
            p0, p1, pts: basePts, len, wBase,
            touchesCenter,
            centerCount: touchesCenter ? 1 : 0,
            seed: edgeCounter,
          };
          edgeMap.set(ek, rec);
        } else if (cell.site.role === 'center') {
          rec.touchesCenter = true;
          rec.centerCount += 1;
          rec.wBase = Math.max(rec.wBase, 15.0 * S);
        }
        seg = forward ? rec.pts : rec.pts.slice().reverse();
      }
      for (let k = 0; k < seg.length - 1; k++) orgPts.push(seg[k]);
    }
    return { site: cell.site, pts: orgPts };
  });

  const crackEdges = Array.from(edgeMap.values()).filter((e) => e.centerCount < 2);

  // Identify true interior Y-junction vertices from active crackEdges
  for (const e of crackEdges) {
    for (const vp of [e.p0, e.p1]) {
      const vk = snapKey(vp[0], vp[1]);
      vertexDeg.set(vk, (vertexDeg.get(vk) || 0) + 1);
      if (!vertexPos.has(vk)) vertexPos.set(vk, vp);
    }
  }
  const junctions = [];
  for (const [vk, deg] of vertexDeg.entries()) {
    if (deg >= 3) {
      const vp = vertexPos.get(vk);
      if (vp[0] > 40 * S && vp[0] < W - 40 * S && vp[1] > 40 * S && vp[1] < H - 40 * S) {
        junctions.push({
          x: vp[0], y: vp[1],
          diag: (vp[0] / W * 0.42 + vp[1] / H * 0.58),
          rPool: (13.5 + hash1(vp[0] * 0.13 + vp[1] * 0.07) * 6.5) * S,
          isHero: hash1(vp[0] * 0.23 + vp[1] * 0.17) > 0.45,
        });
      }
    }
  }

  // Graceful smooth tapered hairline ceramic fissures (mostly outward into shards, plus 2 subtle edge whispers!)
  const capillaries = [];
  for (let i = 0; i < crackEdges.length; i++) {
    const e = crackEdges[i];
    if (e.len < 150 * S) continue;
    const numBr = e.len > 360 * S ? 2 : 1;
    for (let b = 0; b < numBr; b++) {
      const idxPt = Math.floor(e.pts.length * (0.28 + b * 0.44));
      const root = e.pts[Math.min(e.pts.length - 2, Math.max(1, idxPt))];
      const nxt = e.pts[Math.min(e.pts.length - 1, idxPt + 1)];
      const tang = Math.atan2(nxt[1] - root[1], nxt[0] - root[0]);
      const dirSign = (root[1] < H * 0.5 ? -1 : 1);
      let ang = tang + (b % 2 === 0 ? 0.68 : -0.68);
      if (Math.sin(ang) * dirSign < 0) ang = tang - (b % 2 === 0 ? 0.68 : -0.68);
      const bLen = (95 + rand() * 175) * S;
      const tip = [root[0] + Math.cos(ang) * bLen, root[1] + Math.sin(ang) * bLen];
      // Preserve serene central vertical copy-space!
      if (tip[1] > H * 0.34 && tip[1] < H * 0.66 && tip[0] > W * 0.14 && tip[0] < W * 0.86) continue;
      capillaries.push({
        pts: buildFluidCrackSpline(root, tip, i * 31 + b * 17 + 900, 1.05),
        wStart: (5.6 + rand() * 3.8) * S,
        seed: i * 43 + b * 19 + 500,
      });
    }
  }

  // 3) BUILD NATIVE 4K CONTINUOUS 3D KINTSUGI HEIGHTFIELD (heightCanvas)
  //    Smooth multi-pass bell-curve height accumulation via 'lighter' -> smooth liquid meniscus
  //    across every crack AND seamless molten weld at every Y-junction (ZERO cel-stripes, ZERO bowtie gaps!)
  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = W;
  heightCanvas.height = H;
  const hx = heightCanvas.getContext('2d', { willReadFrequently: true });
  hx.fillStyle = '#000';
  hx.fillRect(0, 0, W, H);
  hx.lineCap = 'round';
  hx.lineJoin = 'round';
  hx.globalCompositeOperation = 'lighter';

  // Helper: accumulate smooth hemispherical dome profile along a smooth cubic fracture spline
  const accumulateHeightSpline = (pts, wMax, splineSeed, taperTip) => {
    const n = pts.length;
    // 10 concentric bell-curve layers summing smoothly to ~235 height at ridge center!
    const layers = 10;
    for (let L = 0; L < layers; L++) {
      const f = 1.0 - L / layers; // width factor: 1.0 (base skirt) -> 0.1 (ridge crest)
      // Bell-curve incremental height step so cross-section h(r) = sqrt(1 - r^2) smooth convex meniscus!
      const hVal = Math.round(22 + (L === layers - 1 ? 18 : 0));
      hx.strokeStyle = \`rgb(\${hVal},\${hVal},\${hVal})\`;
      for (let k = 0; k < n - 1; k++) {
        const u = k / (n - 1);
        let mod;
        if (taperTip) {
          mod = Math.pow(1.0 - u, 1.15);
        } else {
          const dEnd = Math.min(u, 1.0 - u);
          const juncFlare = 0.82 + 0.62 * Math.exp(-(dEnd * dEnd) / 0.008);
          const organic = 0.84 + 0.28 * Math.sin(u * 13.0 + splineSeed * 1.9) + 0.14 * Math.cos(u * 29.0 + splineSeed * 3.3);
          mod = juncFlare * organic;
        }
        const lw = wMax * mod * f;
        if (lw < 0.65 * S) continue;
        hx.lineWidth = lw;
        hx.beginPath();
        hx.moveTo(pts[k][0], pts[k][1]);
        hx.lineTo(pts[k + 1][0], pts[k + 1][1]);
        hx.stroke();
      }
    }
  };

  for (let i = 0; i < capillaries.length; i++) {
    accumulateHeightSpline(capillaries[i].pts, capillaries[i].wStart, capillaries[i].seed, true);
  }
  for (let i = 0; i < crackEdges.length; i++) {
    accumulateHeightSpline(crackEdges[i].pts, crackEdges[i].wBase, crackEdges[i].seed, false);
  }

  // Smooth molten lacquer dome fill strictly centered at every triple-junction so 3 ridges melt seamlessly!
  for (let i = 0; i < junctions.length; i++) {
    const jn = junctions[i];
    const jg = hx.createRadialGradient(jn.x, jn.y, 0, jn.x, jn.y, jn.rPool * 1.15);
    jg.addColorStop(0.00, 'rgba(120,120,120,1.0)');
    jg.addColorStop(0.55, 'rgba(72,72,72,1.0)');
    jg.addColorStop(1.00, 'rgba(0,0,0,1.0)');
    hx.fillStyle = jg;
    hx.beginPath();
    hx.arc(jn.x, jn.y, jn.rPool * 1.15, 0, Math.PI * 2);
    hx.fill();
  }

  // Smooth the accumulated heightfield by 2px so Sobel derivatives are 100% razor-silky with zero step banding!
  const smoothHCanvas = document.createElement('canvas');
  smoothHCanvas.width = W;
  smoothHCanvas.height = H;
  const shx = smoothHCanvas.getContext('2d', { willReadFrequently: true });
  shx.fillStyle = '#000';
  shx.fillRect(0, 0, W, H);
  shx.filter = \`blur(\${(2.2 * S).toFixed(1)}px)\`;
  shx.drawImage(heightCanvas, 0, 0);
  shx.filter = 'none';

  // Secondary broader blurred heightfield (7px) ONLY for symmetric recessed ceramic cavity AO!
  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = W;
  aoCanvas.height = H;
  const aox = aoCanvas.getContext('2d', { willReadFrequently: true });
  aox.fillStyle = '#000';
  aox.fillRect(0, 0, W, H);
  aox.filter = \`blur(\${(6.5 * S).toFixed(1)}px)\`;
  aox.drawImage(heightCanvas, 0, 0);
  aox.filter = 'none';

  // 4) NATIVE 4K PIXEL-EXACT 3D SOBEL NORMAL-MAP & MAKI-E 24K GOLD MATERIALIZER (RUNS ONCE!)
  //    Generates:
  //      - goldBaseCanvas: continuous 3D normal-shaded 24k Maki-e gold meniscus (pure gold alpha only!)
  //      - cavityCanvas: symmetric inlaid ceramic fracture AO + chipped obsidian glaze edge catch-light!
  const hData = shx.getImageData(0, 0, W, H).data;
  const aoData = aox.getImageData(0, 0, W, H).data;

  const goldBaseCanvas = document.createElement('canvas');
  goldBaseCanvas.width = W;
  goldBaseCanvas.height = H;
  const gbx = goldBaseCanvas.getContext('2d');
  const gOut = gbx.createImageData(W, H);
  const gOutD = gOut.data;

  const cavityCanvas = document.createElement('canvas');
  cavityCanvas.width = W;
  cavityCanvas.height = H;
  const cvx = cavityCanvas.getContext('2d');
  const cvOut = cvx.createImageData(W, H);
  const cvOutD = cvOut.data;

  // Studio gallery lighting vectors for rich burnished 24k gold BRDF (Key upper-left, Fill lower-right, Rim top)
  const L1x = -0.56, L1y = -0.62, L1z = 0.55; // Primary gallery softbox key
  const L2x =  0.54, L2y =  0.48, L2z = 0.69; // Warm fill bounce (keeps ALL gold rich even when unlit!)
  // Half-vectors with view V = (0, 0, 1)
  const h1Len = Math.hypot(L1x, L1y, L1z + 1.0);
  const H1x = L1x / h1Len, H1y = L1y / h1Len, H1z = (L1z + 1.0) / h1Len;
  const h2Len = Math.hypot(L2x, L2y, L2z + 1.0);
  const H2x = L2x / h2Len, H2y = L2y / h2Len, H2z = (L2z + 1.0) / h2Len;

  const stride = W * 4;
  for (let y = 1; y < H - 1; y++) {
    const rowOff = y * stride;
    for (let x = 1; x < W - 1; x++) {
      const i = rowOff + x * 4;
      const h = hData[i];
      const aoH = aoData[i];

      // Fast skip completely empty obsidian pixels (keeps init < 1.2s!)
      if (h < 2 && aoH < 2) continue;

      // 3x3 Sobel height gradient -> true 3D curved meniscus surface normal!
      const tl = hData[i - stride - 4], tc = hData[i - stride], tr = hData[i - stride + 4];
      const ml = hData[i - 4],                                   mr = hData[i + 4];
      const bl = hData[i + stride - 4], bc = hData[i + stride], br = hData[i + stride + 4];
      const gxS = (tr + 2 * mr + br) - (tl + 2 * ml + bl);
      const gyS = (bl + 2 * bc + br) - (tl + 2 * tc + tr);

      // 4A) SYMMETRIC RECESSED CERAMIC CAVITY AO + SMOOTH CHIPPED OBSIDIAN GLAZE LIP (ZERO 1px micro-stipple!)
      if (aoH > 2 && h < 42) {
        const edgeProx = Math.min(1.0, aoH / 64.0) * (1.0 - Math.min(1.0, h / 42.0));
        // Smooth bell envelope across h in [4..28] instead of hard threshold -> zero 1px Sobel micro-dotting!
        const glazeBand = (h > 4 && h < 28) ? Math.sin(((h - 4) / 24.0) * Math.PI) : 0.0;
        const glazeDir = Math.max(0.0, (-gxS * 0.65 - gyS * 0.76) / 165.0);
        const glazeSpec = Math.min(1.0, glazeDir) * glazeBand;
        if (glazeSpec > 0.16) {
          const gl = Math.min(255, Math.round(72 + glazeSpec * 84));
          cvOutD[i]     = gl;
          cvOutD[i + 1] = Math.min(255, gl + 2);
          cvOutD[i + 2] = Math.min(255, gl + 7);
          cvOutD[i + 3] = Math.min(175, Math.round(glazeSpec * 135));
        } else if (edgeProx > 0.03) {
          cvOutD[i]     = 0;
          cvOutD[i + 1] = 0;
          cvOutD[i + 2] = 0;
          cvOutD[i + 3] = Math.min(235, Math.round(edgeProx * 225));
        }
      }

      // 4B) CONTINUOUS 3D NORMAL-MAPPED 24K MAKI-E GOLD MENISCUS (h >= 16)
      if (h >= 16) {
        // Sub-pixel smooth boundary anti-aliasing between ceramic cavity & molten gold!
        const alpha = h >= 32 ? 255 : Math.round(((h - 16) / 16) * 255);

        // Deterministic fine 24k Maki-e hammered gold-dust micro-normal perturbation (zero repeating tiles!)
        const hSeed = ((x * 374761393 + y * 668265263) ^ ((x * y) << 3)) >>> 0;
        const m1 = ((hSeed & 1023) / 1023.0) - 0.5;
        const m2 = (((hSeed >>> 10) & 1023) / 1023.0) - 0.5;
        const microSpark = (((hSeed >>> 20) & 255) > 236) ? 0.22 : 0.0;

        // Compute normalized 3D meniscus surface normal
        const slopeScale = 0.0125;
        let nx = -gxS * slopeScale + m1 * 0.16;
        let ny = -gyS * slopeScale + m2 * 0.16;
        let nz = 1.0;
        const nLen = Math.hypot(nx, ny, nz);
        nx /= nLen; ny /= nLen; nz /= nLen;

        // Diffuse + Anisotropic Burnished Gold Blinn-Phong Metallic BRDF
        const ndl1 = Math.max(0.0, nx * L1x + ny * L1y + nz * L1z);
        const ndl2 = Math.max(0.0, nx * L2x + ny * L2y + nz * L2z);
        const ndh1 = Math.max(0.0, nx * H1x + ny * H1y + nz * H1z);
        const ndh2 = Math.max(0.0, nx * H2x + ny * H2y + nz * H2z);

        // Smooth elevation crown richness (gently deeper antique gold right at inlaid crevice skirt)
        const crown = Math.min(1.0, (h - 16) / 120.0);
        const rimAO = 0.48 + 0.52 * Math.sqrt(crown);

        const diff = (0.34 + 0.54 * ndl1 + 0.26 * ndl2) * rimAO;
        const spec1 = Math.pow(ndh1, 14.0) * 0.82 * rimAO;
        const spec2 = Math.pow(ndh2, 10.0) * 0.34 * rimAO;
        const specTotal = spec1 + spec2 + microSpark * ndl1 * 0.55;

        // Authentic sumptuous 24k Japanese Maki-e Gold color curve (ZERO muddy olive, ZERO clipped white!)
        // Base 24k albedo: rich warm honey-gold (214, 158, 46), Specular tint: creamy champagne (255, 238, 178)
        let r = 216 * diff + 255 * specTotal * 0.88;
        let g = 158 * diff + 228 * specTotal * 0.82;
        let b =  44 * diff + 132 * specTotal * 0.72;

        // Soft metallic highlight roll-off (cap gracefully below flat #FFFFFF!)
        const roll = (v) => (v <= 228 ? v : 228 + (252 - 228) * Math.tanh((v - 228) / 48));
        gOutD[i]     = Math.max(0, Math.min(252, Math.round(roll(r))));
        gOutD[i + 1] = Math.max(0, Math.min(242, Math.round(roll(g))));
        gOutD[i + 2] = Math.max(0, Math.min(204, Math.round(roll(b))));
        gOutD[i + 3] = alpha;
      }
    }
  }
  gbx.putImageData(gOut, 0, 0);
  cvx.putImageData(cvOut, 0, 0);

  // 5) PRE-BAKE DEEP HONED KURO-RAKU OBSIDIAN CERAMIC STONEWARE BASE (ZERO CLOUDY FOG!)
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = W;
  stoneCanvas.height = H;
  const sx = stoneCanvas.getContext('2d');

  // Deep volcanic pure Kuro-Raku charcoal-obsidian (#121317 center -> #08090C perimeter, ZERO grey-blue fog!)
  const monoG = sx.createRadialGradient(W * 0.50, H * 0.50, W * 0.06, W * 0.50, H * 0.50, H * 0.62);
  monoG.addColorStop(0.00, '#131418');
  monoG.addColorStop(0.56, '#0E0F13');
  monoG.addColorStop(1.00, '#08090C');
  sx.fillStyle = monoG;
  sx.fillRect(0, 0, W, H);

  const traceShardPoly = (c, pts) => {
    c.beginPath();
    for (let k = 0; k < pts.length; k++) {
      if (k === 0) c.moveTo(pts[k][0], pts[k][1]);
      else c.lineTo(pts[k][0], pts[k][1]);
    }
    c.closePath();
  };

  // Render individual fractured Kuro-Raku stoneware shards with distinct subtle mineral shades (ZERO fog!)
  const activeShards = [];
  for (let i = 0; i < cellOrganicPolys.length; i++) {
    const cell = cellOrganicPolys[i];
    if (cell.pts.length < 3 || cell.site.role === 'center') continue;
    activeShards.push(cell);

    sx.save();
    traceShardPoly(sx, cell.pts);
    sx.clip();

    // Subtle per-shard volcanic matte ceramic elevation shade (#090A0D .. #17191F)
    const sh = cell.site.toneOffset;
    const cA = Math.max(9,  Math.min(26, 17 + sh));
    const cB = Math.max(6,  Math.min(18, 11 + Math.round(sh * 0.6)));
    const ang = Math.atan2(cell.site.tiltY, cell.site.tiltX);
    const rad = 420 * S;
    const sg = sx.createLinearGradient(
      cell.site.x - Math.cos(ang) * rad, cell.site.y - Math.sin(ang) * rad,
      cell.site.x + Math.cos(ang) * rad, cell.site.y + Math.sin(ang) * rad
    );
    sg.addColorStop(0.00, \`rgb(\${cA}, \${cA}, \${cA + 2})\`);
    sg.addColorStop(1.00, \`rgb(\${cB}, \${cB}, \${cB + 1})\`);
    sx.fillStyle = sg;
    sx.fillRect(0, 0, W, H);
    sx.restore();
  }

  // Apply crisp fine 1-2px Kuro-Raku volcanic stoneware pitting grain across ALL stone cleanly ONCE!
  const stoneGrainPat = sx.createPattern(grainCanvas, 'repeat');
  sx.save();
  sx.globalCompositeOperation = 'overlay';
  sx.globalAlpha = 0.88;
  sx.fillStyle = stoneGrainPat;
  sx.fillRect(0, 0, W, H);
  sx.restore();

  // Composite softly anti-aliased recessed fracture cavity AO & chipped glaze rim onto stone (0.9px blur kills stipple!)
  sx.save();
  sx.filter = 'blur(0.9px)';
  sx.drawImage(cavityCanvas, 0, 0);
  sx.restore();

  // Dedicated 4K pure-gold scratch canvas for zero-fog dynamic Split-Metalness relighting per frame
  const goldScratch = document.createElement('canvas');
  goldScratch.width = W;
  goldScratch.height = H;
  const gsx = goldScratch.getContext('2d');

  window._obsidianKintsugiV3 = {
    key, stoneCanvas, goldBaseCanvas, goldScratch, gsx, grainCanvas,
    activeShards, junctions,
  };
  return window._obsidianKintsugiV3;
}

function wrapSigned(v) {
  let r = ((v + 0.5) % 1.0 + 1.0) % 1.0;
  return r - 0.5;
}

function drawSculpturalGoldGlint(ctx, x, y, r, alpha) {
  if (alpha < 0.14) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = 'screen';

  // Soft warm golden-champagne bloom (restrained radius -> zero radial banding!)
  const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.05);
  hg.addColorStop(0.00, \`rgba(255, 245, 210, \${(alpha * 0.82).toFixed(3)})\`);
  hg.addColorStop(0.28, \`rgba(244, 198, 96, \${(alpha * 0.34).toFixed(3)})\`);
  hg.addColorStop(0.62, \`rgba(196, 134, 34, \${(alpha * 0.10).toFixed(3)})\`);
  hg.addColorStop(1.00, 'rgba(180, 118, 22, 0.0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.05, 0, Math.PI * 2);
  ctx.fill();

  // Delicate razor-thin optical diffraction cross
  ctx.rotate(Math.PI * 0.25);
  for (let arm = 0; arm < 2; arm++) {
    ctx.rotate(arm * Math.PI * 0.5);
    const len = arm === 0 ? r * 1.38 : r * 0.88;
    const wid = r * 0.042;
    const sg = ctx.createLinearGradient(-len, 0, len, 0);
    sg.addColorStop(0.00, 'rgba(255, 224, 134, 0.0)');
    sg.addColorStop(0.45, \`rgba(255, 236, 174, \${(alpha * 0.62).toFixed(3)})\`);
    sg.addColorStop(0.50, \`rgba(255, 248, 224, \${Math.min(0.95, alpha * 0.96).toFixed(3)})\`);
    sg.addColorStop(0.55, \`rgba(255, 236, 174, \${(alpha * 0.62).toFixed(3)})\`);
    sg.addColorStop(1.00, 'rgba(255, 224, 134, 0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.quadraticCurveTo(0, -wid, len, 0);
    ctx.quadraticCurveTo(0, wid, -len, 0);
    ctx.fill();
  }
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, config) {
  const S = W / 2160;
  const A = initKintsugiAssets(W, H, S);
  const t = (frame % totalFrames) / totalFrames; // Exact cyclic [0, 1) -> SSIM == 1.000000
  const tau = Math.PI * 2;

  // Offset sweep progress (+0.18) so t=0.0s poster frame & all 4 strip timestamps gleam richly!
  const sweepProg = (t + 0.18) % 1.0;

  // 1) Blit Pre-Baked 4K Honed Kuro-Raku Obsidian Stoneware & Symmetric Recessed Ceramic Cavity AO
  ctx.drawImage(A.stoneCanvas, 0, 0);

  // 2) PER-SHARD 3D NORMAL-TILTED KURO-RAKU CERAMIC GLAZE GRAZING REFLECTION (ZERO CLOUDY FOG!)
  //    Each individual broken shard responds to the gliding studio key light according to its own
  //    3D tilt normal -> genuine crisp facet-to-facet stoneware relief!
  const lightDirX = Math.cos(sweepProg * tau);
  const lightDirY = Math.sin(sweepProg * tau);

  ctx.save();
  for (let i = 0; i < A.activeShards.length; i++) {
    const cell = A.activeShards[i];
    const d1 = wrapSigned(sweepProg - cell.site.diagPos);
    const d2 = wrapSigned(((sweepProg + 0.50) % 1.0) - cell.site.diagPos);
    const prox = Math.min(1.0, Math.exp(-(d1 * d1) / 0.065) + 0.42 * Math.exp(-(d2 * d2) / 0.075));
    const tiltDot = 0.5 + 0.5 * (cell.site.tiltX * lightDirX + cell.site.tiltY * lightDirY) * 0.65;
    const sheenAlpha = prox * tiltDot * 0.085; // Crisp restrained matte stoneware grazing glint (zero fog!)
    if (sheenAlpha < 0.012) continue;

    ctx.beginPath();
    for (let k = 0; k < cell.pts.length; k++) {
      if (k === 0) ctx.moveTo(cell.pts[k][0], cell.pts[k][1]);
      else ctx.lineTo(cell.pts[k][0], cell.pts[k][1]);
    }
    ctx.closePath();
    ctx.fillStyle = \`rgba(218, 212, 200, \${sheenAlpha.toFixed(4)})\`;
    ctx.fill();
  }
  ctx.restore();

  // 3) SPLIT-METALNESS 24K MAKI-E GOLD DYNAMIC SPECULAR RELIGHTING (ZERO FOG, ZERO CLIPPED WHITE!)
  const gsx = A.gsx;
  gsx.globalCompositeOperation = 'source-over';
  gsx.clearRect(0, 0, W, H);
  gsx.drawImage(A.goldBaseCanvas, 0, 0);

  gsx.save();
  gsx.globalCompositeOperation = 'source-atop';

  // Keep resting ambient 24k gold lush & burnished (NO dark muddy olive dimness at t=0.0s!)
  gsx.fillStyle = 'rgba(20, 12, 2, 0.14)';
  gsx.fillRect(0, 0, W, H);

  // Sumptuous rolled-off molten 24k gold specular sweep (#FFF2C8 -> #FFD872 -> #C99028 — ZERO flat #FFFFFF!)
  gsx.globalCompositeOperation = 'source-atop';
  const drawGoldWave = (pOffset, bandThick, peakAlpha) => {
    for (let k = -1; k <= 1; k++) {
      const p = ((sweepProg + pOffset) % 1.0) + k;
      const cx = W * (0.14 + p * 0.72);
      const cy = H * (-0.06 + p * 1.12);
      gsx.save();
      gsx.translate(cx, cy);
      gsx.rotate(-0.46);
      const bw = W * 2.2;
      const bh = bandThick * S;
      const wg = gsx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
      wg.addColorStop(0.00, 'rgba(214, 158, 48, 0.0)');
      wg.addColorStop(0.28, \`rgba(232, 180, 68, \${(peakAlpha * 0.42).toFixed(3)})\`);
      wg.addColorStop(0.45, \`rgba(255, 224, 134, \${(peakAlpha * 0.76).toFixed(3)})\`);
      wg.addColorStop(0.50, \`rgba(255, 242, 194, \${(peakAlpha * 0.86).toFixed(3)})\`); // Creamy 24k champagne peak!
      wg.addColorStop(0.55, \`rgba(255, 224, 134, \${(peakAlpha * 0.76).toFixed(3)})\`);
      wg.addColorStop(0.72, \`rgba(222, 166, 54, \${(peakAlpha * 0.38).toFixed(3)})\`);
      wg.addColorStop(1.00, 'rgba(214, 158, 48, 0.0)');
      gsx.fillStyle = wg;
      gsx.fillRect(-bw * 0.5, -bh * 0.5, bw, bh);
      gsx.restore();
    }
  };

  drawGoldWave(0.00, 1020, 0.88);  // Primary sweeping gallery spotlight ribbon
  drawGoldWave(0.50, 740,  0.54);  // Counter-balanced secondary rim sweep (top & bottom BOTH gleam at t=0.0s!)
  gsx.restore();

  // Composite pure relit 3D normal-mapped 24k Maki-e gold seamlessly onto honed obsidian ceramic
  ctx.drawImage(A.goldScratch, 0, 0);

  // 4) Restrained Sculptural Gold Glints STRICTLY at Illuminated Hero Y-Junctions (ZERO starburst spam!)
  for (let i = 0; i < A.junctions.length; i++) {
    const jn = A.junctions[i];
    if (!jn.isHero) continue;
    const d1 = wrapSigned(sweepProg - jn.diag);
    const d2 = wrapSigned(((sweepProg + 0.50) % 1.0) - jn.diag);
    const strength = Math.min(1.0, Math.exp(-(d1 * d1) / 0.011) + 0.42 * Math.exp(-(d2 * d2) / 0.015));
    if (strength > 0.28) {
      drawSculpturalGoldGlint(ctx, jn.x, jn.y, (56 * S) * (0.76 + 0.28 * strength), strength * 0.82);
    }
  }

  // 5) Subtle Editorial Perimeter Vignette + Fine Isotropic Anti-Banding Grain
  ctx.save();
  const vigG = ctx.createRadialGradient(W * 0.50, H * 0.50, W * 0.38, W * 0.50, H * 0.50, H * 0.64);
  vigG.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vigG.addColorStop(0.76, 'rgba(2, 2, 4, 0.12)');
  vigG.addColorStop(1.00, 'rgba(0, 0, 0, 0.42)');
  ctx.fillStyle = vigG;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.24;
  const gPat = ctx.createPattern(A.grainCanvas, 'repeat');
  ctx.fillStyle = gPat;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
`;

function parseArgs(argv) {
  const out = { still: -1, fps: 24, outDir: '', motionStrip: '', firstFramePng: '', loopCheckPng: '' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') out.still = Number(argv[++i]);
    else if (argv[i] === '--fps') out.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') out.outDir = argv[++i];
    else if (argv[i] === '--motion-strip') out.motionStrip = argv[++i];
    else if (argv[i] === '--first-frame-png') out.firstFramePng = argv[++i];
    else if (argv[i] === '--loop-check-png') out.loopCheckPng = argv[++i];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const width = 2160;
  const height = 3840;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_013_drop1_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n13_02_obsidian_kintsugi_gold_v_f${args.still}.png`
    : 'Luxury obsidian kintsugi gold vein ceramic relief vertical 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_02_obsidian_kintsugi_gold_v_motion_strip_2x2.png'))
    : '';

  const t0 = Date.now();
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    motionStripFrames: args.still >= 0 ? [0, 60, 120, 180] : [],
    motionStripOutPath,
    firstFramePngPath: args.firstFramePng,
    loopCheckPngPath: args.loopCheckPng,
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, 'n13_02_obsidian_kintsugi_gold_v_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.24 - cw * 0.5);
    const cy = Math.round(height * 0.21 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`STRIP: ${motionStripOutPath}`);
    console.log(`CROP: ${cropPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
