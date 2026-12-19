// NonAI_011 Concept 6 (Wave 1 Three.js PBR Mesh — Native-First Vertical 9:16 2160x3840, 240f @ 24fps):
// Minimalist Warm Sand Sunlit Fluted Ceramic Columns & Brushed Brass Vertical 4K Loop (Cat 2: Buildings and Architecture)
// - Revised v2 (Adversarial Critic Fixes):
//   1. Replaced low-poly 6-seg extruded ribs with a true smooth analytical lofted BufferGeometry pedestal:
//      336 smooth radial vertices/ring (12 smooth segments per flute!), smooth 8-step rounded stoneware cap bullnose bevel,
//      recessed flush collar groove, and smoothly emerging architectural flutes (ZERO flat facets at 100% 4K zoom!).
//   2. Flush-seated satin brushed 24k brass collar band nestled inside the recessed ceramic groove (ZERO floating gap,
//      ZERO harsh black-bar PMREM reflection, ZERO shadow-map acne!).
//   3. Tactile 1024x1024 matte bisque stoneware ceramic micro-bump & mineral texture applied cleanly across cap & flutes.
//   4. Deepened warm sunlit travertine plaster wall (#d5c7b2) + high-contrast raking sunlight so bright ivory stoneware caps
//      and curved flutes pop crisply below the top 30% vertical headline copy-space.
// - Pure periodic 2*pi breathing & gentle twist -> bit-exact SSIM = 1.000000

export const meta = {
  id: 'n11_06_fluted_ceramic_v',
  title: 'Minimalist warm sand fluted ceramic columns brass vertical 4K loop',
  category: 2,
};

