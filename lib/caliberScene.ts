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

function createGuillocheDialTexture(
  THREE: typeof THREE_NS
): THREE_NS.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const cx = size / 2;
  const cy = size / 2;

  // Warm silvery-alabaster sunray dial gradient
  const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, size * 0.5);
  grad.addColorStop(0, "#FAF8F4");
  grad.addColorStop(0.55, "#ECE7DD");
  grad.addColorStop(0.86, "#DFD8CA");
  grad.addColorStop(1, "#CEC4B3");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine Clous de Paris & radial engine-turned guilloche
  for (let r = 42; r < size * 0.41; r += 6) {
    ctx.strokeStyle = r % 12 === 0 ? "rgba(154, 122, 76, 0.14)" : "rgba(40, 32, 24, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let a = 0; a < 240; a++) {
    const angle = (a / 240) * Math.PI * 2;
    ctx.strokeStyle =
      a % 2 === 0 ? "rgba(255, 255, 255, 0.34)" : "rgba(65, 52, 38, 0.045)";
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * 32, cy + Math.sin(angle) * 32);
    ctx.lineTo(
      cx + Math.cos(angle) * size * 0.415,
      cy + Math.sin(angle) * size * 0.415
    );
    ctx.stroke();
  }

  // Outer satin chapter ring
  ctx.strokeStyle = "#5B4A3A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.422, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.456, 0, Math.PI * 2);
  ctx.stroke();

  // Railway minute ticks & quarter numerals
  for (let i = 0; i < 60; i++) {
    const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const r1 = size * (isMajor ? 0.41 : 0.424);
    const r2 = size * 0.456;
    ctx.strokeStyle = isMajor ? "#1B1815" : "#4E453B";
    ctx.lineWidth = isMajor ? 3.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
    ctx.stroke();
  }

  // Power reserve sector at 10 o'clock
  const prCx = cx - size * 0.17;
  const prCy = cy - size * 0.12;
  ctx.strokeStyle = "#8C2335";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(prCx, prCy, size * 0.085, Math.PI * 1.15, Math.PI * 1.65);
  ctx.stroke();

  ctx.strokeStyle = "#2E2720";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(prCx, prCy, size * 0.085, Math.PI * 1.65, Math.PI * 2.15);
  ctx.stroke();

  ctx.fillStyle = "#4A4137";
  ctx.font = "500 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("72H RESERVE", prCx, prCy + size * 0.045);

  // Small 12-hour Roman numeral & signature
  ctx.fillStyle = "#1B1815";
  ctx.font = "500 28px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("VALMONT & FILS", cx, cy - size * 0.21);

  ctx.font = "400 13px sans-serif";
  ctx.fillStyle = "#7D5838";
  ctx.fillText("FLEURIER · SUISSE", cx, cy - size * 0.175);

  ctx.fillStyle = "#3E362E";
  ctx.font = "400 12px sans-serif";
  ctx.fillText("TOURBILLON SOUVERAIN", cx, cy + size * 0.055);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createPerlageTexture(THREE: typeof THREE_NS): THREE_NS.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#DDD7CC";
  ctx.fillRect(0, 0, size, size);

  // Overlapping engine-turned perlage circles
  for (let y = 0; y <= size; y += 22) {
    for (let x = 0; x <= size; x += 22) {
      const offset = (Math.floor(y / 22) % 2) * 11;
      const g = ctx.createRadialGradient(
        x + offset,
        y,
        2,
        x + offset,
        y,
        15
      );
      g.addColorStop(0, "rgba(255, 253, 249, 0.7)");
      g.addColorStop(0.65, "rgba(196, 186, 170, 0.45)");
      g.addColorStop(1, "rgba(130, 118, 102, 0.28)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x + offset, y, 15, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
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

  ctx.fillStyle = "#D6CFC3";
  ctx.fillRect(0, 0, size, size);

  const stripeCount = 16;
  const stripeW = size / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    const x = i * stripeW;
    const g = ctx.createLinearGradient(x, 0, x + stripeW, 0);
    g.addColorStop(0, "#B8B0A2");
    g.addColorStop(0.42, "#EAE5DC");
    g.addColorStop(0.55, "#F9F6F0");
    g.addColorStop(1, "#B8B0A2");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, stripeW, size);

    ctx.strokeStyle = "rgba(80, 68, 54, 0.22)";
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

function createAlligatorTexture(THREE: typeof THREE_NS): THREE_NS.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#5B4333";
  ctx.fillRect(0, 0, size, size);

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 7; col++) {
      const x = col * 36 + (row % 2) * 8;
      const y = row * 26;
      const grad = ctx.createLinearGradient(x, y, x + 32, y + 22);
      grad.addColorStop(0, "#6E523F");
      grad.addColorStop(1, "#453124");
      ctx.fillStyle = grad;
      ctx.fillRect(x + 2, y + 2, 30, 20);
    }
  }

  // Saddle stitch edges
  ctx.strokeStyle = "#D8C9B4";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.lineTo(12, size);
  ctx.moveTo(size - 12, 0);
  ctx.lineTo(size - 12, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGearGeometry(
  THREE: typeof THREE_NS,
  outerR: number,
  innerR: number,
  teeth: number,
  thickness: number,
  spokes = 5
): THREE_NS.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const rootR = outerR * 0.87;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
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

  if (outerR > 0.24 && innerR < outerR * 0.45) {
    for (let s = 0; s < spokes; s++) {
      const ang = (s / spokes) * Math.PI * 2;
      const holeSpoke = new THREE.Path();
      const midR = (rootR + innerR) * 0.52;
      holeSpoke.absarc(
        Math.cos(ang) * midR,
        Math.sin(ang) * midR,
        (rootR - innerR) * 0.21,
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
    bevelSize: 0.006,
    bevelThickness: 0.006,
  });
  geo.center();
  return geo;
}

function buildBreguetHandGeometry(
  THREE: typeof THREE_NS,
  length: number,
  width: number
): THREE_NS.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const tail = -0.18;
  const pommeY = length * 0.72;
  const pommeR = width * 1.45;

  shape.moveTo(-width * 0.55, tail);
  shape.lineTo(width * 0.55, tail);
  shape.lineTo(width * 0.38, pommeY - pommeR);
  shape.absarc(0, pommeY, pommeR, -Math.PI * 0.35, Math.PI * 0.35, false);
  shape.lineTo(width * 0.14, length);
  shape.lineTo(-width * 0.14, length);
  shape.lineTo(-width * 0.38, pommeY + pommeR * 0.7);
  shape.absarc(0, pommeY, pommeR, Math.PI * 0.65, Math.PI * 1.35, false);
  shape.closePath();

  const eyeHole = new THREE.Path();
  eyeHole.absarc(0, pommeY, pommeR * 0.55, 0, Math.PI * 2, true);
  shape.holes.push(eyeHole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.004,
    bevelThickness: 0.004,
  });
  return geo;
}

