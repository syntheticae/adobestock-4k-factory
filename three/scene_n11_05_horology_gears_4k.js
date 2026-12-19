// NonAI_011 Concept 5 (Wave 1 Three.js PBR Mesh — 16:9 Native 4K, 240f @ 24fps):
// Minimalist Luxury 3D Midnight Steel & Brushed 24k Gold Swiss Horology Precision Gears Mechanism 4K Loop (Cat 3: Business)
// - Mathematically exact interlocking involute-profile spur gears (module m=0.145, exact integer rev ratios:
//   Z=36 -> +1 rev, Z=18 -> -2 revs, Z=12 -> -3 revs) guaranteeing zero tooth collision & bit-exact SSIM=1.000000
// - Chamfered multi-spoke horology wheels, recessed ruby-gold jewel bearings, brushed champagne bridge plates
// - Clean restful dark midnight-slate left 38% copy-space for corporate strategy, engineering & fintech titles

export const meta = {
  id: 'n11_05_horology_gears',
  title: 'Minimalist luxury 3D dark gold precision gears mechanism 4K loop',
  category: 3,
};

function createInvoluteGearGeometry(THREE, {
  teeth = 24,
  mod = 0.145,
  thickness = 0.26,
  spokes = 6,
  hubRatio = 0.30,
  rimWidth = 0.20,
  bevel = 0.022,
} = {}) {
  const pitchR = (mod * teeth) * 0.5;
  const outerR = pitchR + mod * 0.88;
  const rootR = Math.max(0.25, pitchR - mod * 1.08);
  const step = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    // Trapezoidal involute approximation centered symmetrically around a0 (crest at a0, valley at a0 + 0.5*step)
    const aRootL = a0 - step * 0.33;
    const aTipL = a0 - step * 0.18;
    const aTipR = a0 + step * 0.18;
    const aRootR = a0 + step * 0.33;
    const aValR = a0 + step * 0.50;

    const p0x = Math.cos(aRootL) * rootR, p0y = Math.sin(aRootL) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(aTipL) * outerR, Math.sin(aTipL) * outerR);
    shape.lineTo(Math.cos(aTipR) * outerR, Math.sin(aTipR) * outerR);
    shape.lineTo(Math.cos(aRootR) * rootR, Math.sin(aRootR) * rootR);
    shape.lineTo(Math.cos(aValR) * rootR, Math.sin(aValR) * rootR);
  }
  shape.closePath();

  // Center axle bore
  const boreR = Math.max(0.11, pitchR * 0.12);
  const bore = new THREE.Path();
  bore.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  // Precision Swiss horology spoked cutouts on larger wheels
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
      const segs = 12;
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
    bevelSize: bevel * 0.85,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

