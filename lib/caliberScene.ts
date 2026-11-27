import type * as THREE_NS from "three";

export interface CaliberSceneState {
  targetExplode: number;
  currentExplode: number;
  targetCamPos: [number, number, number];
  targetLookAt: [number, number, number];
  dragRotX: number;
  dragRotY: number;
  targetDragRotX: number;
  targetDragRotY: number;
  speedMultiplier: number;
  isVisible: boolean;
}

function createGuillocheTexture(
  THREE: typeof THREE_NS
): THREE_NS.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5);
  grad.addColorStop(0, "#E7E9EE");
  grad.addColorStop(0.65, "#D6DBE3");
  grad.addColorStop(1, "#C3CAD5");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "rgba(35, 52, 78, 0.08)";
  ctx.lineWidth = 1;
  for (let r = 36; r < size * 0.44; r += 7) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let a = 0; a < 180; a++) {
    const angle = (a / 180) * Math.PI * 2;
    ctx.strokeStyle =
      a % 3 === 0 ? "rgba(255,255,255,0.22)" : "rgba(25,40,62,0.06)";
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * 40, cy + Math.sin(angle) * 40);
    ctx.lineTo(
      cx + Math.cos(angle) * size * 0.44,
      cy + Math.sin(angle) * size * 0.44
    );
    ctx.stroke();
  }

  ctx.strokeStyle = "#1E304B";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.43, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.455, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 60; i++) {
    const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const r1 = size * (isMajor ? 0.41 : 0.43);
    const r2 = size * 0.455;
    ctx.lineWidth = isMajor ? 3 : 1.3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
    ctx.stroke();
  }

  const tx = cx;
  const ty = cy + size * 0.22;
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(tx, ty, size * 0.145, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = "#162438";
  ctx.font = "500 26px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("VALMONT & FILS", cx, cy - size * 0.17);
  ctx.font = "400 13px sans-serif";
  ctx.fillStyle = "#3E4F66";
  ctx.fillText("FLEURIER · SUISSE", cx, cy - size * 0.135);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createCotesDeGeneveTexture(
  THREE: typeof THREE_NS
): THREE_NS.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#BFC4CC";
  ctx.fillRect(0, 0, size, size);

  const stripeCount = 14;
  const stripeW = size / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    const x = i * stripeW;
    const g = ctx.createLinearGradient(x, 0, x + stripeW, 0);
    g.addColorStop(0, "#9CA3AF");
    g.addColorStop(0.45, "#DDE1E8");
    g.addColorStop(0.55, "#ECEFF4");
    g.addColorStop(1, "#9CA3AF");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, stripeW, size);

    ctx.strokeStyle = "rgba(40,50,65,0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGearGeometry(
  THREE: typeof THREE_NS,
  outerR: number,
  innerR: number,
  teeth: number,
  thickness: number
): THREE_NS.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const rootR = outerR * 0.86;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.72;
    if (i === 0) {
      shape.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    } else {
      shape.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    }
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  if (outerR > 0.32 && innerR < outerR * 0.4) {
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2;
      const holeSpoke = new THREE.Path();
      const midR = (rootR + innerR) * 0.52;
      holeSpoke.absarc(
        Math.cos(ang) * midR,
        Math.sin(ang) * midR,
        (rootR - innerR) * 0.2,
        0,
        Math.PI * 2,
        true
      );
      shape.holes.push(holeSpoke);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008,
  });
  geo.center();
  return geo;
}

function buildStudioEnvironment(
  THREE: typeof THREE_NS,
  renderer: THREE_NS.WebGLRenderer
): THREE_NS.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1320);

  const panels: Array<{
    pos: [number, number, number];
    scale: [number, number, number];
    color: number;
    intensity: number;
  }> = [
    { pos: [6, 8, 7], scale: [8, 8, 0.2], color: 0xfff8ef, intensity: 3.4 },
    { pos: [-7, 4, 5], scale: [6, 10, 0.2], color: 0xbcd3f5, intensity: 2.2 },
    { pos: [0, -7, 4], scale: [10, 4, 0.2], color: 0x45638c, intensity: 1.4 },
    { pos: [0, 2, -8], scale: [12, 6, 0.2], color: 0xd9e3f0, intensity: 1.6 },
  ];

  panels.forEach((p) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
    mesh.position.set(...p.pos);
    mesh.scale.set(...p.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  });

  const target = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return target.texture;
}

