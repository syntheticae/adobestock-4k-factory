// NonAI_011 Concept 6 (Wave 1 Three.js PBR Mesh — Native-First Vertical 9:16 2160x3840, 240f @ 24fps):
// Minimalist Warm Sand Sunlit Fluted Ceramic Columns & Brushed Brass Vertical 4K Loop (Cat 2: Buildings and Architecture)
// - Native-first portrait 9:16 architectural still-life sculpture (Aesop / Luxury Skincare / Editorial Vertical Hero)
// - Custom precision-fluted architectural ceramic cylinders (28 crisp concave flutes + beveled cap rims)
// - Restrained 24k brushed brass collar rings inlaid around stepped hero drums
// - Calm sunlit warm limestone plaster upper 34% vertical copy-space for mobile headlines & luxury brand logos
// - Pure periodic 2*pi harmonic counter-rotation & subtle breathing -> bit-exact SSIM = 1.000000

export const meta = {
  id: 'n11_06_fluted_ceramic_v',
  title: 'Minimalist warm sand fluted ceramic columns brass vertical 4K loop',
  category: 2,
};

function createFlutedColumnGeometry(THREE, {
  radius = 0.62,
  height = 5.2,
  flutes = 26,
  fluteDepth = 0.048,
} = {}) {
  const pts = flutes * 6;
  const shape = new THREE.Shape();
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * Math.PI * 2;
    const fPhase = (i % 6) / 6; // 0..1 within one flute
    // Crisp classical architectural concave channel with narrow sharp arris ridges
    const groove = Math.sin(fPhase * Math.PI);
    const r = radius - fluteDepth * Math.pow(groove, 0.72);
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.042,
    bevelSize: 0.028,
    bevelSegments: 3,
    curveSegments: 1,
  });
  // Extrude is along +Z; rotate so column axis is vertical (+Y) with top cap cleanly at y = 0!
  geo.rotateX(-Math.PI * 0.5);
  geo.translate(0, -height, 0);
  return geo;
}

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 1.14;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3ece1);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'light', intensity: 1.12 });

  // Native-first tall vertical telephoto framing: upper 34% clean warm plaster copy space!
  const camera = new THREE.PerspectiveCamera(27, width / height, 0.1, 80);
  camera.position.set(0.35, 3.85, 13.4);
  camera.lookAt(0.0, 0.62, 0.0);

  // Warm Mediterranean sunlit raking key casting deeper sculptural shadows across ceramic flutes & plaster wall!
  const keyLight = new THREE.DirectionalLight(0xfff1d8, 3.15);
  keyLight.position.set(-9.2, 8.8, 5.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 2.6;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 28;
  keyLight.shadow.camera.left = -5.5;
  keyLight.shadow.camera.right = 5.5;
  keyLight.shadow.camera.top = 7.5;
  keyLight.shadow.camera.bottom = -7.5;
  keyLight.shadow.bias = -0.00025;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  const coolFill = new THREE.DirectionalLight(0xe4edfc, 0.72);
  coolFill.position.set(8.6, 4.4, 5.0);
  scene.add(coolFill);

  const hemi = new THREE.HemisphereLight(0xfff9ef, 0xcab69b, 0.74);
  scene.add(hemi);

  // Materials: Sunlit Warm Travertine-Sand Ceramic + Soft Blush-Limestone + Brushed 24k Champagne Brass
  const sandTex = helpers.createMarblePbrTextures(THREE, {
    seed: 612,
    size: 512,
    baseHex: '#efe6d8',
    veinHex: '#d7c8b2',
  });
  const warmCeramicMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: sandTex.map,
    roughnessMap: sandTex.roughnessMap,
    roughness: 0.74,
    metalness: 0.0,
    clearcoat: 0.10,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.78,
  });

  const blushStoneTex = helpers.createMarblePbrTextures(THREE, {
    seed: 719,
    size: 512,
    baseHex: '#e4d3c1',
    veinHex: '#cab49d',
  });
  const blushCeramicMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: blushStoneTex.map,
    roughnessMap: blushStoneTex.roughnessMap,
    roughness: 0.78,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.45,
    envMapIntensity: 0.75,
  });

  const goldTex = helpers.createBrushedGoldTextures(THREE, { seed: 314, size: 256 });
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xf0cc7d),
    roughnessMap: goldTex.roughnessMap,
    roughness: 0.28,
    metalness: 0.90,
    clearcoat: 0.22,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.55,
  });

  // Seamless warm sunlit limestone plaster gallery wall backdrop (forms upper vertical copy space!)
  const wallMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xf4ede2),
    map: sandTex.map,
    roughness: 0.88,
    metalness: 0.0,
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 34), wallMat);
  backWall.position.set(0, 1.5, -2.85);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Curved semi-amphitheater stepped arrangement of 9 monumental fluted ceramic columns
  const columnSpecs = [
    // Back row (tall, framing upper-mid transition while keeping top 34% pristine!)
    { x: -1.85, z: -1.45, topY: 1.15, r: 0.62, flutes: 26, mat: blushCeramicMat, brass: false, revDir: 1, ph: 0.0 },
    { x: -0.62, z: -1.75, topY: 1.52, r: 0.66, flutes: 28, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 0.7 },
    { x:  0.68, z: -1.65, topY: 1.38, r: 0.64, flutes: 28, mat: blushCeramicMat, brass: false, revDir: 1, ph: 1.4 },
    { x:  1.88, z: -1.35, topY: 0.96, r: 0.60, flutes: 26, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 2.1 },
    // Mid row (sculptural rhythm across center)
    { x: -1.42, z: -0.25, topY: 0.34, r: 0.68, flutes: 28, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 2.8 },
    { x:  0.04, z: -0.45, topY: 0.66, r: 0.74, flutes: 30, mat: warmCeramicMat,  brass: true,  revDir: 1, ph: 3.5 },
    { x:  1.46, z: -0.18, topY: 0.22, r: 0.66, flutes: 28, mat: blushCeramicMat, brass: false, revDir: -1, ph: 4.2 },
    // Front plinth pedestals (grounding bottom frame cleanly with zero exposed bottom edges)
    { x: -0.82, z:  0.92, topY: -0.68, r: 0.70, flutes: 28, mat: blushCeramicMat, brass: false, revDir: 1, ph: 4.9 },
    { x:  0.86, z:  1.02, topY: -0.88, r: 0.72, flutes: 30, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 5.6 },
  ];

  const columns = [];
  for (const sp of columnSpecs) {
    const grp = new THREE.Group();
    grp.position.set(sp.x, sp.topY, sp.z);

    const colGeo = createFlutedColumnGeometry(THREE, {
      radius: sp.r,
      height: 6.4,
      flutes: sp.flutes,
      fluteDepth: sp.r * 0.072,
    });
    const mesh = new THREE.Mesh(colGeo, sp.mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    grp.add(mesh);

    // Smooth honed circular plinth crown disk + clean uninterrupted brushed 24k brass capital collar!
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(sp.r * 0.94, sp.r * 0.98, 0.10, 48),
      sp.mat,
    );
    crown.position.y = 0.04;
    crown.castShadow = true;
    crown.receiveShadow = true;
    grp.add(crown);

    // Continuous architectural brushed 24k brass necking ring wrapping cleanly OUTSIDE the beveled flute ridges (radius + 0.038 > radius + bevelSize 0.028!)
    if (sp.brass) {
      const brassR = sp.r + 0.042;
      const collarBand = new THREE.Mesh(
        new THREE.CylinderGeometry(brassR, brassR, 0.082, 64),
        brassMat,
      );
      collarBand.position.y = -0.24;
      collarBand.castShadow = true;
      collarBand.receiveShadow = true;
      grp.add(collarBand);

      const collarTopLip = new THREE.Mesh(
        new THREE.TorusGeometry(brassR, 0.015, 14, 64),
        brassMat,
      );
      collarTopLip.rotation.x = Math.PI * 0.5;
      collarTopLip.position.y = -0.199;
      grp.add(collarTopLip);

      const collarBotLip = new THREE.Mesh(
        new THREE.TorusGeometry(brassR, 0.015, 14, 64),
        brassMat,
      );
      collarBotLip.rotation.x = Math.PI * 0.5;
      collarBotLip.position.y = -0.281;
      grp.add(collarBotLip);
    }

    scene.add(grp);
    columns.push({ grp, sp });
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const c of columns) {
      // Exact periodic breathing + gentle oscillatory twist (100% pure function of u -> SSIM = 1.000000!)
      const breath = Math.sin(phase - c.sp.ph);
      c.grp.position.y = c.sp.topY + breath * 0.19;
      c.grp.rotation.y = c.sp.revDir * Math.sin(phase - c.sp.ph * 0.5) * 0.24;
    }
    // Subtle golden-hour sunlit raking light sweep across ceramic flutes & brass collars
    keyLight.position.x = -7.6 + Math.sin(phase) * 1.4;
    keyLight.position.z = 7.2 + Math.cos(phase) * 0.8;
  }

  return { scene, camera, update };
}
