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
} = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(mode === 'dark' ? 0x04060a : 0xd6d2ca);

  // Deep architectural negative-fill studio flags (high-contrast specular ribbons so 24k gold/copper pops on Linux SwiftShader)
  const flagMat = new THREE.MeshBasicMaterial({ color: mode === 'dark' ? 0x010204 : 0x1e1913, side: THREE.DoubleSide });
  const flagPositions = [
    { pos: [0, 8.2, -1.8], rot: [Math.PI / 2.15, 0, 0], scale: [20, 3.0, 1] },
    { pos: [-7.2, 4.2, 3.8], rot: [0.28, Math.PI / 3.1, 0], scale: [10.5, 3.2, 1] },
    { pos: [8.4, 5.6, -4.5], rot: [0.24, -Math.PI / 3.8, 0], scale: [11.5, 3.0, 1] },
    { pos: [-1.5, 3.0, 10.5], rot: [0.12, Math.PI, 0], scale: [14, 2.2, 1] },
  ];
  for (const f of flagPositions) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flagMat);
    m.position.set(...f.pos);
    m.rotation.set(...f.rot);
    m.scale.set(...f.scale);
    envScene.add(m);
  }

  // Calibrated high-dynamic-range warm-key + cool-fill studio softboxes for crisp metallic bevel glints
  const boxes = mode === 'dark'
    ? [
        { pos: [-8.2, 7.4, 5.8], rot: [0.55, 0.72, 0], scale: [9.5, 4.2, 1], color: 0xffecc8, mult: 6.2 * intensity },
        { pos: [9.2, 4.2, -3.6], rot: [0.22, -1.12, 0], scale: [8.0, 3.4, 1], color: 0xcbe0ff, mult: 3.1 * intensity },
        { pos: [0, 10.5, 0.8], rot: [Math.PI / 2, 0, 0], scale: [15, 2.4, 1], color: 0xffe0aa, mult: 4.4 * intensity },
        { pos: [4.2, 1.8, 10.2], rot: [0.08, Math.PI - 0.3, 0], scale: [8.5, 2.0, 1], color: 0xffd79a, mult: 2.8 * intensity },
      ]
    : [
        { pos: [-8.2, 8.2, 5.8], rot: [0.55, 0.76, 0], scale: [11.5, 4.8, 1], color: 0xfff8ec, mult: 4.8 * intensity },
        { pos: [9.0, 6.2, 4.8], rot: [0.34, -0.92, 0], scale: [10.0, 4.6, 1], color: 0xeef4ff, mult: 3.4 * intensity },
        { pos: [0, 11.2, 4.8], rot: [Math.PI / 2.25, 0, 0], scale: [16.5, 3.6, 1], color: 0xfff2dc, mult: 4.1 * intensity },
        { pos: [2.4, 3.2, 12.0], rot: [0, Math.PI, 0], scale: [16, 5.8, 1], color: 0xffefd4, mult: 2.9 * intensity },
        { pos: [0, 2.0, -11.0], rot: [0, 0, 0], scale: [17, 5.0, 1], color: 0xf7f3eb, mult: 2.1 * intensity },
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

  const rt = pmrem.fromScene(envScene, 0.028);
  pmrem.dispose();
  return rt.texture;
}

export function createSlateStoneTextures(THREE, {
  seed = 303,
  size = 512,
  baseHex = '#23272e',
  veinHex = '#343a44',
  roughBase = 112,
  roughSpread = 48,
} = {}) {
  const rand = mulberry32(seed);
  const cCol = document.createElement('canvas');
  cCol.width = size;
  cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Mineral sedimentary banding
  for (let i = 0; i < 65; i++) {
    const y = rand() * size;
    const h = 4 + rand() * 26;
    ctx.fillStyle = veinHex;
    ctx.globalAlpha = 0.06 + rand() * 0.14;
    ctx.fillRect(0, y, size, h);
  }
  // Fine tactile mineral speckle
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.9;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
    ctx.globalAlpha = 1.0;
    ctx.fillRect(x, y, r, r);
  }
  ctx.globalAlpha = 1.0;

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rctx = cRough.getContext('2d');
  rctx.fillStyle = `rgb(${roughBase},${roughBase},${roughBase})`;
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 80; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (0.05 + rand() * 0.16) * size;
    const v = Math.max(20, Math.min(235, roughBase + Math.round((rand() - 0.5) * roughSpread * 2)));
    const g = rctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
    g.addColorStop(1, `rgba(${roughBase},${roughBase},${roughBase},0)`);
    rctx.fillStyle = g;
    rctx.fillRect(0, 0, size, size);
  }

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(cRough);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap, bumpMap };
}

export function createMarblePbrTextures(THREE, { seed = 101, size = 512, baseHex = '#f5f2ec', veinHex = '#d8d2c6' } = {}) {
  const rand = mulberry32(seed);
  const cCol = document.createElement('canvas');
  cCol.width = size;
  cCol.height = size;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Soft mineral clouding
  for (let i = 0; i < 42; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (0.12 + rand() * 0.25) * size;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(210, 204, 194, 0.11)');
    g.addColorStop(1, 'rgba(210, 204, 194, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Whisper-thin diagonal architectural stone veins
  ctx.strokeStyle = veinHex;
  for (let v = 0; v < 14; v++) {
    ctx.beginPath();
    ctx.globalAlpha = 0.08 + rand() * 0.14;
    ctx.lineWidth = 0.8 + rand() * 2.1;
    let x = rand() * size;
    let y = 0;
    ctx.moveTo(x, y);
    const drift = (rand() - 0.5) * 1.4;
    while (y < size) {
      y += size / 24;
      x += drift * (size / 24) + (rand() - 0.5) * 14;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1.0;

  // Satin roughness variation map
  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rctx = cRough.getContext('2d');
  rctx.fillStyle = '#363636'; // ~0.21 satin porcelain
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 60; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (0.06 + rand() * 0.18) * size;
    const g = rctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(92, 92, 92, 0.22)');
    g.addColorStop(1, 'rgba(54, 54, 54, 0)');
    rctx.fillStyle = g;
    rctx.fillRect(0, 0, size, size);
  }

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap };
}

export function createBrushedGoldTextures(THREE, { seed = 202, size = 256 } = {}) {
  const rand = mulberry32(seed);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#383838'; // ~0.22 base satin gold roughness
  ctx.fillRect(0, 0, size, size);

  // Fine unidirectional brushed hairlines (zero circular moire!)
  for (let y = 0; y < size; y++) {
    const v = 46 + Math.floor(rand() * 34);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }
  const roughnessMap = new THREE.CanvasTexture(c);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 4);
  return { roughnessMap };
}
