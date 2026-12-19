// NonAI_011 Concept 4 (Wave 1 Three.js PBR Mesh — 16:9 Native 4K, 240f @ 24fps):
// Luxury 3D Charcoal Slate & Brushed Rose-Copper Architectural Chevron Wall Wave 4K Loop (Cat 8)
// - Interlocking precision-beveled 3D architectural chevron/herringbone stone slabs with recessed reveal shadow gaps
// - Deep honed volcanic charcoal slate + restrained satin brushed rose-copper hero accent blades
// - Deepened negative-fill studio softbox rig ensures copper bevels pop crisply on Linux SwiftShader
// - Smooth travelling diagonal kinetic breathing wave -> exact 2*pi periodicity (SSIM = 1.000000)

export const meta = {
  id: 'n11_04_copper_chevron',
  title: 'Luxury 3D charcoal slate copper chevron wall wave 4K loop',
  category: 8,
};

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 1.04;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0c10);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'dark', intensity: 1.05 });

  // Clean architectural telephoto camera gently angled across the chevron relief
  const camera = new THREE.PerspectiveCamera(25, width / height, 0.1, 80);
  camera.position.set(-1.35, -0.55, 11.8);
  camera.lookAt(0.35, 0.05, 0.0);

  // Calibrated directional warm key + cool architectural steel rim + soft 4096 shadows
  const keyLight = new THREE.DirectionalLight(0xffe6cc, 3.4);
  keyLight.position.set(7.4, 8.2, 7.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 2.4;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -8.5;
  keyLight.shadow.camera.right = 8.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.00025;
  keyLight.shadow.normalBias = 0.016;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xa8c6f0, 1.35);
  rimLight.position.set(-8.5, -3.5, 5.2);
  scene.add(rimLight);

  const copperFill = new THREE.PointLight(0xffad78, 5.2, 24, 1.8);
  copperFill.position.set(4.6, 2.8, 6.2);
  scene.add(copperFill);

  const hemi = new THREE.HemisphereLight(0xdbe5f4, 0x1a1410, 0.48);
  scene.add(hemi);

  // Materials: Tactile Honed Basalt Slate + Dark Anthracite + Brushed Rose-Copper Metallic
  const slateTex = helpers.createSlateStoneTextures(THREE, {
    seed: 711,
    size: 512,
    baseHex: '#25282f',
    veinHex: '#353a44',
    roughBase: 142,
    roughSpread: 36,
  });
  const slateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: slateTex.map,
    roughnessMap: slateTex.roughnessMap,
    bumpMap: slateTex.bumpMap,
    bumpScale: 0.012,
    roughness: 0.68,
    metalness: 0.14,
    clearcoat: 0.12,
    clearcoatRoughness: 0.36,
    envMapIntensity: 1.05,
  });

  const darkSlateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x1a1d23),
    roughnessMap: slateTex.roughnessMap,
    bumpMap: slateTex.bumpMap,
    bumpScale: 0.010,
    roughness: 0.56,
    metalness: 0.22,
    clearcoat: 0.18,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.15,
  });

  const brushedTex = helpers.createBrushedGoldTextures(THREE, { seed: 818, size: 256 });
  const copperMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xcf7f54),
    roughnessMap: brushedTex.roughnessMap,
    roughness: 0.31,
    metalness: 0.94,
    clearcoat: 0.14,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.38,
  });

  // Recessed deep matte obsidian architectural backing wall (creates rich reveal shadows between chevrons!)
  const backMat = new THREE.MeshStandardMaterial({ color: 0x090a0d, roughness: 0.92, metalness: 0.05 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), backMat);
  backWall.position.set(0, 0, -0.78);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Precision beveled parallelogram chevron plank geometry (interlocks cleanly with architectural reveal gap!)
  function makeChevronGeo(signDir) {
    const w = 1.04;
    const h = 0.37;
    const shear = 0.44 * signDir;
    const shape = new THREE.Shape();
    shape.moveTo(-w * 0.5, -h * 0.5 - shear * 0.5);
    shape.lineTo(w * 0.5, -h * 0.5 + shear * 0.5);
    shape.lineTo(w * 0.5, h * 0.5 + shear * 0.5);
    shape.lineTo(-w * 0.5, h * 0.5 - shear * 0.5);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.036,
      bevelSize: 0.030,
      bevelSegments: 3,
      curveSegments: 8,
    });
    geo.center();
    return geo;
  }

  // Thin brushed rose-copper architectural crest bar inlay on hero tiles
  function makeInlayGeo(signDir) {
    const w = 1.00;
    const h = 0.048;
    const shear = 0.42 * signDir;
    const shape = new THREE.Shape();
    shape.moveTo(-w * 0.5, -h * 0.5 - shear * 0.5);
    shape.lineTo(w * 0.5, -h * 0.5 + shear * 0.5);
    shape.lineTo(w * 0.5, h * 0.5 + shear * 0.5);
    shape.lineTo(-w * 0.5, h * 0.5 - shear * 0.5);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.010,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }

  const geoUp = makeChevronGeo(1);
  const geoDown = makeChevronGeo(-1);
  const inlayUp = makeInlayGeo(1);
  const inlayDown = makeInlayGeo(-1);

  const root = new THREE.Group();
  scene.add(root);

  const cols = 13;
  const rows = 16;
  const colStep = 1.18;
  const rowStep = 0.50;
  const tiles = [];

  for (let c = 0; c < cols; c++) {
    const isUp = (c & 1) === 0;
    const x = (c - (cols - 1) * 0.5) * colStep;
    for (let r = 0; r < rows; r++) {
      const y = (r - (rows - 1) * 0.5) * rowStep + (isUp ? 0.0 : 0.0);
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);

      // Restrained editorial copper balance: solid rose-copper accent ribs along sweeping architectural bands
      // Keep left copy-space zone (c < 4) calmer dark slate so white/gold headlines pop effortlessly!
      const bandMetric = (c * 2 + r) % 9;
      const isSolidCopper = c >= 4 && bandMetric === 0 && (r % 2 === 0);
      const hasCopperTrim = !isSolidCopper && c >= 3 && bandMetric === 4;

      const mat = isSolidCopper ? copperMat : ((c + r) % 2 === 0 ? slateMat : darkSlateMat);
      const mesh = new THREE.Mesh(isUp ? geoUp : geoDown, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pivot.add(mesh);

      if (hasCopperTrim) {
        const trim = new THREE.Mesh(isUp ? inlayUp : inlayDown, copperMat);
        trim.position.set(0, 0, 0.21);
        trim.castShadow = true;
        pivot.add(trim);
      }

      root.add(pivot);
      tiles.push({
        pivot,
        c,
        r,
        isUp,
        diagPhase: c * 0.42 + r * 0.28,
        ampScale: c < 4 ? 0.55 : 1.0,
      });
    }
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const t of tiles) {
      const w1 = Math.sin(phase - t.diagPhase);
      const w2 = Math.sin(phase * 2.0 - t.diagPhase * 1.4) * 0.24;
      const wave = (w1 + w2) * t.ampScale;
      t.pivot.position.z = wave * 0.22;
      t.pivot.rotation.y = (t.isUp ? 0.14 : -0.14) + wave * 0.19;
      t.pivot.rotation.x = wave * 0.09;
    }
    // Gentle cyclic specular light sweep across rose-copper bevels
    keyLight.position.x = 7.4 + Math.sin(phase) * 1.8;
    keyLight.position.y = 8.2 + Math.cos(phase) * 1.1;
    copperFill.position.x = 3.2 + Math.cos(phase) * 2.4;
    copperFill.position.y = 1.8 + Math.sin(phase) * 1.4;
  }

  return { scene, camera, update };
}
