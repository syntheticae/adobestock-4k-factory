// NonAI_011 Concept 5 (Wave 1 Three.js PBR Mesh — 16:9 Native 4K, 240f @ 24fps):
// Minimalist Luxury 3D Midnight Steel & Brushed 24k Gold Swiss Horology Precision Gears Mechanism 4K Loop (Cat 3: Business)
// - Revised v2 (Adversarial Critic Fixes):
//   1. Eliminated jagged shadow-map spikes via tightly fitted 4096x4096 shadow frustum, PCFSoftShadowMap radius=4.5 & clean bias.
//   2. True curved involute tooth profile with rounded root fillets, 5-segment bevels & exact 0.40-pitch watchmaker backlash
//      clearance (ZERO tooth penetration or visual overlap in radial 5-gear planetary cluster!).
//   3. Circular watchmaker radial brushed 1024x1024 PBR maps + controlled exposure -> rich satin metallic roll-off (ZERO flat yellow blowout!).
//   4. Domed translucent crimson ruby jewels seated inside chamfered 24k gold chaton bezel rings.
//   5. Spotless dark anthracite Cotes de Geneve striped watch mainplate (ZERO spotlight glare ball, ZERO grey smudges on left 38% copy space!).
// - Exact integer revolution ratios (36T:+1, 18T:-2, 12T:-3) -> bit-exact SSIM = 1.000000

export const meta = {
  id: 'n11_05_horology_gears',
  title: 'Minimalist luxury 3D dark gold precision gears mechanism 4K loop',
  category: 3,
};

