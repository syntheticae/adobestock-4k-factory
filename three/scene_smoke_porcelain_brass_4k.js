// Museum-grade Three.js PBR 3D Reference Scene:
// Sculptural White Alabaster Architectural Fluted Fins & Brushed 24k Brass Trim (100% seamless loop)

export const meta = {
  id: 'smoke_porcelain_brass_3d',
  title: 'Minimalist white 3D sculptural marble louvers brass trim 4K loop',
  category: 8,
};

export function createScene(THREE, { renderer, width, height, helpers }) {
  const isVertical = height > width;
  renderer.toneMappingExposure = 1.18;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf8f6f2);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'light', intensity: 1.15 });

  // Clean architectural telephoto perspective camera (zero fish-eye distortion, rich depth)
  const camera = new THREE.PerspectiveCamera(isVertical ? 34 : 28, width / height, 0.1, 80);
  if (isVertical) {
    camera.position.set(0.4, 3.6, 13.8);
    camera.lookAt(0.0, 0.1, 0);
  } else {
    camera.position.set(1.1, 2.5, 11.4);
    camera.lookAt(-0.4, 0.0, 0);
  }

  // Calibrated directional studio lighting with crisp soft 4K architectural shadows
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.5);
  keyLight.position.set(-7.2, 10.5, 7.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 2.8;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -7.5;
  keyLight.shadow.camera.right = 7.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.00025;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe4ecf8, 1.05);
  rimLight.position.set(8.5, 5.5, 4.5);
  scene.add(rimLight);

  const hemi = new THREE.HemisphereLight(0xffffff, 0xe2ddd4, 0.85);
  scene.add(hemi);

  // Tactile PBR materials: Luminous Alabaster Porcelain + Brushed 24k Champagne Brass
  const marbleTex = helpers.createMarblePbrTextures(THREE, { seed: 404, size: 512, baseHex: '#fcfbf9', veinHex: '#e4dfd5' });
  const marbleMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: marbleTex.map,
    roughnessMap: marbleTex.roughnessMap,
    roughness: 0.72,
    metalness: 0.0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.30,
    envMapIntensity: 0.85,
  });

  const goldTex = helpers.createBrushedGoldTextures(THREE, { seed: 505, size: 256 });
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xe5c174),
    roughnessMap: goldTex.roughnessMap,
    roughness: 0.30,
    metalness: 0.94,
    clearcoat: 0.14,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.55,
  });

  // Back architectural plaster plinth wall
  const wallMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xfaf8f4),
    roughness: 0.85,
    metalness: 0.0,
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(36, 28), wallMat);
  backWall.position.set(0, 0, -2.4);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Full-bleed beveled architectural louver geometry (zero exposed bottom/top cut ends)
  const finShape = new THREE.Shape();
  const fw = 0.28;
  const fh = 11.2;
  finShape.moveTo(-fw / 2, -fh / 2);
  finShape.lineTo(fw / 2, -fh / 2);
  finShape.lineTo(fw / 2, fh / 2);
  finShape.lineTo(-fw / 2, fh / 2);
  finShape.closePath();

  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 1.35,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.048,
    bevelSegments: 4,
    curveSegments: 12,
  });
  finGeo.center();

  // Precision brushed 24k brass leading-edge inlay blade mounted on hero fins
  const inlayGeo = new THREE.BoxGeometry(0.042, fh + 0.06, 0.14);

  const root = new THREE.Group();
  root.rotation.z = isVertical ? -0.14 : -0.18;
  root.position.set(isVertical ? 0.0 : 0.75, 0, 0);
  scene.add(root);

  const finCount = isVertical ? 19 : 25;
  const spacing = 0.56;
  const fins = [];

  for (let i = 0; i < finCount; i++) {
    const t = i / (finCount - 1);
    const x = (i - (finCount - 1) / 2) * spacing;
    const pivot = new THREE.Group();
    pivot.position.set(x, 0, -0.35);

    const mesh = new THREE.Mesh(finGeo, marbleMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    pivot.add(mesh);

    // Every 4th hero architectural rib receives a restrained 24k brushed brass crest trim
    const isHero = i >= 3 && i <= finCount - 4 && i % 4 === 1;
    if (isHero) {
      const inlay = new THREE.Mesh(inlayGeo, brassMat);
      inlay.position.set(0.0, 0.0, 0.72);
      inlay.castShadow = true;
      pivot.add(inlay);
    }

    root.add(pivot);
    fins.push({ pivot, t, idx: i });
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const f of fins) {
      const w1 = Math.sin(phase - f.t * Math.PI * 2.2);
      const w2 = Math.sin(phase * 2.0 - f.t * Math.PI * 3.4) * 0.22;
      const wave = w1 + w2;
      // Graceful architectural twist + stepped wave relief (exact 2*pi periodicity)
      f.pivot.rotation.y = 0.36 + wave * 0.34;
      f.pivot.position.z = -0.35 + wave * 0.42;
      f.pivot.position.y = Math.cos(phase - f.t * Math.PI * 2.0) * 0.16;
    }
    keyLight.position.x = -7.5 + Math.sin(phase) * 0.65;
  }

  return { scene, camera, update };
}
