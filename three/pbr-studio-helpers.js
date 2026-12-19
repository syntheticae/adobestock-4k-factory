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
  envScene.background = new THREE.Color(mode === 'dark' ? 0x080a0f : 0xdad7d0);

  // Warm architectural charcoal-bronze negative-fill studio flags (rich 24k contrast without black dead reflections)
  const flagMat = new THREE.MeshBasicMaterial({ color: mode === 'dark' ? 0x05070c : 0x564e42, side: THREE.DoubleSide });
  const flagPositions = [
    { pos: [0, 8.5, -2], rot: [Math.PI / 2.2, 0, 0], scale: [18, 2.2, 1] },
    { pos: [-7, 4.5, 4], rot: [0.3, Math.PI / 3, 0], scale: [9, 2.4, 1] },
    { pos: [8.5, 6.0, -5], rot: [0.25, -Math.PI / 4, 0], scale: [10, 2.2, 1] },
  ];
  for (const f of flagPositions) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flagMat);
    m.position.set(...f.pos);
    m.rotation.set(...f.rot);
    m.scale.set(...f.scale);
    envScene.add(m);
  }

  // Calibrated warm-key + cool-fill studio softboxes
  const boxes = mode === 'dark'
    ? [
        { pos: [-8, 7, 6], rot: [0.55, 0.7, 0], scale: [9, 5, 1], color: 0xfff0d4, mult: 4.5 * intensity },
        { pos: [9, 4, -4], rot: [0.2, -1.1, 0], scale: [8, 4, 1], color: 0xd4e2ff, mult: 2.4 * intensity },
        { pos: [0, 10, 0], rot: [Math.PI / 2, 0, 0], scale: [14, 3.2, 1], color: 0xffe4b8, mult: 3.0 * intensity },
      ]
    : [
        { pos: [-8, 8, 6], rot: [0.55, 0.75, 0], scale: [12, 6, 1], color: 0xfff9f0, mult: 3.8 * intensity },
        { pos: [9, 6, 5], rot: [0.35, -0.9, 0], scale: [11, 6, 1], color: 0xf4f7fc, mult: 3.0 * intensity },
        { pos: [0, 11, 5], rot: [Math.PI / 2.3, 0, 0], scale: [16, 4.5, 1], color: 0xfff6e8, mult: 3.1 * intensity },
        { pos: [2, 3, 12], rot: [0, Math.PI, 0], scale: [18, 8, 1], color: 0xfff4df, mult: 2.4 * intensity },
        { pos: [0, 2, -11], rot: [0, 0, 0], scale: [18, 6, 1], color: 0xf9f6f0, mult: 2.0 * intensity },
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

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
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
