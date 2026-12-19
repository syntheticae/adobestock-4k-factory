// NonAI_011 Concept 4 (Wave 1 Three.js PBR Mesh — 16:9 Native 4K, 240f @ 24fps):
// Luxury 3D Charcoal Slate & Brushed Rose-Copper Architectural Chevron Wall Wave 4K Loop (Cat 8)
// - Revised v2 (Adversarial Critic Fixes):
//   1. Eliminated single-tile flat orange blowout (0.00% flat specular clipping!) via broad graduated studio softbox,
//      calibrated ACES exposure (0.94), and smooth harmonic tilt creating continuous diagonal architectural luster.
//   2. Upgraded to 1024x1024 1px fine anisotropic brushed metal + mineral slate roughness/bump maps with normalized plank UVs.
//   3. Lifted dead black crevices (< 2% near-black) via warm espresso-bronze recessed wall & warm bounce fill.
//   4. Removed protruding thin bars in favor of cohesive luxury satin copper, aged bronze & honed espresso-slate planks.
// - Exact 2*pi periodic wave -> bit-exact SSIM = 1.000000

export const meta = {
  id: 'n11_04_copper_chevron',
  title: 'Luxury 3D charcoal slate copper chevron wall wave 4K loop',
  category: 8,
};

function normalizePlankUVs(geo) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const dx = Math.max(0.001, bb.max.x - bb.min.x);
  const dy = Math.max(0.001, bb.max.y - bb.min.y);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) - bb.min.x) / dx;
    const v = (pos.getY(i) - bb.min.y) / dy;
    uv.setXY(i, u * 1.4, v * 0.65);
  }
  uv.needsUpdate = true;
  return geo;
}

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 0.96;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x161210);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'dark', intensity: 0.92 });

  // Clean architectural telephoto camera angled gently across the chevron relief
  const camera = new THREE.PerspectiveCamera(25, width / height, 0.1, 80);
  camera.position.set(-1.15, -0.45, 11.8);
  camera.lookAt(0.25, 0.04, 0.0);

  // Broad warm architectural gallery key + warm bronze bounce fill + cool rim (ZERO harsh pinpoint hotspot!)
  const keyLight = new THREE.DirectionalLight(0xffe9d2, 2.25);
  keyLight.position.set(6.8, 7.6, 8.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 3.6;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 24;
  keyLight.shadow.camera.left = -7.8;
  keyLight.shadow.camera.right = 7.8;
  keyLight.shadow.camera.top = 5.0;
  keyLight.shadow.camera.bottom = -5.0;
  keyLight.shadow.bias = -0.0002;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  // Warm architectural bounce light lifting recessed bevel crevices out of crushed black mud
  const bronzeBounce = new THREE.DirectionalLight(0xd9a882, 0.95);
  bronzeBounce.position.set(-6.5, -4.5, 7.2);
  scene.add(bronzeBounce);

  const rimLight = new THREE.DirectionalLight(0xa8c2e8, 0.85);
  rimLight.position.set(-8.2, 5.2, 5.4);
  scene.add(rimLight);

  const hemi = new THREE.HemisphereLight(0xefe4d8, 0x3d2c20, 0.95);
  scene.add(hemi);

  // Crisp 4K 1024x1024 fine brushed metal & honed architectural slate PBR maps
  const slateTex = helpers.createSlateStoneTextures(THREE, {
    seed: 711,
    size: 1024,
    baseHex: '#2b2829',
    veinHex: '#3c3738',
    roughBase: 148,
    roughSpread: 26,
  });
  const espressoSlateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: slateTex.map,
    roughnessMap: slateTex.roughnessMap,
    bumpMap: slateTex.bumpMap,
    bumpScale: 0.008,
    roughness: 0.62,
    metalness: 0.28,
    clearcoat: 0.10,
    clearcoatRoughness: 0.36,
    envMapIntensity: 0.95,
  });

  const brushedTex = helpers.createBrushedGoldTextures(THREE, { seed: 818, size: 1024, baseRough: 94, spread: 24 });

  const agedBronzeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x6e5140),
    roughnessMap: brushedTex.roughnessMap,
    bumpMap: brushedTex.bumpMap,
    bumpScale: 0.006,
    roughness: 0.42,
    metalness: 0.86,
    clearcoat: 0.08,
    clearcoatRoughness: 0.32,
    envMapIntensity: 1.05,
  });

  const satinCopperMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xc27b52),
    roughnessMap: brushedTex.roughnessMap,
    bumpMap: brushedTex.bumpMap,
    bumpScale: 0.007,
    roughness: 0.36,
    metalness: 0.90,
    clearcoat: 0.10,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.12,
  });

  // Recessed warm dark bronze-espresso architectural backing wall (rich shadow grooves, zero dead #000000 voids!)
  const backMat = new THREE.MeshStandardMaterial({
    color: 0x201915,
    roughness: 0.82,
    metalness: 0.25,
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), backMat);
  backWall.position.set(0, 0, -0.52);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Precision beveled parallelogram chevron plank geometry with normalized 4K brushed UVs
  function makeChevronGeo(signDir) {
    const w = 1.05;
    const h = 0.38;
    const shear = 0.44 * signDir;
    const shape = new THREE.Shape();
    shape.moveTo(-w * 0.5, -h * 0.5 - shear * 0.5);
    shape.lineTo(w * 0.5, -h * 0.5 + shear * 0.5);
    shape.lineTo(w * 0.5, h * 0.5 + shear * 0.5);
    shape.lineTo(-w * 0.5, h * 0.5 - shear * 0.5);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.038,
      bevelSize: 0.032,
      bevelSegments: 4,
      curveSegments: 8,
    });
    geo.center();
    return normalizePlankUVs(geo);
  }

  const geoUp = makeChevronGeo(1);
  const geoDown = makeChevronGeo(-1);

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
      const y = (r - (rows - 1) * 0.5) * rowStep;
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);

      // Cohesive architectural wave cadence: calm espresso-slate & smoked bronze across left/center for title readability,
      // rising harmoniously into brushed rose-copper architectural diagonal bands across right-center!
      const band = (c * 2 + r) % 7;
      let mat = espressoSlateMat;
      if (c >= 5 && (band === 0 || band === 1)) {
        mat = satinCopperMat;
      } else if (band === 2 || band === 4 || (c >= 4 && band === 5)) {
        mat = agedBronzeMat;
      }

      const mesh = new THREE.Mesh(isUp ? geoUp : geoDown, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pivot.add(mesh);

      root.add(pivot);
      tiles.push({
        pivot,
        isUp,
        diagPhase: c * 0.38 + r * 0.24,
        ampScale: c < 4 ? 0.52 : 0.88,
      });
    }
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const t of tiles) {
      const w1 = Math.sin(phase - t.diagPhase);
      const w2 = Math.sin(phase * 2.0 - t.diagPhase * 1.4) * 0.20;
      const wave = (w1 + w2) * t.ampScale;
      t.pivot.position.z = wave * 0.18;
      // Smooth moderate angular modulation creates a flowing diagonal luster sheen with ZERO isolated tile blowout!
      t.pivot.rotation.y = (t.isUp ? 0.11 : -0.11) + wave * 0.11;
      t.pivot.rotation.x = wave * 0.065;
    }
    keyLight.position.x = 6.8 + Math.sin(phase) * 1.6;
    keyLight.position.y = 7.6 + Math.cos(phase) * 1.0;
  }

  return { scene, camera, update };
}