function buildHairspringGeometry(THREE: typeof THREE_NS): THREE_NS.TubeGeometry {
  const pts: THREE_NS.Vector3[] = [];
  const turns = 5.5;
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const radius = 0.045 + t * 0.175;
    pts.push(
      new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 160, 0.0055, 6, false);
}

function buildDaylightStudioEnvironment(
  THREE: typeof THREE_NS,
  renderer: THREE_NS.WebGLRenderer
): THREE_NS.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  // Rich dark-charcoal studio flags give Platinum & Rose Gold crisp photographic specular edges
  envScene.background = new THREE.Color(0x231e19);

  const panels: Array<{
    pos: [number, number, number];
    scale: [number, number, number];
    color: number;
    intensity: number;
  }> = [
    { pos: [6, 9, 8], scale: [9, 6, 0.2], color: 0xfffaf2, intensity: 4.5 },
    { pos: [-8, 5, 6], scale: [6, 11, 0.2], color: 0xf7eee0, intensity: 3.2 },
    { pos: [0, -8, 5], scale: [12, 4, 0.2], color: 0xc2b29b, intensity: 1.5 },
    { pos: [2, 4, -9], scale: [14, 7, 0.2], color: 0xfff4e4, intensity: 2.8 },
    { pos: [-4, -4, -6], scale: [4, 4, 0.2], color: 0xe39b74, intensity: 2.0 },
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
 * Mounts the hyper-detailed 8-layer daylight mechanical watch & tourbillon
 * inside a warm gallery studio environment.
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
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envTex = buildDaylightStudioEnvironment(THREE, renderer);
  scene.environment = envTex;

  const currentCamPos = new THREE.Vector3(...stateRef.current.targetCamPos);
  const currentLookAt = new THREE.Vector3(...stateRef.current.targetLookAt);
  const targetCamVec = new THREE.Vector3();
  const targetLookVec = new THREE.Vector3();

  const camera = new THREE.PerspectiveCamera(
    33,
    container.clientWidth / container.clientHeight,
    0.1,
    50
  );
  camera.position.copy(currentCamPos);

  const keyLight = new THREE.DirectionalLight(0xfff9f0, 2.2);
  keyLight.position.set(5, 7, 7);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xf2e6d6, 1.4);
  fillLight.position.set(-6, 3, 5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
  rimLight.position.set(0, -4, -5);
  scene.add(rimLight);

  const watchGroup = new THREE.Group();
  scene.add(watchGroup);

  // Warm Daylight PBR Materials
  const platinumMat = new THREE.MeshStandardMaterial({
    color: 0xe7e4dd,
    metalness: 0.94,
    roughness: 0.16,
    envMapIntensity: 1.25,
  });
  const brushedPlatinumMat = new THREE.MeshStandardMaterial({
    color: 0xd5d0c7,
    metalness: 0.9,
    roughness: 0.32,
    envMapIntensity: 1.15,
  });
  const roseGoldMat = new THREE.MeshStandardMaterial({
    color: 0xcf8b63,
    metalness: 0.94,
    roughness: 0.18,
    envMapIntensity: 1.35,
  });
  const champagneBrassMat = new THREE.MeshStandardMaterial({
    color: 0xd9bb7c,
    metalness: 0.92,
    roughness: 0.22,
    envMapIntensity: 1.3,
  });
  const bluedCopperHandMat = new THREE.MeshStandardMaterial({
    color: 0x3b271e,
    metalness: 0.88,
    roughness: 0.18,
    envMapIntensity: 1.4,
  });
  const bronzeAccentMat = new THREE.MeshStandardMaterial({
    color: 0xb45e3b,
    metalness: 0.88,
    roughness: 0.18,
    envMapIntensity: 1.45,
  });
  const rubyMat = new THREE.MeshPhysicalMaterial({
    color: 0x9c1630,
    metalness: 0.05,
    roughness: 0.08,
    transmission: 0.55,
    ior: 1.77,
    clearcoat: 1,
  });
  const sapphireMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbf9f5,
    metalness: 0,
    roughness: 0.05,
    transmission: 0.9,
    transparent: true,
    opacity: 0.32,
    ior: 1.77,
    reflectivity: 0.85,
    clearcoat: 1,
    depthWrite: false,
  });

  // LAYER 1: Stepped Platinum Bezel & Domed Sapphire
  const layerCrystal = new THREE.Group();
  layerCrystal.add(
    new THREE.Mesh(new THREE.TorusGeometry(1.79, 0.095, 32, 96), platinumMat)
  );
  const innerBezelStep = new THREE.Mesh(
    new THREE.TorusGeometry(1.68, 0.04, 24, 96),
    roseGoldMat
  );
  innerBezelStep.position.z = -0.02;
  layerCrystal.add(innerBezelStep);

  const crystalGeo = new THREE.SphereGeometry(
    1.73,
    64,
    24,
    0,
    Math.PI * 2,
    0,
    0.34
  );
  crystalGeo.rotateX(Math.PI / 2);
  const crystalMesh = new THREE.Mesh(crystalGeo, sapphireMat);
  crystalMesh.position.z = -1.41;
  layerCrystal.add(crystalMesh);
  watchGroup.add(layerCrystal);

  // LAYER 2: Sculpted Breguet Pomme Hands & Power Reserve Needle
  const layerHands = new THREE.Group();
  const hourHandPivot = new THREE.Group();
  hourHandPivot.position.z = 0.02;
  hourHandPivot.add(
    new THREE.Mesh(buildBreguetHandGeometry(THREE, 0.84, 0.044), bluedCopperHandMat)
  );
  layerHands.add(hourHandPivot);

  const minHandPivot = new THREE.Group();
  minHandPivot.position.z = 0.05;
  minHandPivot.add(
    new THREE.Mesh(buildBreguetHandGeometry(THREE, 1.24, 0.032), bronzeAccentMat)
  );
  layerHands.add(minHandPivot);

  const centerCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.09, 24),
    roseGoldMat
  );
  centerCap.rotation.x = Math.PI / 2;
  centerCap.position.z = 0.045;
  layerHands.add(centerCap);

  // Power reserve needle at 10 o'clock
  const prNeedlePivot = new THREE.Group();
  prNeedlePivot.position.set(-0.56, 0.39, 0.03);
  const prNeedle = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 0.24, 0.012),
    bronzeAccentMat
  );
  prNeedle.position.y = 0.1;
  prNeedlePivot.add(prNeedle);
  prNeedlePivot.rotation.z = -0.55;
  layerHands.add(prNeedlePivot);
  watchGroup.add(layerHands);

  // LAYER 3: Guilloche Dial with Physical Open Window & Applied Rose-Gold Indices
  const layerDial = new THREE.Group();
  const dialTex = createGuillocheDialTexture(THREE);
  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTex,
    roughness: 0.42,
    metalness: 0.22,
  });

  const dialRadius = 1.66;
  const dialShape = new THREE.Shape();
  dialShape.absarc(0, 0, dialRadius, 0, Math.PI * 2, false);
  const tourbCut = new THREE.Path();
  tourbCut.absarc(0, -0.74, 0.49, 0, Math.PI * 2, true);
  dialShape.holes.push(tourbCut);

  const dialGeo = new THREE.ExtrudeGeometry(dialShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.006,
    bevelThickness: 0.006,
  });
  dialGeo.center();

  const posAttr = dialGeo.attributes.position;
  const uvAttr = dialGeo.attributes.uv;
  for (let i = 0; i < posAttr.count; i++) {
    uvAttr.setXY(
      i,
      posAttr.getX(i) / (dialRadius * 2) + 0.5,
      posAttr.getY(i) / (dialRadius * 2) + 0.5
    );
  }
  uvAttr.needsUpdate = true;

  layerDial.add(new THREE.Mesh(dialGeo, dialMat));

  // Applied faceted rose-gold hour markers
  for (let h = 0; h < 12; h++) {
    if (h === 6) continue;
    const angle = (h / 12) * Math.PI * 2;
    const isQuarter = h % 3 === 0;
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(isQuarter ? 0.065 : 0.038, isQuarter ? 0.24 : 0.18, 0.036),
      roseGoldMat
    );
    marker.position.set(Math.sin(angle) * 1.24, Math.cos(angle) * 1.24, 0.036);
    marker.rotation.z = -angle;
    layerDial.add(marker);
  }

  // Beveled tourbillon aperture frame
  const apertureFrame = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.032, 24, 64),
    roseGoldMat
  );
  apertureFrame.position.set(0, -0.74, 0.03);
  layerDial.add(apertureFrame);
  watchGroup.add(layerDial);

  // LAYER 4: Hyper-Detailed 60s Flying Tourbillon + Breathing Breguet Hairspring
  const layerTourbillon = new THREE.Group();
  const tourbCenter = new THREE.Group();
  tourbCenter.position.set(0, -0.74, 0);

  // Stepped bridge & swan-neck regulator arm
  const tourbBridge = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.095, 0.05),
    brushedPlatinumMat
  );
  tourbBridge.position.z = -0.095;
  tourbCenter.add(tourbBridge);

  const escapeWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.17, 0.04, 15, 0.025, 3),
    bronzeAccentMat
  );
  escapeWheel.position.set(0.24, 0.15, -0.045);
  tourbCenter.add(escapeWheel);

  // Rotating 3-arm tourbillon carriage
  const tourbillonCage = new THREE.Group();
  tourbillonCage.add(
    new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 18, 56), platinumMat)
  );
  tourbillonCage.add(
    new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.012, 14, 48), roseGoldMat)
  );

  for (let arm = 0; arm < 3; arm++) {
    const a = (arm / 3) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.44, 0.024),
      platinumMat
    );
    spoke.position.set(Math.sin(a) * 0.22, Math.cos(a) * 0.22, 0.028);
    spoke.rotation.z = -a;
    tourbillonCage.add(spoke);

    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.036, 16),
      bronzeAccentMat
    );
    screw.rotation.x = Math.PI / 2;
    screw.position.set(Math.sin(a) * 0.39, Math.cos(a) * 0.39, 0.03);
    tourbillonCage.add(screw);
  }

  // Center jewel chaton
  const chaton = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.042, 24),
    roseGoldMat
  );
  chaton.rotation.x = Math.PI / 2;
  chaton.position.z = 0.032;
  tourbillonCage.add(chaton);

  const tourbRuby = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.052, 0.052, 24),
    rubyMat
  );
  tourbRuby.rotation.x = Math.PI / 2;
  tourbRuby.position.z = 0.036;
  tourbillonCage.add(tourbRuby);

  // Oscillating Balance Wheel with 10 timing screws + Spiral Hairspring
  const balanceWheel = new THREE.Group();
  balanceWheel.position.z = -0.015;
  balanceWheel.add(
    new THREE.Mesh(
      new THREE.TorusGeometry(0.295, 0.024, 18, 48),
      champagneBrassMat
    )
  );
  balanceWheel.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.032, 0.018), champagneBrassMat)
  );

  for (let w = 0; w < 10; w++) {
    const ang = (w / 10) * Math.PI * 2;
    const weight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.04, 12),
      roseGoldMat
    );
    weight.position.set(Math.cos(ang) * 0.315, Math.sin(ang) * 0.315, 0);
    weight.rotation.z = ang + Math.PI / 2;
    balanceWheel.add(weight);
  }

  const hairspringMesh = new THREE.Mesh(
    buildHairspringGeometry(THREE),
    bronzeAccentMat
  );
  hairspringMesh.position.z = 0.018;
  balanceWheel.add(hairspringMesh);

  tourbillonCage.add(balanceWheel);
  tourbCenter.add(tourbillonCage);
  layerTourbillon.add(tourbCenter);
  watchGroup.add(layerTourbillon);

  // LAYER 5: Twin Barrels & 6-Gear Train with Ruby Chatons
  const layerGears = new THREE.Group();
  const barrelLeft = new THREE.Mesh(
    buildGearGeometry(THREE, 0.56, 0.14, 42, 0.08, 6),
    champagneBrassMat
  );
  barrelLeft.position.set(-0.58, 0.52, 0);
  layerGears.add(barrelLeft);

  const barrelRight = new THREE.Mesh(
    buildGearGeometry(THREE, 0.44, 0.1, 34, 0.06, 5),
    roseGoldMat
  );
  barrelRight.position.set(0.62, 0.48, -0.01);
  layerGears.add(barrelRight);

  const centerWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.45, 0.1, 36, 0.055, 5),
    champagneBrassMat
  );
  centerWheel.position.set(0, 0.08, 0.02);
  layerGears.add(centerWheel);

  const thirdWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.3, 0.065, 28, 0.045, 5),
    platinumMat
  );
  thirdWheel.position.set(-0.62, -0.26, 0.01);
  layerGears.add(thirdWheel);

  const fourthWheel = new THREE.Mesh(
    buildGearGeometry(THREE, 0.28, 0.06, 26, 0.045, 5),
    champagneBrassMat
  );
  fourthWheel.position.set(0.58, -0.26, 0.01);
  layerGears.add(fourthWheel);

  [
    [-0.58, 0.52],
    [0.62, 0.48],
    [0, 0.08],
    [-0.62, -0.26],
    [0.58, -0.26],
  ].forEach(([jx, jy]) => {
    const jc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.095, 24),
      roseGoldMat
    );
    jc.rotation.x = Math.PI / 2;
    jc.position.set(jx, jy, 0.032);
    layerGears.add(jc);

    const jr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, 0.105, 24),
      rubyMat
    );
    jr.rotation.x = Math.PI / 2;
    jr.position.set(jx, jy, 0.034);
    layerGears.add(jr);
  });
  watchGroup.add(layerGears);

  // LAYER 6: Stepped Cotes de Geneve Bridges
  const layerBridges = new THREE.Group();
  const cotesTex = createCotesDeGeneveTexture(THREE);
  const bridgeMat = new THREE.MeshStandardMaterial({
    map: cotesTex,
    metalness: 0.78,
    roughness: 0.28,
    envMapIntensity: 1.2,
  });

  const bridgeShape = new THREE.Shape();
  bridgeShape.absarc(0, 0, 1.48, -0.35, Math.PI * 1.35, false);
  bridgeShape.absarc(0, -0.74, 0.52, Math.PI * 0.2, Math.PI * 0.8, true);
  bridgeShape.closePath();

  const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  });
  bridgeGeo.center();
  const bridgeMesh = new THREE.Mesh(bridgeGeo, bridgeMat);
  bridgeMesh.position.y = 0.26;
  layerBridges.add(bridgeMesh);

  for (let s = 0; s < 8; s++) {
    const ang = (s / 8) * Math.PI * 1.4 - 0.3;
    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.11, 16),
      bronzeAccentMat
    );
    screw.rotation.x = Math.PI / 2;
    screw.position.set(Math.cos(ang) * 1.18, Math.sin(ang) * 1.05 + 0.2, 0.02);
    layerBridges.add(screw);
  }
  watchGroup.add(layerBridges);

  // LAYER 7: Perlage Mainplate
  const layerMainplate = new THREE.Group();
  const perlageTex = createPerlageTexture(THREE);
  const perlageMat = new THREE.MeshStandardMaterial({
    map: perlageTex,
    metalness: 0.72,
    roughness: 0.34,
    envMapIntensity: 1.1,
  });

  const plateShape = new THREE.Shape();
  plateShape.absarc(0, 0, 1.56, 0, Math.PI * 2, false);
  const plateHole = new THREE.Path();
  plateHole.absarc(0, -0.74, 0.48, 0, Math.PI * 2, true);
  plateShape.holes.push(plateHole);

  const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.014,
  });
  plateGeo.center();
  layerMainplate.add(new THREE.Mesh(plateGeo, perlageMat));
  watchGroup.add(layerMainplate);

  // LAYER 8: Sculpted Case, Curved Lugs, Fluted Crown, 22K Rotor & Alligator Straps
  const layerCase = new THREE.Group();
  const caseBand = new THREE.CylinderGeometry(1.86, 1.84, 0.46, 84, 1, true);
  caseBand.rotateX(Math.PI / 2);
  layerCase.add(new THREE.Mesh(caseBand, brushedPlatinumMat));

  const caseBackRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.1, 24, 84),
    platinumMat
  );
  caseBackRim.position.z = -0.22;
  layerCase.add(caseBackRim);

  // Tapered sculpted teardrop lugs
  [
    [-1.02, 1.84],
    [1.02, 1.84],
    [-1.02, -1.84],
    [1.02, -1.84],
  ].forEach(([lx, ly]) => {
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.19, 0.72, 20),
      platinumMat
    );
    lug.position.set(lx, ly, -0.02);
    lug.rotation.x = ly > 0 ? 0.16 : -0.16;
    lug.rotation.z = lx > 0 ? (ly > 0 ? -0.08 : 0.08) : ly > 0 ? 0.08 : -0.08;
    layerCase.add(lug);
  });

  // Fluted 16-tooth crown with bronze cabochon
  const crownGroup = new THREE.Group();
  crownGroup.position.set(2.03, 0, 0);
  const crownGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.22, 18);
  crownGeo.rotateZ(Math.PI / 2);
  crownGroup.add(new THREE.Mesh(crownGeo, platinumMat));

  const cabochon = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 20, 16),
    bronzeAccentMat
  );
  cabochon.position.x = 0.09;
  crownGroup.add(cabochon);

  const crownStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.25, 16),
    roseGoldMat
  );
  crownStem.rotation.z = Math.PI / 2;
  crownStem.position.x = -0.14;
  crownGroup.add(crownStem);
  layerCase.add(crownGroup);

  // Openworked 22K Rose-Gold Guilloche Oscillating Weight (Rotor)
  const rotorPivot = new THREE.Group();
  rotorPivot.position.z = -0.28;
  const rotorRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.26, 0.14, 16, 48, Math.PI * 0.96),
    roseGoldMat
  );
  rotorRim.rotation.z = -Math.PI * 0.48;
  rotorPivot.add(rotorRim);

  for (let r = -1; r <= 1; r++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.24, 0.025),
      champagneBrassMat
    );
    spoke.rotation.z = Math.PI / 2 + r * 0.45;
    spoke.position.set(
      Math.cos(r * 0.45) * 0.62,
      Math.sin(r * 0.45) * 0.62,
      0
    );
    rotorPivot.add(spoke);
  }
  const rotorHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24),
    platinumMat
  );
  rotorHub.rotation.x = Math.PI / 2;
  rotorPivot.add(rotorHub);
  layerCase.add(rotorPivot);

  // Stitched warm espresso alligator straps
  const gatorTex = createAlligatorTexture(THREE);
  const alligatorMat = new THREE.MeshStandardMaterial({
    map: gatorTex,
    roughness: 0.68,
    metalness: 0.05,
  });

  const topStrap = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 1.5, 0.18),
    alligatorMat
  );
  topStrap.position.set(0, 2.55, -0.1);
  topStrap.rotation.x = 0.22;
  layerCase.add(topStrap);

  const botStrap = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 1.5, 0.18),
    alligatorMat
  );
  botStrap.position.set(0, -2.55, -0.1);
  botStrap.rotation.x = -0.22;
  layerCase.add(botStrap);

  watchGroup.add(layerCase);

  // Drag Orbit Controls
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
    stateRef.current.targetDragRotY += dx * 0.0068;
    stateRef.current.targetDragRotX = THREE.MathUtils.clamp(
      stateRef.current.targetDragRotX + dy * 0.0055,
      -0.95,
      0.95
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
      0.048
    );
    s.dragRotX = THREE.MathUtils.lerp(s.dragRotX, s.targetDragRotX, 0.055);
    s.dragRotY = THREE.MathUtils.lerp(s.dragRotY, s.targetDragRotY, 0.055);

    targetCamVec.set(...s.targetCamPos);
    targetLookVec.set(...s.targetLookAt);
    currentCamPos.lerp(targetCamVec, 0.042);
    currentLookAt.lerp(targetLookVec, 0.042);

    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    watchGroup.rotation.x = s.dragRotX + Math.sin(now * 0.00055) * 0.022;
    watchGroup.rotation.y = s.dragRotY + Math.cos(now * 0.00042) * 0.032;
    watchGroup.position.y = Math.sin(now * 0.0007) * 0.035;

    // 8-Layer Cinematic Axial Separation
    const ex = s.currentExplode;
    layerCrystal.position.z = 0.29 + ex * 1.65;
    layerHands.position.z = 0.16 + ex * 1.15;
    layerDial.position.z = 0.09 + ex * 0.72;
    layerTourbillon.position.z = 0.02 + ex * 0.25;
    layerGears.position.z = -0.05 - ex * 0.22;
    layerBridges.position.z = -0.14 - ex * 0.65;
    layerMainplate.position.z = -0.22 - ex * 1.08;
    layerCase.position.z = -0.16 - ex * 1.55;

    // Horological Kinematics
    tourbillonCage.rotation.z = -(simTime * Math.PI * 2) / 60;
    const balanceBeat = Math.sin(simTime * Math.PI * 8);
    balanceWheel.rotation.z = balanceBeat * 1.48;
    // Breathing Breguet spiral hairspring expansion & contraction
    const breath = 1 + balanceBeat * 0.065;
    hairspringMesh.scale.set(breath, breath, 1);

    escapeWheel.rotation.z = -simTime * 2.4;
    barrelLeft.rotation.z = simTime * 0.042;
    barrelRight.rotation.z = -simTime * 0.068;
    centerWheel.rotation.z = -simTime * 0.12;
    thirdWheel.rotation.z = simTime * 0.26;
    fourthWheel.rotation.z = -simTime * 0.45;

    const d = new Date();
    const baseSec = d.getSeconds() + d.getMilliseconds() / 1000 + simTime * 0.2;
    const mins = d.getMinutes() + baseSec / 60;
    const hrs = (d.getHours() % 12) + mins / 60;
    hourHandPivot.rotation.z = -(hrs / 12) * Math.PI * 2;
    minHandPivot.rotation.z = -(mins / 60) * Math.PI * 2;
    prNeedlePivot.rotation.z = -0.55 + Math.sin(simTime * 0.35) * 0.08;

    rotorPivot.rotation.z =
      Math.sin(now * 0.0008 + s.dragRotY * 2) * 0.72 - 0.7;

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
    perlageTex.dispose();
    cotesTex.dispose();
    gatorTex.dispose();
    renderer.dispose();
    if (domEl.parentNode === container) {
      container.removeChild(domEl);
    }
  };
}
