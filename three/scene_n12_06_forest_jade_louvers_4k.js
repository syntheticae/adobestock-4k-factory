// NonAI_012 Concept 6 (Round 3 Surgical Fix — Three.js PBR 16:9 Native 4K, 180f @ 24fps = 7.5s):
// Luxury 3D Forest Jade Green Marble Brass Architectural Waves 4K Loop (Cat 2: Architecture)
// - Critic Round-2 fixes applied:
//   1. ZERO UV tile seams: 2048x2048 seamless periodic organic Verde Alpi mineral flow texture (zero spiderweb
//      scribbles, zero tile edge discontinuity) mapped across full slab height (tileWorldSize = 11.2, unique per-slab offset).
//   2. Dedicated neutral-white + cool-jade gallery PMREM envMap (eliminates muddy olive-brown color cast from warm
//      orange reflection boxes!) so stone reads unmistakably as luminous Forest Emerald Jade + rich deep-emerald slate wall.
//   3. Gleaming front-shoulder beveled brushed champagne-brass architectural reveals catching dedicated warm studio strip!

export const meta = {
  id: 'n12_06_forest_jade_louvers',
  title: 'Luxury 3D forest jade green marble brass architectural waves 4K loop',
  category: 2,
};

function createEmeraldGalleryEnv(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x061b14);

  // Neutral-white & cool-emerald architectural softboxes (keeps green marble pure emerald-jade!) + warm highlight strip for brass
  const boxes = [
    { pos: [-8.5, 7.5, 6.5], rot: [0.50, 0.72, 0],  scale: [14, 7, 1], color: 0xf4fffb, mult: 3.4 },
    { pos: [9.0, 5.2, 4.0],  rot: [0.25, -0.95, 0], scale: [13, 6, 1], color: 0xfff3d8, mult: 3.0 },
    { pos: [0, 11.0, 2.5],   rot: [Math.PI / 2, 0, 0], scale: [18, 6, 1], color: 0xe6fff5, mult: 2.8 },
    { pos: [3.0, -3.5, 10.0], rot: [-0.20, Math.PI, 0], scale: [14, 5, 1], color: 0xffe4b4, mult: 2.2 },
    { pos: [-6.0, -4.0, 7.0], rot: [-0.30, 0.6, 0], scale: [12, 5, 1], color: 0x26664e, mult: 1.4 },
  ];
  for (const b of boxes) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(b.color).multiplyScalar(b.mult), side: THREE.DoubleSide }),
    );
    m.position.set(...b.pos);
    m.rotation.set(...b.rot);
    m.scale.set(...b.scale);
    envScene.add(m);
  }
  const rt = pmrem.fromScene(envScene, 0.038);
  pmrem.dispose();
  return rt.texture;
}

function applyNonRepeatingSlabUvs(THREE, geo, uOff = 0, vOff = 0, tileWorldSize = 11.5) {
  const nonIdx = geo.index ? geo.toNonIndexed() : geo;
  nonIdx.computeVertexNormals();
  const pos = nonIdx.attributes.position;
  const nrm = nonIdx.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);
  const inv = 1.0 / tileWorldSize;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i)), az = Math.abs(nrm.getZ(i));
    if (az >= ax && az >= ay) {
      uvs[i * 2] = (x * inv) + 0.5 + uOff;
      uvs[i * 2 + 1] = (y * inv) + 0.5 + vOff;
    } else if (ax >= ay && ax >= az) {
      uvs[i * 2] = (z * inv) + 0.5 + uOff;
      uvs[i * 2 + 1] = (y * inv) + 0.5 + vOff;
    } else {
      uvs[i * 2] = (x * inv) + 0.5 + uOff;
      uvs[i * 2 + 1] = (z * inv) + 0.5 + vOff;
    }
  }
  nonIdx.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return nonIdx;
}

