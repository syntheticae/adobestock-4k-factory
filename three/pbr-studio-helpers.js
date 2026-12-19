// Browser-side ESM helpers for museum-grade Three.js PBR 4K studio scenes.

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createStudioSoftboxEnv(THREE, renderer, {
  mode = 'light',
  intensity = 1.0,
  lightModeMetalBoost = false,
} = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const boostLightMetal = mode !== 'dark' && Boolean(lightModeMetalBoost);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(
    mode === 'dark' ? 0x0d1016 : (boostLightMetal ? 0xd2cbc0 : 0xdad4c9),
  );

  // Calibrated negative-fill architectural flags (rich metallic gradient roll-off; boosted dark flags for Linux SwiftShader light-mode parity!)
  const flagHex = mode === 'dark' ? 0x06080d : (boostLightMetal ? 0x26221d : 0x5c5347);
  const flagMat = new THREE.MeshBasicMaterial({ color: flagHex, side: THREE.DoubleSide });
  const flagPositions = [
    { pos: [0, 8.6, -2.2], rot: [Math.PI / 2.15, 0, 0], scale: [18, 2.4, 1] },
    { pos: [-7.8, 4.5, 4.0], rot: [0.28, Math.PI / 3.0, 0], scale: [9.5, 2.6, 1] },
    { pos: [8.8, 5.8, -4.5], rot: [0.24, -Math.PI / 3.8, 0], scale: [10.0, 2.4, 1] },
    ...(boostLightMetal
      ? [
          { pos: [-10.2, 3.2, -1.5], rot: [0.12, Math.PI / 2.2, 0], scale: [8.5, 4.2, 1] },
          { pos: [10.2, 3.8, 1.5], rot: [0.12, -Math.PI / 2.2, 0], scale: [8.5, 4.2, 1] },
        ]
      : []),
  ];
  for (const f of flagPositions) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flagMat);
    m.position.set(...f.pos);
    m.rotation.set(...f.rot);
    m.scale.set(...f.scale);
    envScene.add(m);
  }

  // Broad, smoothly graduated studio softboxes (eliminates pinpoint specular clipping on flat metallic tiles/gears!)
  const lightMult = boostLightMetal ? 1.18 * intensity : intensity;
  const boxes = mode === 'dark'
    ? [
        { pos: [-8.5, 7.6, 6.2], rot: [0.55, 0.72, 0], scale: [12.5, 6.5, 1], color: 0xffebd0, mult: 3.4 * intensity },
        { pos: [9.2, 4.8, -3.2], rot: [0.24, -1.08, 0], scale: [11.0, 5.5, 1], color: 0xcbe0ff, mult: 2.2 * intensity },
        { pos: [0, 10.8, 1.4], rot: [Math.PI / 2, 0, 0], scale: [18, 5.5, 1], color: 0xffe2b8, mult: 2.8 * intensity },
        { pos: [4.5, -2.5, 10.5], rot: [-0.15, Math.PI - 0.3, 0], scale: [13, 5.0, 1], color: 0xffd296, mult: 1.8 * intensity },
        { pos: [-4.5, -5.0, 8.5], rot: [-0.35, Math.PI + 0.4, 0], scale: [14, 5.0, 1], color: 0x6b5642, mult: 1.2 * intensity },
      ]
    : [
        { pos: [-8.4, 8.2, 6.0], rot: [0.55, 0.76, 0], scale: [13.5, 6.5, 1], color: 0xfff8ec, mult: 3.6 * lightMult },
        { pos: [9.2, 6.2, 5.0], rot: [0.34, -0.92, 0], scale: [12.0, 6.0, 1], color: 0xeef4ff, mult: 2.8 * lightMult },
        { pos: [0, 11.2, 4.8], rot: [Math.PI / 2.25, 0, 0], scale: [18, 5.5, 1], color: 0xfff3de, mult: 3.1 * lightMult },
        { pos: [2.4, 3.2, 12.2], rot: [0, Math.PI, 0], scale: [18, 7.5, 1], color: 0xffefd6, mult: 2.4 * intensity },
        { pos: [0, 2.0, -11.0], rot: [0, 0, 0], scale: [18, 6.5, 1], color: 0xf6f0e6, mult: 1.9 * intensity },
      ];

  for (const b of boxes) {
    const col = new THREE.Color(b.color).multiplyScalar(b.mult);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.position.set(...b.pos);
    mesh.rotation.set(...b.rot);
    mesh.scale.set(...b.scale);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, boostLightMetal ? 0.032 : 0.042);
  pmrem.dispose();
  return rt.texture;
}

