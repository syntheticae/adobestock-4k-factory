// NonAI_012 Concept 8 (Round 2 Critic Upgrade — Three.js PBR 16:9 Native 4K, 180f @ 24fps = 7.5s):
// Luxury 3D Warm Walnut Smoked Amber Bronze Kinetic Acoustic Ribs 4K Loop (Cat 2: Architecture / Hospitality)
// - Critic fixes applied:
//   1. True 38% unobstructed matte smoked-umber acoustic wall panel on the left (clean vertical brushed-bronze
//      architectural divider trim separating calm copy-space from kinetic walnut acoustic ribs -> zero scalloped shadows!).
//   2. High-frequency 2048x1024 American walnut open-pore grain texture with UNIQUE per-slat UV offset & tone
//      variation (zero identical repeated 1D streaks across slats!) + precision 45-deg chamfered architectural ends.
//   3. Balanced dual warm studio lighting across full Y-span so ALL 3 smoked-amber bronze bars gleam evenly (zero blowout!).

export const meta = {
  id: 'n12_08_smoked_amber_ribs',
  title: 'Luxury 3D warm walnut smoked amber bronze acoustic ribs 4K loop',
  category: 2,
};

function createCrispWalnutPoreTextures(THREE, seed = 12089) {
  const W = 2048, H = 1024;
  let a = seed >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const cCol = document.createElement('canvas');
  cCol.width = W; cCol.height = H;
  const ctx = cCol.getContext('2d');
  ctx.fillStyle = '#6C4024';
  ctx.fillRect(0, 0, W, H);

  // Subtle organic quarter-sawn cathedral walnut tonal bands (multi-scale, non-sinusoidal!)
  for (let b = 0; b < 56; b++) {
    const y0 = rand() * H;
    const bh = 8 + rand() * 34;
    const g = ctx.createLinearGradient(0, y0, 0, y0 + bh);
    const dark = b % 3 === 0;
    g.addColorStop(0.0, 'rgba(60, 32, 16, 0)');
    g.addColorStop(0.5, dark ? 'rgba(42, 22, 11, 0.34)' : 'rgba(156, 98, 56, 0.24)');
    g.addColorStop(1.0, 'rgba(60, 32, 16, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, W, bh);
  }

  // Crisp fine 1px-2px longitudinal walnut wood fibers & authentic dark open timber pores!
  for (let i = 0; i < 4200; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 18 + rand() * 140;
    const isPore = i % 5 === 0;
    ctx.strokeStyle = isPore
      ? 'rgba(28, 14, 7, 0.48)'
      : (i % 2 === 0 ? 'rgba(176, 118, 72, 0.22)' : 'rgba(68, 38, 19, 0.28)');
    ctx.lineWidth = isPore ? 1.4 : 1.0;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + (rand() - 0.5) * 4.0, x + len, y + (rand() - 0.5) * 2.5);
    ctx.stroke();
  }

  // Matching fine timber pore bump/roughness map
  const cBump = document.createElement('canvas');
  cBump.width = 1024; cBump.height = 512;
  const bctx = cBump.getContext('2d');
  bctx.fillStyle = '#868686';
  bctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 3200; i++) {
    const x = rand() * 1024;
    const y = rand() * 512;
    const len = 12 + rand() * 90;
    bctx.strokeStyle = i % 4 === 0 ? 'rgba(48,48,48,0.65)' : 'rgba(178,178,178,0.35)';
    bctx.lineWidth = 1.1;
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x + len, y + (rand() - 0.5) * 1.5);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

function createChamferedArchitecturalSlat(THREE, length, height, depth, uOff, vOff) {
  // Precision architectural chamfered walnut acoustic slat (crisp milled edges -> ZERO pill-cap look!)
  const s = new THREE.Shape();
  const xL = -length * 0.5, xR = length * 0.5;
  const hy = height * 0.5;
  const cut = 0.032;
  s.moveTo(xL + cut, -hy);
  s.lineTo(xR, -hy);
  s.lineTo(xR, hy);
  s.lineTo(xL + cut, hy);
  s.lineTo(xL, hy - cut);
  s.lineTo(xL, -hy + cut);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: depth,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.024,
    bevelSegments: 4,
  });
  geo.center();

  // Unique per-slat UV offset & scale so EVERY SINGLE slat displays distinct authentic solid walnut grain!
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) * 0.16 + uOff, (pos.getY(i) + pos.getZ(i) * 0.5) * 0.85 + vOff);
  }
  uv.needsUpdate = true;
  return geo;
}