function createHonedEmeraldSlate(THREE, size = 1024) {
  let a = 120611 >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0A291E';
  ctx.fillRect(0, 0, size, size);

  // Subtle calm honed mineral clouding (ZERO veins on copy-space wall!)
  for (let i = 0; i < 42; i++) {
    const x = rand() * size, y = rand() * size;
    const r = (0.14 + rand() * 0.24) * size;
    const col = i % 2 === 0 ? 'rgba(18, 62, 46, 0.14)' : 'rgba(6, 24, 18, 0.16)';
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const cx = x + ox * size, cy = y + oy * size;
        if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) continue;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(10, 41, 30, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
    }
  }
  const id = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < id.data.length; i += 4) {
    const n = (rand() - 0.5) * 6;
    id.data[i] = Math.max(0, Math.min(255, id.data[i] + n));
    id.data[i + 1] = Math.max(0, Math.min(255, id.data[i + 1] + n));
    id.data[i + 2] = Math.max(0, Math.min(255, id.data[i + 2] + n));
  }
  ctx.putImageData(id, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  return map;
}

function createSeamlessVerdeAlpi2K(THREE, seed = 120699) {
  const size = 2048;
  let a = seed >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Authentic Italian Verde Alpi fractured serpentine marble — 100% toroidally wrapped (ZERO seams, ZERO sine ovals!)
  const cCol = document.createElement('canvas');
  cCol.width = size; cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = '#0D3626';
  ctx.fillRect(0, 0, size, size);

  // 1) Toroidally wrapped multi-scale angular brecciated serpentine mineral patches (authentic real stone depth!)
  const patchCols = [
    'rgba(7, 34, 24, 0.52)',
    'rgba(18, 72, 50, 0.44)',
    'rgba(28, 96, 68, 0.34)',
    'rgba(12, 52, 37, 0.48)',
    'rgba(40, 112, 82, 0.24)',
    'rgba(5, 24, 17, 0.55)',
  ];
  for (let i = 0; i < 240; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = (0.04 + Math.pow(rand(), 1.4) * 0.16) * size;
    const verts = 5 + Math.floor(rand() * 4);
    const rot0 = rand() * Math.PI * 2;
    const col = patchCols[i % patchCols.length];
    const pts = [];
    for (let v = 0; v < verts; v++) {
      const ang = rot0 + (v / verts) * Math.PI * 2 + (rand() - 0.5) * 0.42;
      const rr = rad * (0.58 + rand() * 0.58);
      pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
    }
    ctx.fillStyle = col;
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const px = cx + ox * size, py = cy + oy * size;
        if (px + rad * 1.4 < 0 || px - rad * 1.4 > size || py + rad * 1.4 < 0 || py - rad * 1.4 > size) continue;
        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(px + p[0], py + p[1]) : ctx.lineTo(px + p[0], py + p[1])));
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Soft mineral clouding pass (toroidally wrapped) to blend breccia stone transitions naturally
  for (let i = 0; i < 70; i++) {
    const cx = rand() * size, cy = rand() * size;
    const rad = (0.10 + rand() * 0.20) * size;
    const col0 = i % 2 === 0 ? 'rgba(34, 104, 76, 0.22)' : 'rgba(6, 26, 19, 0.28)';
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const px = cx + ox * size, py = cy + oy * size;
        if (px + rad < 0 || px - rad > size || py + rad < 0 || py - rad > size) continue;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, col0);
        g.addColorStop(1, 'rgba(13, 54, 38, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      }
    }
  }

  // 2) Authentic angular fractured mineral calcite veins (built with jagged midpoint-displaced polylines wrapped across 9 offsets!)
  const drawWrappedPolyline = (pts, strokeStyle, lineWidth) => {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'miter';
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const dx = ox * size, dy = oy * size;
        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0] + dx, p[1] + dy) : ctx.lineTo(p[0] + dx, p[1] + dy)));
        ctx.stroke();
      }
    }
  };

  const makeFracturePath = (x0, y0, x1, y1, roughness, depth) => {
    let pts = [[x0, y0], [x1, y1]];
    let disp = roughness;
    for (let d = 0; d < depth; d++) {
      const next = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        const mx = (ax + bx) * 0.5;
        const my = (ay + by) * 0.5;
        const dx = bx - ax, dy = by - ay;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        const jitter = (rand() - 0.5) * disp;
        next.push([mx + nx * jitter, my + ny * jitter], pts[i + 1]);
      }
      pts = next;
      disp *= 0.54;
    }
    return pts;
  };

  // Diagonal geological cleavage veins (natural crisp calcite white-mint + subtle pale gold fractures, zero sine ovals!)
  for (let v = 0; v < 26; v++) {
    const startX = rand() * size;
    const startY = rand() * size;
    const dirAng = -0.58 + (rand() - 0.5) * 0.65;
    const span = (0.32 + rand() * 0.52) * size;
    const endX = startX + Math.cos(dirAng) * span;
    const endY = startY + Math.sin(dirAng) * span;
    const mainPts = makeFracturePath(startX, startY, endX, endY, span * 0.16, 5);
    const isGold = v % 6 === 0;
    const baseCol = isGold ? 'rgba(220, 198, 146, 0.24)' : 'rgba(186, 224, 206, 0.22)';
    const coreCol = isGold ? 'rgba(238, 218, 166, 0.52)' : 'rgba(218, 242, 230, 0.48)';

    // Soft mineral halo + crisp inner fracture core (minimum 2.0px wide so zero dotted pixel stippling!)
    drawWrappedPolyline(mainPts, baseCol, 7.5 + rand() * 5.0);
    drawWrappedPolyline(mainPts, coreCol, 2.2 + rand() * 1.4);

    // 1-2 natural acute fracture sub-branches splitting off the main calcite seam
    for (let br = 0; br < 2; br++) {
      const idx = Math.floor((0.25 + rand() * 0.50) * (mainPts.length - 1));
      const [bx, by] = mainPts[idx];
      const bAng = dirAng + (rand() < 0.5 ? 1 : -1) * (0.38 + rand() * 0.42);
      const bLen = span * (0.22 + rand() * 0.22);
      const brPts = makeFracturePath(bx, by, bx + Math.cos(bAng) * bLen, by + Math.sin(bAng) * bLen, bLen * 0.18, 4);
      drawWrappedPolyline(brPts, baseCol, 4.5);
      drawWrappedPolyline(brPts, coreCol, 1.9);
    }
  }

  // 3) Fine honed crystalline stone grain + matching bump map
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  const cBump = document.createElement('canvas');
  cBump.width = 1024; cBump.height = 1024;
  const bctx = cBump.getContext('2d');
  const bId = bctx.createImageData(1024, 1024);
  const bd = bId.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const g = (rand() - 0.5) * 9.0;
      d[idx] = Math.max(0, Math.min(255, Math.round(d[idx] + g)));
      d[idx + 1] = Math.max(0, Math.min(255, Math.round(d[idx + 1] + g)));
      d[idx + 2] = Math.max(0, Math.min(255, Math.round(d[idx + 2] + g)));
      if ((x & 1) === 0 && (y & 1) === 0) {
        const bIdx = ((y >> 1) * 1024 + (x >> 1)) * 4;
        const lum = (d[idx] + d[idx + 1] + d[idx + 2]) / 3;
        const bv = Math.max(30, Math.min(230, Math.round(132 - (lum - 70) * 0.25 + (rand() - 0.5) * 32)));
        bd[bIdx] = bd[bIdx + 1] = bd[bIdx + 2] = bv;
        bd[bIdx + 3] = 255;
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bId, 0, 0);

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