export function createMarblePbrTextures(THREE, { seed = 101, size = 1024, baseHex = '#f5f2ec', veinHex = '#d8d2c6' } = {}) {
  const rand = mulberry32(seed);
  const cCol = document.createElement('canvas');
  cCol.width = size;
  cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Soft mineral clouding
  for (let i = 0; i < 48; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (0.10 + rand() * 0.24) * size;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(195, 184, 168, 0.11)');
    g.addColorStop(1, 'rgba(195, 184, 168, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Subtle architectural stone veins
  ctx.strokeStyle = veinHex;
  for (let v = 0; v < 16; v++) {
    ctx.beginPath();
    ctx.globalAlpha = 0.07 + rand() * 0.12;
    ctx.lineWidth = 0.8 + rand() * 2.2;
    let x = rand() * size;
    let y = 0;
    ctx.moveTo(x, y);
    const drift = (rand() - 0.5) * 1.4;
    while (y < size) {
      y += size / 24;
      x += drift * (size / 24) + (rand() - 0.5) * 18;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1.0;

  // Fine tactile stoneware ceramic mineral grain (visible & authentic at 4K 100% zoom!)
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  const cBump = document.createElement('canvas');
  cBump.width = size;
  cBump.height = size;
  const bctx = cBump.getContext('2d');
  const bImg = bctx.createImageData(size, size);
  const bd = bImg.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 10;
    const fine = rand() < 0.015 ? -14 : 0; // rare subtle organic stoneware mineral fleck
    d[i] = Math.max(0, Math.min(255, d[i] + n + fine));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n + fine));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n + fine));
    const bv = Math.max(0, Math.min(255, 128 + Math.round((rand() - 0.5) * 76) + fine * 2));
    bd[i] = bd[i + 1] = bd[i + 2] = bv;
    bd[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  // Satin matte roughness variation map
  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rctx = cRough.getContext('2d');
  rctx.fillStyle = '#9a9a9a'; // ~0.60 honed bisque ceramic
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 80; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (0.05 + rand() * 0.16) * size;
    const g = rctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(195, 195, 195, 0.24)');
    g.addColorStop(1, 'rgba(154, 154, 154, 0)');
    rctx.fillStyle = g;
    rctx.fillRect(0, 0, size, size);
  }

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap, bumpMap };
}