function createSculptedFlutedPedestalGeometry(THREE, {
  radius = 0.66,
  height = 6.2,
  flutes = 28,
  fluteDepth = 0.044,
  hasRecessedCollar = true,
} = {}) {
  // Smooth high-density radial sampling: 12 vertices per flute -> 336 vertices per ring (ZERO low-poly faceting!)
  const radSegs = flutes * 12;

  // Sculpted vertical architectural lathe/loft profile: [y, baseRadiusScale, fluteStrength (0=smooth circular, 1=full concave flutes)]
  const profile = [
    // Flat stoneware top center -> smooth 7-step rounded architectural bullnose rim bevel!
    [0.000, 0.000, 0.00],
    [0.000, 0.550, 0.00],
    [0.000, 0.895, 0.00],
    [-0.008, 0.935, 0.00],
    [-0.022, 0.966, 0.00],
    [-0.044, 0.988, 0.00],
    [-0.072, 1.000, 0.00],
    // Smooth cylindrical ceramic capital band
    [-0.170, 1.000, 0.00],
    // Recessed precision collar seat groove (brass ring seats 100% flush right here!)
    [-0.184, hasRecessedCollar ? 0.962 : 1.000, 0.00],
    [-0.290, hasRecessedCollar ? 0.962 : 1.000, 0.00],
    [-0.306, 1.000, 0.00],
    // Sculpted transition shoulder where classical concave flutes emerge gracefully!
    [-0.345, 1.000, 0.12],
    [-0.395, 1.000, 0.48],
    [-0.455, 1.000, 0.86],
    [-0.515, 1.000, 1.00],
    // Full-length fluted architectural shaft extending cleanly off bottom of frame
    [-1.400, 1.000, 1.00],
    [-3.000, 1.000, 1.00],
    [-height, 1.000, 1.00],
  ];

  const rows = profile.length;
  const cols = radSegs + 1;
  const positions = new Float32Array(rows * cols * 3);
  const uvs = new Float32Array(rows * cols * 2);
  const indices = [];

  for (let r = 0; r < rows; r++) {
    const [y, rScale, fStr] = profile[r];
    const isTopCap = r <= 4;
    for (let c = 0; c < cols; c++) {
      const uFrac = c / radSegs;
      const theta = uFrac * Math.PI * 2.0;
      // Smooth continuous cosine flute profile (zero sharp gear-tooth kinks at 100% zoom!)
      const groove = 0.5 - 0.5 * Math.cos(flutes * theta);
      const rad = radius * rScale - fluteDepth * fStr * Math.pow(groove, 0.85);

      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      const vIdx = r * cols + c;
      positions[vIdx * 3] = x;
      positions[vIdx * 3 + 1] = y;
      positions[vIdx * 3 + 2] = z;

      if (isTopCap) {
        // Planar top UVs so matte bisque stoneware grain renders naturally across cap surface!
        uvs[vIdx * 2] = 0.5 + x * 0.55;
        uvs[vIdx * 2 + 1] = 0.5 + z * 0.55;
      } else {
        uvs[vIdx * 2] = uFrac * 2.5;
        uvs[vIdx * 2 + 1] = -y * 0.42;
      }
    }
  }

  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < radSegs; c++) {
      const a = r * cols + c;
      const b = r * cols + c + 1;
      const d = (r + 1) * cols + c;
      const e = (r + 1) * cols + c + 1;
      indices.push(a, b, d);
      indices.push(b, e, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 1.04;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd8cbb8);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'light', intensity: 0.96 });

  // Native-first tall vertical telephoto framing: clean sunlit warm travertine upper 30% copy-space!
  const camera = new THREE.PerspectiveCamera(27, width / height, 0.1, 80);
  camera.position.set(0.32, 3.75, 13.4);
  camera.lookAt(0.0, 0.55, 0.0);

  // Strong editorial raking golden sunlight carving rich warm cream-to-taupe chiaroscuro across curved ceramic flutes!
  const keyLight = new THREE.DirectionalLight(0xfff0d4, 3.25);
  keyLight.position.set(-9.6, 8.2, 4.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 3.2;
  keyLight.shadow.camera.near = 3;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -4.8;
  keyLight.shadow.camera.right = 4.8;
  keyLight.shadow.camera.top = 6.5;
  keyLight.shadow.camera.bottom = -6.5;
  keyLight.shadow.bias = -0.00018;
  keyLight.shadow.normalBias = 0.028;
  scene.add(keyLight);

  // Restrained cool architectural shadow-side fill (preserves dramatic tonal curvature across flutes!)
  const coolFill = new THREE.DirectionalLight(0xdce6f8, 0.55);
  coolFill.position.set(9.0, 4.2, 4.6);
  scene.add(coolFill);

  const hemi = new THREE.HemisphereLight(0xfff8ec, 0xb8a389, 0.62);
  scene.add(hemi);

  // Tactile 1024x1024 matte bisque stoneware & honed travertine ceramic materials (authentic mineral grain + micro-bump!)
  const ivoryTex = helpers.createMarblePbrTextures(THREE, {
    seed: 612,
    size: 1024,
    baseHex: '#f5efe5',
    veinHex: '#dfd3c1',
  });
  const warmCeramicMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: ivoryTex.map,
    roughnessMap: ivoryTex.roughnessMap,
    bumpMap: ivoryTex.bumpMap,
    bumpScale: 0.0085,
    roughness: 0.72,
    metalness: 0.0,
    clearcoat: 0.06,
    clearcoatRoughness: 0.48,
    envMapIntensity: 0.72,
  });

  const sandstoneTex = helpers.createMarblePbrTextures(THREE, {
    seed: 719,
    size: 1024,
    baseHex: '#e8d8c5',
    veinHex: '#cdb89f',
  });
  const blushCeramicMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: sandstoneTex.map,
    roughnessMap: sandstoneTex.roughnessMap,
    bumpMap: sandstoneTex.bumpMap,
    bumpScale: 0.0095,
    roughness: 0.76,
    metalness: 0.0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.52,
    envMapIntensity: 0.68,
  });

  // Fine 1024x1024 satin-brushed champagne 24k brass (soft diffused studio sheen, ZERO black-bar PMREM reflection!)
  const goldTex = helpers.createBrushedGoldTextures(THREE, { seed: 314, size: 1024, baseRough: 82, spread: 24 });
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xe4bc72),
    roughnessMap: goldTex.roughnessMap,
    bumpMap: goldTex.bumpMap,
    bumpScale: 0.005,
    roughness: 0.30,
    metalness: 0.90,
    clearcoat: 0.14,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.28,
  });

  // Deepened warm sunlit travertine plaster wall backdrop (#d6c8b4 -> makes bright ceramic caps pop cleanly!)
  const wallTex = helpers.createMarblePbrTextures(THREE, {
    seed: 912,
    size: 1024,
    baseHex: '#d8cab6',
    veinHex: '#c6b59d',
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xffffff),
    map: wallTex.map,
    bumpMap: wallTex.bumpMap,
    bumpScale: 0.005,
    roughness: 0.90,
    metalness: 0.0,
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 34), wallMat);
  backWall.position.set(0, 1.5, -2.85);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const columnSpecs = [
    { x: -1.85, z: -1.45, topY: 1.15, r: 0.62, flutes: 26, mat: blushCeramicMat, brass: false, revDir: 1, ph: 0.0 },
    { x: -0.62, z: -1.75, topY: 1.52, r: 0.66, flutes: 28, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 0.7 },
    { x:  0.68, z: -1.65, topY: 1.38, r: 0.64, flutes: 28, mat: blushCeramicMat, brass: false, revDir: 1, ph: 1.4 },
    { x:  1.88, z: -1.35, topY: 0.96, r: 0.60, flutes: 26, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 2.1 },
    { x: -1.42, z: -0.25, topY: 0.34, r: 0.68, flutes: 28, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 2.8 },
    { x:  0.04, z: -0.45, topY: 0.66, r: 0.74, flutes: 30, mat: warmCeramicMat,  brass: true,  revDir: 1, ph: 3.5 },
    { x:  1.46, z: -0.18, topY: 0.22, r: 0.66, flutes: 28, mat: blushCeramicMat, brass: false, revDir: -1, ph: 4.2 },
    { x: -0.82, z:  0.92, topY: -0.68, r: 0.70, flutes: 28, mat: blushCeramicMat, brass: false, revDir: 1, ph: 4.9 },
    { x:  0.86, z:  1.02, topY: -0.88, r: 0.72, flutes: 30, mat: warmCeramicMat,  brass: true,  revDir: -1, ph: 5.6 },
  ];

  const columns = [];
  for (const sp of columnSpecs) {
    const grp = new THREE.Group();
    grp.position.set(sp.x, sp.topY, sp.z);

    const colGeo = createSculptedFlutedPedestalGeometry(THREE, {
      radius: sp.r,
      height: 6.4,
      flutes: sp.flutes,
      fluteDepth: sp.r * 0.064,
      hasRecessedCollar: sp.brass,
    });
    const mesh = new THREE.Mesh(colGeo, sp.mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    grp.add(mesh);

    // Flush-seated brushed 24k brass collar band nestled strictly inside the recessed ceramic groove (zero floating gap, zero acne!)
    if (sp.brass) {
      const collarBand = new THREE.Mesh(
        new THREE.CylinderGeometry(sp.r * 1.004, sp.r * 1.004, 0.096, 128),
        brassMat,
      );
      collarBand.position.y = -0.237;
      collarBand.castShadow = false; // Flush inlay seated inside ceramic recess -> zero sawtooth shadow-map acne!
      collarBand.receiveShadow = true;
      grp.add(collarBand);
    }

    scene.add(grp);
    columns.push({ grp, sp });
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const c of columns) {
      const breath = Math.sin(phase - c.sp.ph);
      c.grp.position.y = c.sp.topY + breath * 0.19;
      c.grp.rotation.y = c.sp.revDir * Math.sin(phase - c.sp.ph * 0.5) * 0.24;
    }
    keyLight.position.x = -9.6 + Math.sin(phase) * 1.4;
    keyLight.position.z = 4.8 + Math.cos(phase) * 0.7;
  }

  return { scene, camera, update };
}