export function createScene(THREE, { width, height, renderer, helpers }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1f150f);

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.00;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'dark', intensity: 1.02 });

  const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 80);
  camera.position.set(-1.65, 0.0, 11.2);
  camera.lookAt(0.35, 0.0, 0.0);

  // Evenly balanced vertical twin warm gallery lights so top, mid & bottom smoked-bronze slats gleam uniformly!
  const keyTop = new THREE.DirectionalLight(0xffe6c4, 1.85);
  keyTop.position.set(4.5, 4.8, 8.2);
  keyTop.castShadow = true;
  keyTop.shadow.mapSize.set(4096, 4096);
  keyTop.shadow.camera.near = 2.0;
  keyTop.shadow.camera.far = 22.0;
  keyTop.shadow.camera.left = -6.5;
  keyTop.shadow.camera.right = 6.5;
  keyTop.shadow.camera.top = 5.2;
  keyTop.shadow.camera.bottom = -5.2;
  keyTop.shadow.bias = -0.0003;
  keyTop.shadow.normalBias = 0.022;
  keyTop.shadow.radius = 4.5;
  scene.add(keyTop);

  const keyBot = new THREE.DirectionalLight(0xffdcb2, 1.45);
  keyBot.position.set(4.2, -4.6, 8.2);
  scene.add(keyBot);

  const warmSide = new THREE.DirectionalLight(0xffcca0, 1.15);
  warmSide.position.set(-6.5, 0.5, 7.2);
  scene.add(warmSide);

  const hemi = new THREE.HemisphereLight(0xc89e7c, 0x2d1c12, 0.88);
  scene.add(hemi);

  const walnutTex = createCrispWalnutPoreTextures(THREE, 12089);
  const bronzeTex = helpers.createBrushedGoldTextures(THREE, { seed: 12083, size: 1024, baseRough: 78, spread: 20 });

  // Clean recessed dark acoustic backing behind the right timber slats
  const recessWall = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 16),
    new THREE.MeshStandardMaterial({ color: 0x160e0a, roughness: 0.88, metalness: 0.02 }),
  );
  recessWall.position.set(0, 0, -0.78);
  recessWall.receiveShadow = true;
  scene.add(recessWall);

  // Deliberate architectural matte smoked-umber plaster panel occupying the LEFT 38% (100% unobstructed copy-space!)
  // Elevated slightly ahead of slat ends so scalloped shadows NEVER bleed onto the copy-space panel!
  const panelMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x281b14),
    bumpMap: walnutTex.bumpMap,
    bumpScale: 0.004,
    roughness: 0.80,
    metalness: 0.04,
    envMapIntensity: 0.45,
  });
  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(6.8, 12.0, 1.35), panelMat);
  leftPanel.position.set(-4.35, 0, -0.08);
  leftPanel.receiveShadow = true;
  scene.add(leftPanel);

  // Precision vertical brushed smoked-bronze architectural edge molding framing the copy-space divider
  const amberBronzeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc48b54),
    metalness: 0.90,
    roughness: 0.30,
    roughnessMap: bronzeTex.roughnessMap,
    bumpMap: bronzeTex.bumpMap,
    bumpScale: 0.005,
    envMapIntensity: 1.08,
  });
  const dividerTrim = new THREE.Mesh(new THREE.BoxGeometry(0.055, 12.0, 1.42), amberBronzeMat);
  dividerTrim.position.set(-0.93, 0, -0.06);
  scene.add(dividerTrim);

  // 18 precision-milled horizontal solid walnut & smoked-amber bronze acoustic slats emerging from right 62%
  const rig = new THREE.Group();
  rig.position.set(3.55, 0.0, 0.0);
  scene.add(rig);

  const ribs = [];
  const count = 18;
  const tones = [0xffffff, 0xf2e2d2, 0xe8d4c0, 0xf7ece0];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const isBronze = (i === 4 || i === 9 || i === 13);
    const yBase = -3.45 + t * 6.90;
    const xBase = 0.25 + Math.sin(t * Math.PI * 1.6) * 0.42;
    const zBase = -0.22 + Math.sin(t * Math.PI) * 0.16;

    const geo = createChamferedArchitecturalSlat(
      THREE,
      10.8,
      isBronze ? 0.17 : 0.27,
      isBronze ? 0.72 : 0.68,
      (i * 0.37) % 1.0,
      (i * 0.29) % 1.0,
    );
    const mat = isBronze
      ? amberBronzeMat
      : new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(tones[i % tones.length]),
          map: walnutTex.map,
          bumpMap: walnutTex.bumpMap,
          bumpScale: 0.011,
          roughness: 0.56,
          metalness: 0.02,
          clearcoat: 0.22,
          clearcoatRoughness: 0.38,
          envMapIntensity: 0.85,
        });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(xBase, yBase, zBase);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rig.add(mesh);
    ribs.push({ mesh, xBase, zBase, phOff: i * 0.38 });
  }

  function update(u) {
    const ph = u * Math.PI * 2.0;
    for (const r of ribs) {
      const w = Math.sin(ph - r.phOff);
      r.mesh.position.z = r.zBase + w * 0.28;
      r.mesh.position.x = r.xBase + Math.cos(ph - r.phOff) * 0.18;
    }
    keyTop.position.x = 4.5 + Math.sin(ph) * 1.2;
    keyBot.position.x = 4.2 - Math.sin(ph) * 1.2;
  }

  return { scene, camera, update };
}