export function createBrushedGoldTextures(THREE, { seed = 202, size = 1024, baseRough = 78, spread = 24 } = {}) {
  const rand = mulberry32(seed);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const id = ctx.createImageData(size, size);
  const data = id.data;

  // True 1px fine anisotropic micro-brushed metal hairlines (zero thick blurry 20px bands!)
  for (let y = 0; y < size; y++) {
    const rowBase = baseRough + (rand() - 0.5) * spread * 1.4;
    let streak = 0;
    for (let x = 0; x < size; x++) {
      // Long horizontal micro-brush persistence along X
      streak = streak * 0.94 + (rand() - 0.5) * spread * 0.45;
      const v = Math.max(28, Math.min(220, Math.round(rowBase + streak)));
      const idx = (y * size + x) * 4;
      data[idx] = data[idx + 1] = data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(id, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(c);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(c);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { roughnessMap, bumpMap };
}

export function createRadialBrushedTextures(THREE, { seed = 411, size = 1024, baseRough = 82, spread = 26 } = {}) {
  const rand = mulberry32(seed);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = `rgb(${baseRough},${baseRough},${baseRough})`;
  ctx.fillRect(0, 0, size, size);

  // Authentic Swiss watchmaker circular-grained concentric brushing
  const cx = size * 0.5;
  const cy = size * 0.5;
  const maxR = Math.hypot(cx, cy);
  for (let r = 1; r < maxR; r += 1.2) {
    const v = Math.max(36, Math.min(210, Math.round(baseRough + (rand() - 0.5) * spread * 2.0)));
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const roughnessMap = new THREE.CanvasTexture(c);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  const bumpMap = new THREE.CanvasTexture(c);
  bumpMap.wrapS = bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  return { roughnessMap, bumpMap };
}

export function createGenevaStripesTextures(THREE, { seed = 551, size = 1024, baseHex = '#151a24', stripes = 14 } = {}) {
  const rand = mulberry32(seed);
  const cCol = document.createElement('canvas');
  cCol.width = size;
  cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rctx = cRough.getContext('2d');
  rctx.fillStyle = '#888888';
  rctx.fillRect(0, 0, size, size);

  // Authentic Swiss horology Cotes de Geneve vertical satin-ribbed watch mainplate
  const wStripe = size / stripes;
  for (let s = 0; s < stripes; s++) {
    const x0 = s * wStripe;
    const g = ctx.createLinearGradient(x0, 0, x0 + wStripe, 0);
    g.addColorStop(0.00, 'rgba(255,255,255,0.038)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.015)');
    g.addColorStop(0.84, 'rgba(0,0,0,0.08)');
    g.addColorStop(1.00, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = g;
    ctx.fillRect(x0, 0, wStripe, size);

    const rg = rctx.createLinearGradient(x0, 0, x0 + wStripe, 0);
    rg.addColorStop(0.00, '#6e6e6e');
    rg.addColorStop(0.50, '#969696');
    rg.addColorStop(1.00, '#787878');
    rctx.fillStyle = rg;
    rctx.fillRect(x0, 0, wStripe, size);

    // Subtle curved machine-turned micro-arcs inside each Geneva rib
    ctx.strokeStyle = 'rgba(220, 232, 255, 0.022)';
    ctx.lineWidth = 1.0;
    for (let y = -wStripe; y < size + wStripe; y += 6) {
      ctx.beginPath();
      ctx.arc(x0 + wStripe * 0.5, y, wStripe * 0.72, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
    }
  }

  // Ultra-fine bead-blasted matte micro-grain (zero blurry dust smudges!)
  const id = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < id.data.length; i += 4) {
    const n = (rand() - 0.5) * 4;
    id.data[i] = Math.max(0, Math.min(255, id.data[i] + n));
    id.data[i + 1] = Math.max(0, Math.min(255, id.data[i + 1] + n));
    id.data[i + 2] = Math.max(0, Math.min(255, id.data[i + 2] + n));
  }
  ctx.putImageData(id, 0, 0);

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 2);

  return { map, roughnessMap };
}

export function createSlateStoneTextures(THREE, {
  seed = 303,
  size = 1024,
  baseHex = '#23272e',
  veinHex = '#343a44',
  roughBase = 112,
  roughSpread = 34,
} = {}) {
  const rand = mulberry32(seed);
  const cCol = document.createElement('canvas');
  cCol.width = size;
  cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle fine horizontal brushed mineral striations (zero coarse stripes, zero bright white dots!)
  const id = ctx.createImageData(size, size);
  const d = id.data;
  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rctx = cRough.getContext('2d');
  const rId = rctx.createImageData(size, size);
  const rd = rId.data;

  // Parse base & vein colors for smooth natural blending
  const baseCol = new THREE.Color(baseHex);
  const veinCol = new THREE.Color(veinHex);
  for (let y = 0; y < size; y++) {
    const band = 0.5 + 0.5 * Math.sin(y * 0.045 + rand() * 0.25);
    const rowJitter = (rand() - 0.5) * 10;
    let streak = 0;
    for (let x = 0; x < size; x++) {
      streak = streak * 0.93 + (rand() - 0.5) * 12;
      const t = Math.max(0, Math.min(1, band * 0.45 + (streak + rowJitter) / 80 + 0.25));
      const idx = (y * size + x) * 4;
      d[idx] = Math.round((baseCol.r + (veinCol.r - baseCol.r) * t) * 255);
      d[idx + 1] = Math.round((baseCol.g + (veinCol.g - baseCol.g) * t) * 255);
      d[idx + 2] = Math.round((baseCol.b + (veinCol.b - baseCol.b) * t) * 255);
      d[idx + 3] = 255;

      const rv = Math.max(40, Math.min(220, Math.round(roughBase + (t - 0.5) * roughSpread * 2 + streak * 0.8)));
      rd[idx] = rd[idx + 1] = rd[idx + 2] = rv;
      rd[idx + 3] = 255;
    }
  }
  ctx.putImageData(id, 0, 0);
  rctx.putImageData(rId, 0, 0);

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(cRough);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap, bumpMap };
}