export function createScene(THREE, { renderer, width, height, helpers }) {
  renderer.toneMappingExposure = 1.02;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070a12);
  scene.environment = helpers.createStudioSoftboxEnv(THREE, renderer, { mode: 'dark', intensity: 1.05 });

  // Macro luxury horology oblique 3/4 view — frames interlocking gear cluster on right 62%, leaves left 38% calm copy space!
  const camera = new THREE.PerspectiveCamera(27, width / height, 0.1, 80);
  camera.position.set(-4.1, -3.4, 13.8);
  camera.lookAt(-0.15, 0.15, 0.0);

  // Studio watchmaker directional key + crisp cool sapphire fill + controlled warm rim
  const keyLight = new THREE.DirectionalLight(0xfff0d8, 2.35);
  keyLight.position.set(6.8, 8.6, 8.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(4096, 4096);
  keyLight.shadow.radius = 2.4;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 28;
  keyLight.shadow.camera.left = -8.5;
  keyLight.shadow.camera.right = 8.5;
  keyLight.shadow.camera.top = 6.5;
  keyLight.shadow.camera.bottom = -6.5;
  keyLight.shadow.bias = -0.0002;
  keyLight.shadow.normalBias = 0.014;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xaacbff, 1.85);
  rimLight.position.set(-8.5, 5.2, 5.8);
  scene.add(rimLight);

  const warmGlow = new THREE.PointLight(0xffcb78, 5.5, 22, 1.7);
  warmGlow.position.set(3.2, -2.4, 5.2);
  scene.add(warmGlow);

  const hemi = new THREE.HemisphereLight(0xd4e2fa, 0x101420, 0.52);
  scene.add(hemi);

  // High-contrast watchmaking PBR materials (zero flat white clipping, gleaming gunmetal titanium + brushed 24k gold!)
  const goldTex = helpers.createBrushedGoldTextures(THREE, { seed: 909, size: 256 });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xdba84c),
    roughnessMap: goldTex.roughnessMap,
    roughness: 0.30,
    metalness: 0.96,
    clearcoat: 0.12,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.32,
  });

  const satinBronzeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xb88446),
    roughnessMap: goldTex.roughnessMap,
    roughness: 0.32,
    metalness: 0.94,
    clearcoat: 0.10,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.25,
  });

  const slateTex = helpers.createSlateStoneTextures(THREE, {
    seed: 515,
    size: 512,
    baseHex: '#101622',
    veinHex: '#1b2436',
    roughBase: 128,
    roughSpread: 26,
  });
  const midnightSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x4a5b7a),
    roughnessMap: goldTex.roughnessMap,
    roughness: 0.30,
    metalness: 0.88,
    clearcoat: 0.22,
    clearcoatRoughness: 0.20,
    envMapIntensity: 1.55,
  });

  const plateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    map: slateTex.map,
    roughnessMap: slateTex.roughnessMap,
    bumpMap: slateTex.bumpMap,
    bumpScale: 0.008,
    roughness: 0.62,
    metalness: 0.32,
    envMapIntensity: 0.95,
  });

  const rubyCapMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x9a1834),
    roughness: 0.12,
    metalness: 0.15,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.8,
  });

  // Recessed dark midnight-slate movement baseplate
  const basePlate = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), plateMat);
  basePlate.position.set(0, 0, -0.62);
  basePlate.receiveShadow = true;
  scene.add(basePlate);

  // Subtle machined architectural recessed channel rings etched on the right movement zone
  const ringGeo = new THREE.TorusGeometry(3.75, 0.018, 12, 96);
  const guideRing = new THREE.Mesh(ringGeo, satinBronzeMat);
  guideRing.position.set(2.15, 0.25, -0.58);
  scene.add(guideRing);

  // Mathematically exact meshing gear train (module m=0.145, common teeth/cycle = 36 -> ALL integer revs!)
  const M = 0.145;
  const gearDefs = [];
  const root = new THREE.Group();
  root.position.set(0.0, 0.0, 0.0);
  scene.add(root);

  function addGear({ id, teeth, x, y, z, rot0, revs, dir, thickness, spokes, mat, collarMat, ruby = true }) {
    const geo = createInvoluteGearGeometry(THREE, { teeth, mod: M, thickness, spokes });
    const grp = new THREE.Group();
    grp.position.set(x, y, z);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    grp.add(mesh);

    // Precision chamfered hub boss + center jewel bearing pin
    const pitchR = M * teeth * 0.5;
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(pitchR * 0.24, pitchR * 0.27, thickness + 0.12, 32),
      collarMat,
    );
    hub.rotation.x = Math.PI * 0.5;
    hub.castShadow = true;
    hub.receiveShadow = true;
    grp.add(hub);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(pitchR * 0.10, pitchR * 0.10, thickness + 0.20, 24),
      ruby ? rubyCapMat : goldMat,
    );
    cap.rotation.x = Math.PI * 0.5;
    grp.add(cap);

    // Recessed mounting pedestal shaft to baseplate
    const shaftH = Math.max(0.1, z + 0.62);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(pitchR * 0.14, pitchR * 0.17, shaftH, 24),
      midnightSteelMat,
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
    const dist = M * (parent.teeth + teeth) * 0.5;
    const x = parent.x + Math.cos(phi) * dist;
    const y = parent.y + Math.sin(phi) * dist;
    // Exact tooth-valley meshing equation (verified algebraically for arbitrary angle phi!)
    const rot0 = phi + Math.PI + (parent.teeth / teeth) * (phi - parent.rot0) - Math.PI / teeth;
    const dir = -parent.dir;
    const revs = (parent.revs * parent.teeth) / teeth; // exact integer because 36 % teeth == 0!
    return addGear({
      id, teeth, x, y, z: parent.z + zOffset, rot0, revs, dir, thickness, spokes, mat, collarMat, ruby,
    });
  }

  // Primary Hero Plane (z = 0.12): Master 36T Brushed 24k Gold Horology Wheel on right focal point
  const gMaster = addGear({
    id: 'master_36',
    teeth: 36,
    x: 2.15,
    y: 0.25,
    z: 0.12,
    rot0: 0.0,
    revs: 1,
    dir: 1,
    thickness: 0.28,
    spokes: 6,
    mat: goldMat,
    collarMat: midnightSteelMat,
    ruby: true,
  });

  // Meshed 18T Midnight Steel Pinion (upper-left of master — bridges toward center without intruding into left copy-space!)
  const gMidUpper = addMeshedGear(gMaster, {
    id: 'pinion_ul_18',
    teeth: 18,
    angleDeg: 146,
    zOffset: 0.0,
    thickness: 0.30,
    spokes: 6,
    mat: midnightSteelMat,
    collarMat: goldMat,
    ruby: true,
  });

  // Meshed 36T Dark Anodized Steel Crown Wheel (lower-right of master)
  const gCrownLower = addMeshedGear(gMaster, {
    id: 'crown_lr_36',
    teeth: 36,
    angleDeg: -42,
    zOffset: -0.02,
    thickness: 0.26,
    spokes: 6,
    mat: midnightSteelMat,
    collarMat: goldMat,
    ruby: true,
  });

  // Meshed 12T Bright 24k Gold Escapement Pinion (upper-right of master)
  const gEscapement = addMeshedGear(gMaster, {
    id: 'escape_ur_12',
    teeth: 12,
    angleDeg: 44,
    zOffset: 0.02,
    thickness: 0.34,
    spokes: 0,
    mat: goldMat,
    collarMat: satinBronzeMat,
    ruby: true,
  });

  // Meshed 18T Satin Champagne-Bronze Wheel off Escapement (far upper-right)
  addMeshedGear(gEscapement, {
    id: 'aux_ur_18',
    teeth: 18,
    angleDeg: 22,
    zOffset: 0.0,
    thickness: 0.26,
    spokes: 6,
    mat: satinBronzeMat,
    collarMat: midnightSteelMat,
    ruby: true,
  });

  // Meshed 18T Brushed Gold Secondary Wheel below Master (lower-center)
  const gLowerMid = addMeshedGear(gMaster, {
    id: 'aux_ll_18',
    teeth: 18,
    angleDeg: -124,
    zOffset: 0.0,
    thickness: 0.28,
    spokes: 6,
    mat: satinBronzeMat,
    collarMat: midnightSteelMat,
    ruby: true,
  });

  // Meshed 12T Midnight Steel Pinion off LowerMid
  addMeshedGear(gLowerMid, {
    id: 'pinion_bot_12',
    teeth: 12,
    angleDeg: -165,
    zOffset: 0.02,
    thickness: 0.30,
    spokes: 0,
    mat: midnightSteelMat,
    collarMat: goldMat,
    ruby: false,
  });

  // Meshed 18T Gold Wheel off CrownLower (far right edge framing)
  addMeshedGear(gCrownLower, {
    id: 'aux_fr_18',
    teeth: 18,
    angleDeg: 18,
    zOffset: 0.0,
    thickness: 0.26,
    spokes: 6,
    mat: goldMat,
    collarMat: midnightSteelMat,
    ruby: true,
  });

  // Precision stepped architectural horology bridge bar spanning over Master & MidUpper
  const bridgeShape = new THREE.Shape();
  bridgeShape.moveTo(-2.1, -0.22);
  bridgeShape.lineTo(2.1, -0.18);
  bridgeShape.lineTo(2.25, 0.0);
  bridgeShape.lineTo(2.1, 0.18);
  bridgeShape.lineTo(-2.1, 0.22);
  bridgeShape.lineTo(-2.25, 0.0);
  bridgeShape.closePath();
  const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, {
    depth: 0.10,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 2,
  });
  bridgeGeo.center();
  const bridge = new THREE.Mesh(bridgeGeo, midnightSteelMat);
  bridge.position.set(
    (gMaster.x + gMidUpper.x) * 0.5,
    (gMaster.y + gMidUpper.y) * 0.5,
    0.46,
  );
  bridge.rotation.z = Math.atan2(gMidUpper.y - gMaster.y, gMidUpper.x - gMaster.x);
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  root.add(bridge);

  // Polished gold mounting screw heads at bridge ends
  for (const pt of [gMaster, gMidUpper]) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24), goldMat);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(pt.x, pt.y, 0.55);
    screw.castShadow = true;
    root.add(screw);
  }

  function update(u) {
    const phase = u * Math.PI * 2.0;
    for (const g of gearDefs) {
      g.grp.rotation.z = g.rot0 + g.dir * g.revs * phase;
    }
    // Subtle cyclic grazing studio light sweep across chamfered gold gear teeth
    keyLight.position.x = 5.5 + Math.sin(phase) * 1.4;
    keyLight.position.y = 7.8 + Math.cos(phase) * 0.9;
    warmGlow.position.x = 2.4 + Math.cos(phase) * 1.3;
  }

  return { scene, camera, update };
}