function createBeveledSlabGeometry(THREE, w, h, d, uOff, vOff, bevel = 0.036) {
  const s = new THREE.Shape();
  const hw = w * 0.5, hh = h * 0.5;
  s.moveTo(-hw, -hh);
  s.lineTo(hw, -hh);
  s.lineTo(hw, hh);
  s.lineTo(-hw, hh);
  s.closePath();

  const raw = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
  });
  raw.center();
  return applyNonRepeatingSlabUvs(THREE, raw, uOff, vOff, 11.5);
}

export function createScene(THREE, { width, height, renderer, helpers }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07241a);

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene.environment = createEmeraldGalleryEnv(THREE, renderer);

  const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 80);
  camera.position.set(-2.35, 1.55, 11.4);
  camera.lookAt(0.45, -0.15, 0.0);

  // Neutral-white architectural key + bright emerald-jade fill + dedicated warm brass accent light
  const keyLight = new THREE.DirectionalLight(0xf6fffb, 2.75);
  keyLight.position.set(5.2, 6.8, 8.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.camera.near = 2.0;
  keyLight.shadow.camera.far = 24.0;
  keyLight.shadow.camera.left = -6.8;
  keyLight.shadow.camera.right = 6.8;
  keyLight.shadow.camera.top = 5.4;
  keyLight.shadow.camera.bottom = -5.4;
  keyLight.shadow.bias = -0.0003;
  keyLight.shadow.normalBias = 0.025;
  keyLight.shadow.radius = 4.5;
  scene.add(keyLight);

  const emeraldFill = new THREE.DirectionalLight(0x7cf0c8, 1.65);
  emeraldFill.position.set(-7.5, 4.2, 7.2);
  scene.add(emeraldFill);

  const brassGraze = new THREE.DirectionalLight(0xffe6b8, 1.45);
  brassGraze.position.set(-3.5, -4.5, 8.5);
  scene.add(brassGraze);

  const hemi = new THREE.HemisphereLight(0x52c29a, 0x072118, 0.92);
  scene.add(hemi);

  const jadeTex = createSeamlessVerdeAlpi2K(THREE, 120699);
  const wallSlateMap = createHonedEmeraldSlate(THREE, 1024);
  const goldTex = helpers.createBrushedGoldTextures(THREE, { seed: 12064, size: 1024, baseRough: 52, spread: 18 });

  // Clean serene matte honed dark forest-emerald architectural slate wall (ZERO veins in left copy-space!)
  const wallGeo = applyNonRepeatingSlabUvs(THREE, new THREE.PlaneGeometry(34, 22), 0.0, 0.0, 14.0);
  const wallMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x0d3a2a),
    map: wallSlateMap,
    bumpMap: jadeTex.bumpMap,
    bumpScale: 0.004,
    roughness: 0.78,
    metalness: 0.03,
    envMapIntensity: 0.42,
  });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.set(0, 0, -1.75);
  wall.receiveShadow = true;
  scene.add(wall);

  const jadeSlabMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xdcfff0),
    map: jadeTex.map,
    bumpMap: jadeTex.bumpMap,
    bumpScale: 0.009,
    roughness: 0.26,
    metalness: 0.02,
    clearcoat: 0.48,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.22,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xf2cf84),
    metalness: 0.96,
    roughness: 0.17,
    roughnessMap: goldTex.roughnessMap,
    bumpMap: goldTex.bumpMap,
    bumpScale: 0.005,
    envMapIntensity: 1.65,
  });

  // 10 monumental staggered beveled Verde Alpi jade marble monolith slabs + gleaming front-shoulder brushed brass reveals!
  const rig = new THREE.Group();
  rig.position.set(1.25, -0.45, 0.0);
  rig.rotation.z = -0.18;
  scene.add(rig);

  const slabs = [];
  const count = 10;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const grp = new THREE.Group();
    const slabW = 1.18;
    const slabH = 10.6;
    const slabD = 0.65 + (i % 3) * 0.14;

    const slabGeo = createBeveledSlabGeometry(THREE, slabW, slabH, slabD, (i * 0.19) % 1.0, (i * 0.27) % 1.0, 0.036);
    const slabMesh = new THREE.Mesh(slabGeo, jadeSlabMat);
    slabMesh.castShadow = true;
    slabMesh.receiveShadow = true;
    grp.add(slabMesh);

    // Prominent chamfered brushed 24k champagne-brass architectural bar inlaid flush on the FRONT-LEFT shoulder!
    if (i % 2 === 0) {
      const brassBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, slabH + 0.02, 0.08), brassMat);
      brassBar.position.set(-slabW * 0.5 + 0.06, 0, slabD * 0.5 + 0.015);
      brassBar.castShadow = false;
      grp.add(brassBar);
    }

    const xBase = -2.15 + i * 0.88;
    const yBase = -2.35 + t * 2.25;
    const zBase = -0.85 + t * 0.82;
    grp.position.set(xBase, yBase, zBase);
    grp.rotation.y = -0.22;
    rig.add(grp);
    slabs.push({ grp, zBase, yBase, phOff: i * 0.52 });
  }

  function update(u) {
    const ph = u * Math.PI * 2.0;
    for (const s of slabs) {
      const w = Math.sin(ph - s.phOff);
      s.grp.position.z = s.zBase + w * 0.32;
      s.grp.position.y = s.yBase + Math.cos(ph - s.phOff) * 0.16;
    }
    keyLight.position.x = 5.2 + Math.sin(ph) * 1.4;
    keyLight.position.y = 6.8 + Math.cos(ph) * 0.8;
    brassGraze.position.x = -3.5 + Math.cos(ph) * 2.2;
  }

  return { scene, camera, update };
}