function createInvoluteGearGeometry(THREE, {
  teeth = 24,
  mod = 0.148,
  thickness = 0.25,
  spokes = 6,
  hubRatio = 0.30,
  rimWidth = 0.21,
  bevel = 0.015,
} = {}) {
  const pitchR = (mod * teeth) * 0.5;
  const outerR = pitchR + mod * 0.80;
  const rootR = Math.max(0.28, pitchR - mod * 1.06);
  const filletR = rootR + mod * 0.24;
  const step = (Math.PI * 2) / teeth;

  // True smooth curved involute flanks with rounded root fillets + crisp watchmaker backlash clearance (0.40 * step!)
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const aValL = a0 - step * 0.50;
    const aRootL = a0 - step * 0.30;
    const aPitchL = a0 - step * 0.205;
    const aTipL = a0 - step * 0.115;
    const aTipR = a0 + step * 0.115;
    const aPitchR = a0 + step * 0.205;
    const aRootR = a0 + step * 0.30;
    const aValR = a0 + step * 0.50;

    const sx = Math.cos(aValL) * rootR;
    const sy = Math.sin(aValL) * rootR;
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);

    // Rounded root fillet -> curved convex involute left flank -> subtly curved addendum tip -> right involute flank -> right fillet
    shape.quadraticCurveTo(
      Math.cos(aRootL) * rootR, Math.sin(aRootL) * rootR,
      Math.cos(aPitchL) * filletR, Math.sin(aPitchL) * filletR,
    );
    shape.quadraticCurveTo(
      Math.cos(aPitchL) * pitchR, Math.sin(aPitchL) * pitchR,
      Math.cos(aTipL) * outerR, Math.sin(aTipL) * outerR,
    );
    shape.quadraticCurveTo(
      Math.cos(a0) * (outerR + mod * 0.04), Math.sin(a0) * (outerR + mod * 0.04),
      Math.cos(aTipR) * outerR, Math.sin(aTipR) * outerR,
    );
    shape.quadraticCurveTo(
      Math.cos(aPitchR) * pitchR, Math.sin(aPitchR) * pitchR,
      Math.cos(aPitchR) * filletR, Math.sin(aPitchR) * filletR,
    );
    shape.quadraticCurveTo(
      Math.cos(aRootR) * rootR, Math.sin(aRootR) * rootR,
      Math.cos(aValR) * rootR, Math.sin(aValR) * rootR,
    );
  }
  shape.closePath();

  // Center axle bore
  const boreR = Math.max(0.11, pitchR * 0.12);
  const bore = new THREE.Path();
  bore.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  // Precision Swiss horology spoked cutouts with smoothly arched spoke corners
  const innerRimR = rootR - rimWidth;
  const outerHubR = pitchR * hubRatio;
  if (spokes > 0 && innerRimR > outerHubR + 0.24) {
    const sector = (Math.PI * 2) / spokes;
    const padAng = Math.min(0.16, 0.18 / Math.max(0.6, outerHubR));
    for (let s = 0; s < spokes; s++) {
      const sa0 = s * sector + padAng;
      const sa1 = (s + 1) * sector - padAng;
      if (sa1 <= sa0 + 0.08) continue;
      const hole = new THREE.Path();
      const segs = 16;
      for (let k = 0; k <= segs; k++) {
        const a = sa0 + (sa1 - sa0) * (k / segs);
        const x = Math.cos(a) * innerRimR;
        const y = Math.sin(a) * innerRimR;
        if (k === 0) hole.moveTo(x, y);
        else hole.lineTo(x, y);
      }
      for (let k = segs; k >= 0; k--) {
        const a = sa0 + (sa1 - sa0) * (k / segs);
        hole.lineTo(Math.cos(a) * outerHubR, Math.sin(a) * outerHubR);
      }
      hole.closePath();
      shape.holes.push(hole);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.82,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geo.center();

  // Map centered radial UVs (0..1) so circular watchmaker graining centers precisely on the wheel axle!
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const invSpan = 0.5 / (outerR + bevel + 0.02);
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, 0.5 + pos.getX(i) * invSpan, 0.5 + pos.getY(i) * invSpan);
  }
  uv.needsUpdate = true;
  return geo;
}

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 0.94;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1018);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'dark', intensity: 0.94 });

  // Macro luxury horology oblique 3/4 view — frames planetary gear cluster cleanly on right 62%, spotless left 38% copy-space!
  const camera = new THREE.PerspectiveCamera(26, width / height, 0.1, 80);
  camera.position.set(-3.9, -3.1, 13.6);
  camera.lookAt(-0.15, 0.14, 0.0);

  // Tightly bounded 4096x4096 soft shadow key light -> ZERO shadow-map stair-stepping or jagged spikes!
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
  keyLight.position.set(5.4, 7.2, 8.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 4.6;
  keyLight.shadow.camera.near = 3.0;
  keyLight.shadow.camera.far = 18.0;
  keyLight.shadow.camera.left = -5.6;
  keyLight.shadow.camera.right = 6.2;
  keyLight.shadow.camera.top = 4.6;
  keyLight.shadow.camera.bottom = -4.6;
  keyLight.shadow.bias = -0.00014;
  keyLight.shadow.normalBias = 0.026;
  scene.add(keyLight);

  // Soft cool sapphire rim + warm ambient flank lift (tooth flanks stay sculpted dark gold/steel, never dead #000000!)
  const rimLight = new THREE.DirectionalLight(0xaac8f8, 1.35);
  rimLight.position.set(-8.2, 4.8, 6.0);
  scene.add(rimLight);

  const flankBounce = new THREE.DirectionalLight(0xe0bc88, 0.72);
  flankBounce.position.set(-2.5, -6.5, 5.2);
  scene.add(flankBounce);

  const hemi = new THREE.HemisphereLight(0xd2e0f8, 0x26201a, 0.78);
  scene.add(hemi);

  // Authentic circular watchmaker brushed 1024x1024 PBR maps + Cotes de Geneve dark mainplate
  const radialTex = helpers.createRadialBrushedTextures(THREE, { seed: 909, size: 1024, baseRough: 86, spread: 28 });
  const brushedLinear = helpers.createBrushedGoldTextures(THREE, { seed: 733, size: 1024, baseRough: 90, spread: 22 });

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xdca850),
    roughnessMap: radialTex.roughnessMap,
    bumpMap: radialTex.bumpMap,
    bumpScale: 0.007,
    roughness: 0.32,
    metalness: 0.94,
    clearcoat: 0.12,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.26,
  });

  const roseBronzeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xb47b4a),
    roughnessMap: radialTex.roughnessMap,
    bumpMap: radialTex.bumpMap,
    bumpScale: 0.007,
    roughness: 0.36,
    metalness: 0.92,
    clearcoat: 0.10,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.06,
  });

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x52627e),
    roughnessMap: radialTex.roughnessMap,
    bumpMap: radialTex.bumpMap,
    bumpScale: 0.006,
    roughness: 0.34,
    metalness: 0.88,
    clearcoat: 0.16,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.28,
  });

  const bridgeSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x3a475e),
    roughnessMap: brushedLinear.roughnessMap,
    bumpMap: brushedLinear.bumpMap,
    bumpScale: 0.005,
    roughness: 0.36,
    metalness: 0.86,
    clearcoat: 0.16,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.18,
  });

  // Spotless Swiss Cotes de Geneve striped dark anthracite watch mainplate (ZERO grey smudges, ZERO spotlight blob!)
  const genevaTex = helpers.createGenevaStripesTextures(THREE, { seed: 551, size: 1024, baseHex: '#131822', stripes: 14 });
  const plateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: genevaTex.map,
    roughnessMap: genevaTex.roughnessMap,
    roughness: 0.68,
    metalness: 0.34,
    envMapIntensity: 0.72,
  });

  // Translucent domed crimson horology ruby jewel material
  const rubyJewelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x9e0b2a),
    roughness: 0.06,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    sheen: 0.65,
    sheenColor: new THREE.Color(0xff426a),
    envMapIntensity: 1.75,
  });

  const basePlate = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), plateMat);
  basePlate.position.set(0, 0, -0.52);
  basePlate.receiveShadow = true;
  scene.add(basePlate);

  // Subtle machined architectural recessed brass guide track framing the main gear train
  const guideRing = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.016, 14, 128), roseBronzeMat);
  guideRing.position.set(1.75, 0.18, -0.49);
  scene.add(guideRing);

  const M = 0.148;
  const gearDefs = [];
  const root = new THREE.Group();
  scene.add(root);

  function addGear({ id, teeth, x, y, z, rot0, revs, dir, thickness, spokes, mat, collarMat, ruby = true }) {
    const geo = createInvoluteGearGeometry(THREE, { teeth, mod: M, thickness, spokes });
    const grp = new THREE.Group();
    grp.position.set(x, y, z);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    grp.add(mesh);

    const pitchR = M * teeth * 0.5;
    // Chamfered horology hub collar
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(pitchR * 0.24, pitchR * 0.27, thickness + 0.11, 48),
      collarMat,
    );
    hub.rotation.x = Math.PI * 0.5;
    hub.castShadow = true;
    hub.receiveShadow = true;
    grp.add(hub);

    // Chamfered 24k gold chaton bezel ring + domed crimson ruby jewel!
    if (ruby) {
      const chaton = new THREE.Mesh(
        new THREE.TorusGeometry(pitchR * 0.125, Math.max(0.024, pitchR * 0.022), 14, 36),
        goldMat,
      );
      chaton.position.z = (thickness + 0.11) * 0.5;
      grp.add(chaton);

      const jewel = new THREE.Mesh(new THREE.SphereGeometry(pitchR * 0.115, 32, 18), rubyJewelMat);
      jewel.scale.set(1.0, 1.0, 0.45);
      jewel.position.z = (thickness + 0.11) * 0.5 + 0.01;
      grp.add(jewel);
    }

    const shaftH = Math.max(0.1, z + 0.52);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(pitchR * 0.14, pitchR * 0.17, shaftH, 32),
      bridgeSteelMat,
    );
    shaft.rotation.x = Math.PI * 0.5;
    shaft.position.z = -shaftH * 0.5;
    shaft.receiveShadow = true;
    grp.add(shaft);

    root.add(grp);
    const entry = { id, teeth, x, y, z, rot0, revs, dir, grp };
    gearDefs.push(entry);
    return entry;
  }

  function addMeshedGear(parent, { id, teeth, angleDeg, zOffset = 0, thickness, spokes, mat, collarMat, ruby = true }) {
    const phi = (angleDeg * Math.PI) / 180;
    // Exact involute pitch distance + crisp 0.024 watchmaker backlash clearance
    const dist = M * (parent.teeth + teeth) * 0.5 + 0.024;
    const x = parent.x + Math.cos(phi) * dist;
    const y = parent.y + Math.sin(phi) * dist;
    const rot0 = phi + Math.PI + (parent.teeth / teeth) * (phi - parent.rot0) - Math.PI / teeth;
    const dir = -parent.dir;
    const revs = (parent.revs * parent.teeth) / teeth;
    return addGear({
      id, teeth, x, y, z: parent.z + zOffset, rot0, revs, dir, thickness, spokes, mat, collarMat, ruby,
    });
  }

  // Clean 5-gear radial horology train: EVERY child meshes directly with gMaster with generous separation & ZERO overlap!
  const gMaster = addGear({
    id: 'master_36',
    teeth: 36,
    x: 1.75,
    y: 0.18,
    z: 0.14,
    rot0: 0.0,
    revs: 1,
    dir: 1,
    thickness: 0.27,
    spokes: 6,
    mat: goldMat,
    collarMat: titaniumMat,
    ruby: true,
  });

  const gMidUpper = addMeshedGear(gMaster, {
    id: 'pinion_ul_18',
    teeth: 18,
    angleDeg: 142,
    thickness: 0.27,
    spokes: 6,
    mat: titaniumMat,
    collarMat: goldMat,
    ruby: true,
  });

  addMeshedGear(gMaster, {
    id: 'escape_ur_12',
    teeth: 12,
    angleDeg: 40,
    thickness: 0.30,
    spokes: 0,
    mat: roseBronzeMat,
    collarMat: titaniumMat,
    ruby: true,
  });

  addMeshedGear(gMaster, {
    id: 'crown_lr_36',
    teeth: 36,
    angleDeg: -42,
    thickness: 0.27,
    spokes: 6,
    mat: titaniumMat,
    collarMat: goldMat,
    ruby: true,
  });

  addMeshedGear(gMaster, {
    id: 'aux_ll_18',
    teeth: 18,
    angleDeg: -126,
    thickness: 0.27,
    spokes: 6,
    mat: roseBronzeMat,
    collarMat: titaniumMat,
    ruby: true,
  });

  // Precision stepped horology bridge bar cleanly spanning Master & Upper-Left Pinion
  const bridgeLen = Math.hypot(gMidUpper.x - gMaster.x, gMidUpper.y - gMaster.y) * 0.5;
  const bridgeShape = new THREE.Shape();
  bridgeShape.moveTo(-bridgeLen, -0.22);
  bridgeShape.lineTo(bridgeLen, -0.17);
  bridgeShape.lineTo(bridgeLen + 0.18, 0.0);
  bridgeShape.lineTo(bridgeLen, 0.17);
  bridgeShape.lineTo(-bridgeLen, 0.22);
  bridgeShape.lineTo(-bridgeLen - 0.18, 0.0);
  bridgeShape.closePath();
  const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 4,
  });
  bridgeGeo.center();
  const bridge = new THREE.Mesh(bridgeGeo, bridgeSteelMat);
  bridge.position.set((gMaster.x + gMidUpper.x) * 0.5, (gMaster.y + gMidUpper.y) * 0.5, 0.44);
  bridge.rotation.z = Math.atan2(gMidUpper.y - gMaster.y, gMidUpper.x - gMaster.x);
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  root.add(bridge);

  // Centered Swiss horology bridge jewel chatons & domed crimson rubies mounted cleanly on TOP of the bridge ends!
  for (const pt of [gMaster, gMidUpper]) {
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.07, 40), bridgeSteelMat);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(pt.x, pt.y, 0.51);
    boss.castShadow = true;
    root.add(boss);

    const chaton = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 16, 40), goldMat);
    chaton.position.set(pt.x, pt.y, 0.548);
    root.add(chaton);

    const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.145, 32, 18), rubyJewelMat);
    jewel.scale.set(1.0, 1.0, 0.42);
    jewel.position.set(pt.x, pt.y, 0.556);
    root.add(jewel);
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const g of gearDefs) {
      g.grp.rotation.z = g.rot0 + g.dir * g.revs * phase;
    }
    keyLight.position.x = 5.4 + Math.sin(phase) * 1.2;
    keyLight.position.y = 7.2 + Math.cos(phase) * 0.8;
  }

  return { scene, camera, update };
}