/**
 * Mounts the procedural PBR mechanical watch & exploded tourbillon caliber
 * inside the supplied DOM container and returns a cleanup function.
 */
export async function mountCaliberScene(
  container: HTMLElement,
  stateRef: { current: CaliberSceneState },
  onReady: () => void
): Promise<() => void> {
  const THREE = await import("three");

  let renderer: THREE_NS.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envTex = buildStudioEnvironment(THREE, renderer);
  scene.environment = envTex;

  const currentCamPos = new THREE.Vector3(...stateRef.current.targetCamPos);
  const currentLookAt = new THREE.Vector3(...stateRef.current.targetLookAt);
  const targetCamVec = new THREE.Vector3();
  const targetLookVec = new THREE.Vector3();

  const camera = new THREE.PerspectiveCamera(
    34,
    container.clientWidth / container.clientHeight,
    0.1,
    50
  );
  camera.position.copy(currentCamPos);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.6);
  keyLight.position.set(5, 6, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x88b4ef, 2.2);
  rimLight.position.set(-6, 3, -4);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0x4a75ab, 1.8, 12);
  underLight.position.set(0, -3.5, 3);
  scene.add(underLight);

  const watchGroup = new THREE.Group();
  scene.add(watchGroup);

  // Materials
  const platinumMat = new THREE.MeshStandardMaterial({
    color: 0xe6eaf0,
    metalness: 0.96,
    roughness: 0.16,
    envMapIntensity: 1.4,
  });
  const brushedPlatinumMat = new THREE.MeshStandardMaterial({
    color: 0xd0d6df,
    metalness: 0.92,
    roughness: 0.34,
    envMapIntensity: 1.2,
  });
  const bluedSteelMat = new THREE.MeshStandardMaterial({
    color: 0x1a4b8c,
    metalness: 0.92,
    roughness: 0.14,
    envMapIntensity: 1.8,
  });
  const goldBrassMat = new THREE.MeshStandardMaterial({
    color: 0xd6b472,
    metalness: 0.94,
    roughness: 0.2,
    envMapIntensity: 1.5,
  });
  const rubyMat = new THREE.MeshPhysicalMaterial({
    color: 0x9b1230,
    metalness: 0.05,
    roughness: 0.08,
    transmission: 0.55,
    ior: 1.77,
    clearcoat: 1,
  });
  const sapphireMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf2ff,
    metalness: 0,
    roughness: 0.04,
    transmission: 0.88,
    transparent: true,
    opacity: 0.38,
    ior: 1.77,
    reflectivity: 0.9,
    clearcoat: 1,
    depthWrite: false,
  });
  const alligatorMat = new THREE.MeshStandardMaterial({
    color: 0x162233,
    roughness: 0.62,
    metalness: 0.08,
  });

  // Layer 1: Sapphire crystal & bezel
  const layerCrystal = new THREE.Group();
  layerCrystal.add(
    new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.11, 32, 96), platinumMat)
  );
  const crystalGeo = new THREE.SphereGeometry(
    1.74,
    64,
    24,
    0,
    Math.PI * 2,
    0,
    0.34
  );
  crystalGeo.rotateX(Math.PI / 2);
  const crystalMesh = new THREE.Mesh(crystalGeo, sapphireMat);
  crystalMesh.position.z = -1.42;
  layerCrystal.add(crystalMesh);
  watchGroup.add(layerCrystal);

  // Layer 2: Guilloche dial with physical 6-o'clock tourbillon aperture
  const layerDial = new THREE.Group();
  const dialTex = createGuillocheTexture(THREE);
  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTex,
    roughness: 0.36,
    metalness: 0.32,
  });

  const dialRadius = 1.66;
  const dialShape = new THREE.Shape();
  dialShape.absarc(0, 0, dialRadius, 0, Math.PI * 2, false);
  const tourbillonCutout = new THREE.Path();
  tourbillonCutout.absarc(0, -0.74, 0.48, 0, Math.PI * 2, true);
  dialShape.holes.push(tourbillonCutout);

  const dialGeo = new THREE.ExtrudeGeometry(dialShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.006,
    bevelThickness: 0.006,
  });
  dialGeo.center();

  // Normalize planar UVs so canvas top (12h) aligns cleanly with +Y
  const posAttr = dialGeo.attributes.position;
  const uvAttr = dialGeo.attributes.uv;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvAttr.setXY(i, px / (dialRadius * 2) + 0.5, py / (dialRadius * 2) + 0.5);
  }
  uvAttr.needsUpdate = true;

  const dialPlate = new THREE.Mesh(dialGeo, dialMat);
  layerDial.add(dialPlate);

  for (let h = 0; h < 12; h++) {
    if (h === 6) continue;
    const angle = (h / 12) * Math.PI * 2;
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(h % 3 === 0 ? 0.055 : 0.036, 0.19, 0.03),
      platinumMat
    );
    marker.position.set(Math.sin(angle) * 1.24, Math.cos(angle) * 1.24, 0.032);
    marker.rotation.z = -angle;
    layerDial.add(marker);
  }

  const apertureRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.49, 0.025, 20, 64),
    platinumMat
  );
  apertureRing.position.set(0, -0.74, 0.03);
  layerDial.add(apertureRing);

  const hourHandPivot = new THREE.Group();
  hourHandPivot.position.z = 0.075;
  const hourShape = new THREE.Mesh(
    new THREE.BoxGeometry(0.052, 0.78, 0.018),
    bluedSteelMat
  );
  hourShape.position.y = 0.32;
  hourHandPivot.add(hourShape);
  layerDial.add(hourHandPivot);

  const minHandPivot = new THREE.Group();
  minHandPivot.position.z = 0.095;
  const minShape = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 1.18, 0.015),
    bluedSteelMat
  );
  minShape.position.y = 0.48;
  minHandPivot.add(minShape);
  layerDial.add(minHandPivot);

  const centerPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.08, 24),
    bluedSteelMat
  );
  centerPin.rotation.x = Math.PI / 2;
  centerPin.position.z = 0.09;
  layerDial.add(centerPin);
  watchGroup.add(layerDial);

  // Layer 3: Flying tourbillon cage & balance wheel
  const layerTourbillon = new THREE.Group();
  const tourbCenter = new THREE.Group();
  tourbCenter.position.set(0, -0.74, 0);

  const lowerBridge = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.09, 0.045),
    brushedPlatinumMat
  );
  lowerBridge.position.z = -0.07;
  tourbCenter.add(lowerBridge);

  const tourbillonCage = new THREE.Group();
  tourbillonCage.add(
    new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 16, 48), platinumMat)
  );

  for (let arm = 0; arm < 3; arm++) {
    const a = (arm / 3) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.42, 0.022),
      platinumMat
    );
    spoke.position.set(Math.sin(a) * 0.21, Math.cos(a) * 0.21, 0.02);
    spoke.rotation.z = -a;
    tourbillonCage.add(spoke);

    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.03, 14),
      bluedSteelMat
    );
    screw.rotation.x = Math.PI / 2;
    screw.position.set(Math.sin(a) * 0.38, Math.cos(a) * 0.38, 0.025);
    tourbillonCage.add(screw);
  }

  const chaton = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 0.036, 24),
    goldBrassMat
  );
  chaton.rotation.x = Math.PI / 2;
  chaton.position.z = 0.028;
  tourbillonCage.add(chaton);

  const tourbRuby = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.044, 24),
    rubyMat
  );
  tourbRuby.rotation.x = Math.PI / 2;
  tourbRuby.position.z = 0.032;
  tourbillonCage.add(tourbRuby);

  const balanceWheel = new THREE.Group();
  balanceWheel.position.z = -0.02;
  balanceWheel.add(
    new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 16, 40), goldBrassMat)
  );
  balanceWheel.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.032, 0.018), goldBrassMat)
  );

  for (let w = 0; w < 8; w++) {
    const ang = (w / 8) * Math.PI * 2;
    const weight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.036, 10),
      platinumMat
    );
    weight.position.set(Math.cos(ang) * 0.3, Math.sin(ang) * 0.3, 0);
    weight.rotation.z = ang + Math.PI / 2;
    balanceWheel.add(weight);
  }

  tourbillonCage.add(balanceWheel);
  tourbCenter.add(tourbillonCage);
  layerTourbillon.add(tourbCenter);
  watchGroup.add(layerTourbillon);

  // Layer 4: Gear train
  const layerGears = new THREE.Group();
  const mainBarrel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.58, 0.14, 40, 0.07),
    goldBrassMat
  );
  mainBarrel.position.set(-0.56, 0.54, 0);
  layerGears.add(mainBarrel);

  const centerWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.46, 0.1, 32, 0.05),
    goldBrassMat
  );
  centerWheel.position.set(0, 0.08, 0.02);
  layerGears.add(centerWheel);

  const thirdWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.34, 0.07, 26, 0.045),
    platinumMat
  );
  thirdWheel.position.set(0.66, 0.44, -0.01);
  layerGears.add(thirdWheel);

  const fourthWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.28, 0.06, 24, 0.045),
    goldBrassMat
  );
  fourthWheel.position.set(0.58, -0.26, 0.01);
  layerGears.add(fourthWheel);

  [
    [-0.56, 0.54],
    [0, 0.08],
    [0.66, 0.44],
    [0.58, -0.26],
  ].forEach(([jx, jy]) => {
    const jc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.08, 20),
      goldBrassMat
    );
    jc.rotation.x = Math.PI / 2;
    jc.position.set(jx, jy, 0.03);
    layerGears.add(jc);

    const jr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.09, 20),
      rubyMat
    );
    jr.rotation.x = Math.PI / 2;
    jr.position.set(jx, jy, 0.032);
    layerGears.add(jr);
  });
  watchGroup.add(layerGears);

  // Layer 5: German silver 3/4 mainplate
  const layerMainplate = new THREE.Group();
  const cotesTex = createCotesDeGeneveTexture(THREE);
  const plateMat = new THREE.MeshStandardMaterial({
    map: cotesTex,
    metalness: 0.85,
    roughness: 0.28,
    envMapIntensity: 1.3,
  });
  const mainplateShape = new THREE.Shape();
  mainplateShape.absarc(0, 0, 1.56, 0, Math.PI * 2, false);
  const plateHole = new THREE.Path();
  plateHole.absarc(0, -0.74, 0.46, 0, Math.PI * 2, true);
  mainplateShape.holes.push(plateHole);

  const plateGeo = new THREE.ExtrudeGeometry(mainplateShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.018,
    bevelThickness: 0.018,
  });
  plateGeo.center();
  layerMainplate.add(new THREE.Mesh(plateGeo, plateMat));

  for (let b = 0; b < 7; b++) {
    const ang = (b / 7) * Math.PI * 1.5 - 0.5;
    const sx = Math.cos(ang) * 1.28;
    const sy = Math.sin(ang) * 1.28;
    if (sy < -0.35 && Math.abs(sx) < 0.55) continue;
    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.12, 16),
      bluedSteelMat
    );
    screw.rotation.x = Math.PI / 2;
    screw.position.set(sx, sy, 0.01);
    layerMainplate.add(screw);
  }
  watchGroup.add(layerMainplate);

  // Layer 6: Case, lugs, crown, rotor, straps
  const layerCase = new THREE.Group();
  const caseRingGeo = new THREE.CylinderGeometry(1.86, 1.84, 0.46, 84, 1, true);
  caseRingGeo.rotateX(Math.PI / 2);
  layerCase.add(new THREE.Mesh(caseRingGeo, brushedPlatinumMat));

  const backBezel = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.11, 24, 84),
    platinumMat
  );
  backBezel.position.z = -0.22;
  layerCase.add(backBezel);

  [
    [-1.08, 1.88],
    [1.08, 1.88],
    [-1.08, -1.88],
    [1.08, -1.88],
  ].forEach(([lx, ly]) => {
    const lug = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.68, 0.34),
      platinumMat
    );
    lug.position.set(lx, ly, -0.02);
    lug.rotation.x = ly > 0 ? 0.12 : -0.12;
    layerCase.add(lug);
  });

  const crownGroup = new THREE.Group();
  crownGroup.position.set(2.02, 0, 0);
  const crownBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.24, 24),
    platinumMat
  );
  crownBody.rotation.z = Math.PI / 2;
  crownGroup.add(crownBody);
  const crownStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.25, 16),
    brushedPlatinumMat
  );
  crownStem.rotation.z = Math.PI / 2;
  crownStem.position.x = -0.14;
  crownGroup.add(crownStem);
  layerCase.add(crownGroup);

  const rotorPivot = new THREE.Group();
  rotorPivot.position.z = -0.26;
  const rotorArc = new THREE.Mesh(
    new THREE.TorusGeometry(1.22, 0.13, 12, 48, Math.PI * 0.95),
    goldBrassMat
  );
  rotorArc.rotation.z = -Math.PI * 0.47;
  rotorPivot.add(rotorArc);
  const rotorArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 1.24, 0.03),
    brushedPlatinumMat
  );
  rotorArm.position.set(0.6, 0, 0);
  rotorArm.rotation.z = Math.PI / 2;
  rotorPivot.add(rotorArm);
  layerCase.add(rotorPivot);

  const topStrap = new THREE.Mesh(
    new THREE.BoxGeometry(1.86, 1.45, 0.18),
    alligatorMat
  );
  topStrap.position.set(0, 2.52, -0.1);
  topStrap.rotation.x = 0.24;
  layerCase.add(topStrap);

  const botStrap = new THREE.Mesh(
    new THREE.BoxGeometry(1.86, 1.45, 0.18),
    alligatorMat
  );
  botStrap.position.set(0, -2.52, -0.1);
  botStrap.rotation.x = -0.24;
  layerCase.add(botStrap);

  watchGroup.add(layerCase);

  // Drag Controls
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    container.style.cursor = "grabbing";
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    stateRef.current.targetDragRotY += dx * 0.0065;
    stateRef.current.targetDragRotX = THREE.MathUtils.clamp(
      stateRef.current.targetDragRotX + dy * 0.0055,
      -0.85,
      0.85
    );
  };
  const onPointerUp = () => {
    isDragging = false;
    container.style.cursor = "grab";
  };

  const domEl = renderer.domElement;
  domEl.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);

  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  let rafId = 0;
  let simTime = 0;
  let lastTime = performance.now();
  let notified = false;

  const animate = (now: number) => {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!stateRef.current.isVisible && notified) return;

    const s = stateRef.current;
    simTime += dt * s.speedMultiplier;

    s.currentExplode = THREE.MathUtils.lerp(
      s.currentExplode,
      s.targetExplode,
      0.045
    );
    s.dragRotX = THREE.MathUtils.lerp(s.dragRotX, s.targetDragRotX, 0.055);
    s.dragRotY = THREE.MathUtils.lerp(s.dragRotY, s.targetDragRotY, 0.055);

    targetCamVec.set(...s.targetCamPos);
    targetLookVec.set(...s.targetLookAt);
    currentCamPos.lerp(targetCamVec, 0.04);
    currentLookAt.lerp(targetLookVec, 0.04);

    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    watchGroup.rotation.x = s.dragRotX + Math.sin(now * 0.00055) * 0.025;
    watchGroup.rotation.y = s.dragRotY + Math.cos(now * 0.00042) * 0.035;
    watchGroup.position.y = Math.sin(now * 0.0007) * 0.04;

    const ex = s.currentExplode;
    layerCrystal.position.z = 0.26 + ex * 1.45;
    layerDial.position.z = 0.14 + ex * 0.85;
    layerTourbillon.position.z = 0.04 + ex * 0.35;
    layerGears.position.z = -0.06 - ex * 0.18;
    layerMainplate.position.z = -0.18 - ex * 0.72;
    layerCase.position.z = -0.12 - ex * 1.3;

    tourbillonCage.rotation.z = -(simTime * Math.PI * 2) / 60;
    balanceWheel.rotation.z = Math.sin(simTime * Math.PI * 8) * 1.45;
    mainBarrel.rotation.z = simTime * 0.045;
    centerWheel.rotation.z = -simTime * 0.11;
    thirdWheel.rotation.z = simTime * 0.24;
    fourthWheel.rotation.z = -simTime * 0.42;

    const d = new Date();
    const baseSec = d.getSeconds() + d.getMilliseconds() / 1000 + simTime * 0.2;
    const mins = d.getMinutes() + baseSec / 60;
    const hrs = (d.getHours() % 12) + mins / 60;
    hourHandPivot.rotation.z = -(hrs / 12) * Math.PI * 2;
    minHandPivot.rotation.z = -(mins / 60) * Math.PI * 2;

    rotorPivot.rotation.z =
      Math.sin(now * 0.0008 + s.dragRotY * 2) * 0.55 - 0.8;

    renderer.render(scene, camera);
    if (!notified) {
      notified = true;
      onReady();
    }
  };

  rafId = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(rafId);
    domEl.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("resize", onResize);
    envTex.dispose();
    dialTex.dispose();
    cotesTex.dispose();
    renderer.dispose();
    if (domEl.parentNode === container) {
      container.removeChild(domEl);
    }
  };
}
