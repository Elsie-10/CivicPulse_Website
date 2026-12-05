import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RotateCcw, Layers, Upload, Image as ImageIcon } from 'lucide-react';

interface HeroLogo3DProps {
  brandName?: string;
  logoImageUrl?: string;
}

const DEFAULT_CUSTOM_SVG = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <path d="M60 10 L108 38 L108 82 L60 110 L12 82 L12 38 Z" fill="#1e293b"/>
  <path d="M32 82 L32 42 L60 66 L88 42 L88 82 L74 82 L74 62 L60 75 L46 62 L46 82 Z" fill="#3b82f6"/>
</svg>`;

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    gradient.addColorStop(0, 'rgba(37, 99, 235, 0.34)');
    gradient.addColorStop(0.45, 'rgba(5, 8, 15, 0.52)');
    gradient.addColorStop(1, 'rgba(5, 8, 15, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface AnimatedPart {
  mesh: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
}

function buildCompositeBrandEmblem(isSoftwareGl: boolean): {
  group: THREE.Group;
  parts: AnimatedPart[];
  disposables: { dispose: () => void }[];
} {
  const group = new THREE.Group();
  const parts: AnimatedPart[] = [];
  const disposables: { dispose: () => void }[] = [];

  const brushedTitanium = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#273142'),
    metalness: 0.92,
    roughness: 0.24,
    anisotropy: 0.8,
    anisotropyRotation: Math.PI / 6,
    clearcoat: 0.25,
    clearcoatRoughness: 0.3,
  });

  const satinSilver = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e2e8f0'),
    metalness: 0.88,
    roughness: 0.16,
    anisotropy: 0.75,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
  });

  const cobaltAlloy = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#2563eb'),
    metalness: 0.82,
    roughness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
  });

  const matteGraphite = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#111827'),
    metalness: 0.35,
    roughness: 0.68,
  });

  const opticalCore = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#93c5fd'),
    metalness: 0.05,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.9,
    transparent: true,
    opacity: isSoftwareGl ? 0.55 : 1,
    ior: 1.75,
    thickness: 1.2,
    attenuationColor: new THREE.Color('#1d4ed8'),
    attenuationDistance: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  disposables.push(brushedTitanium, satinSilver, cobaltAlloy, matteGraphite, opticalCore);

  // 1. Chamfered Hexagonal Outer Frame
  const hexShape = new THREE.Shape();
  const outerR = 1.62;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 6;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) hexShape.moveTo(x, y);
    else hexShape.lineTo(x, y);
  }
  hexShape.closePath();

  const innerHole = new THREE.Path();
  const holeR = 1.22;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 6;
    const x = Math.cos(angle) * holeR;
    const y = Math.sin(angle) * holeR;
    if (i === 0) innerHole.moveTo(x, y);
    else innerHole.lineTo(x, y);
  }
  innerHole.closePath();
  hexShape.holes.push(innerHole);

  const frameGeo = new THREE.ExtrudeGeometry(hexShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.045,
    bevelSegments: 4,
  });
  frameGeo.center();
  frameGeo.computeTangents();
  disposables.push(frameGeo);

  const outerFrame = new THREE.Mesh(frameGeo, brushedTitanium);
  outerFrame.castShadow = !isSoftwareGl;
  outerFrame.receiveShadow = !isSoftwareGl;
  group.add(outerFrame);
  parts.push({
    mesh: outerFrame,
    basePos: new THREE.Vector3(0, 0, 0),
    explodeOffset: new THREE.Vector3(0, 0, -0.55),
  });

  // 2. Monogram Wings
  const leftWingShape = new THREE.Shape();
  leftWingShape.moveTo(-0.82, -0.68);
  leftWingShape.lineTo(-0.56, -0.68);
  leftWingShape.lineTo(-0.56, 0.24);
  leftWingShape.lineTo(0.0, -0.26);
  leftWingShape.lineTo(0.0, 0.08);
  leftWingShape.lineTo(-0.58, 0.62);
  leftWingShape.lineTo(-0.82, 0.62);
  leftWingShape.closePath();

  const leftWingGeo = new THREE.ExtrudeGeometry(leftWingShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  leftWingGeo.translate(0, 0, -0.14);
  leftWingGeo.computeTangents();
  disposables.push(leftWingGeo);

  const leftWing = new THREE.Mesh(leftWingGeo, satinSilver);
  leftWing.castShadow = !isSoftwareGl;
  group.add(leftWing);
  parts.push({
    mesh: leftWing,
    basePos: new THREE.Vector3(0, 0, 0.08),
    explodeOffset: new THREE.Vector3(-0.42, 0.14, 0.35),
  });

  const rightWingShape = new THREE.Shape();
  rightWingShape.moveTo(0.82, -0.68);
  rightWingShape.lineTo(0.56, -0.68);
  rightWingShape.lineTo(0.56, 0.24);
  rightWingShape.lineTo(0.0, -0.26);
  rightWingShape.lineTo(0.0, 0.08);
  rightWingShape.lineTo(0.58, 0.62);
  rightWingShape.lineTo(0.82, 0.62);
  rightWingShape.closePath();

  const rightWingGeo = new THREE.ExtrudeGeometry(rightWingShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  rightWingGeo.translate(0, 0, -0.14);
  rightWingGeo.computeTangents();
  disposables.push(rightWingGeo);

  const rightWing = new THREE.Mesh(rightWingGeo, satinSilver);
  rightWing.castShadow = !isSoftwareGl;
  group.add(rightWing);
  parts.push({
    mesh: rightWing,
    basePos: new THREE.Vector3(0, 0, 0.08),
    explodeOffset: new THREE.Vector3(0.42, 0.14, 0.35),
  });

  // 3. Cobalt Apex Crest
  const crestShape = new THREE.Shape();
  crestShape.moveTo(-0.46, 0.56);
  crestShape.lineTo(0, 0.18);
  crestShape.lineTo(0.46, 0.56);
  crestShape.lineTo(0.32, 0.72);
  crestShape.lineTo(0, 0.44);
  crestShape.lineTo(-0.32, 0.72);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  crestGeo.translate(0, 0, -0.1);
  crestGeo.computeTangents();
  disposables.push(crestGeo);

  const crestMesh = new THREE.Mesh(crestGeo, cobaltAlloy);
  crestMesh.castShadow = !isSoftwareGl;
  group.add(crestMesh);
  parts.push({
    mesh: crestMesh,
    basePos: new THREE.Vector3(0, 0, 0.2),
    explodeOffset: new THREE.Vector3(0, 0.48, 0.65),
  });

  // 4. Suspended Optical Prism Core
  const coreGeo = new THREE.OctahedronGeometry(0.28, 0);
  disposables.push(coreGeo);
  const coreMesh = new THREE.Mesh(coreGeo, opticalCore);
  coreMesh.renderOrder = 2;
  group.add(coreMesh);
  parts.push({
    mesh: coreMesh,
    basePos: new THREE.Vector3(0, -0.45, 0.24),
    explodeOffset: new THREE.Vector3(0, -0.25, 0.95),
  });

  // 5. Rear Gimbal Ring
  const gimbalGeo = new THREE.TorusGeometry(1.02, 0.032, 16, 64);
  disposables.push(gimbalGeo);
  const gimbalRing = new THREE.Mesh(gimbalGeo, cobaltAlloy);
  group.add(gimbalRing);
  parts.push({
    mesh: gimbalRing,
    basePos: new THREE.Vector3(0, 0, -0.24),
    explodeOffset: new THREE.Vector3(0, 0, -0.85),
  });

  // 6. Corner Alignment Pins
  const pinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.34, 16);
  pinGeo.rotateX(Math.PI / 2);
  disposables.push(pinGeo);

  const pinOffsets: [number, number][] = [
    [0, 1.38],
    [0, -1.38],
    [1.19, 0.69],
    [-1.19, 0.69],
    [1.19, -0.69],
    [-1.19, -0.69],
  ];

  const pinsGroup = new THREE.Group();
  pinOffsets.forEach(([px, py]) => {
    const pin = new THREE.Mesh(pinGeo, matteGraphite);
    pin.position.set(px, py, 0);
    pinsGroup.add(pin);
  });
  group.add(pinsGroup);
  parts.push({
    mesh: pinsGroup,
    basePos: new THREE.Vector3(0, 0, 0.06),
    explodeOffset: new THREE.Vector3(0, 0, 0.55),
  });

  return { group, parts, disposables };
}

function buildImageLogoMedallion(
  imageUrl: string,
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  onReady?: () => void
): {
  group: THREE.Group;
  parts: AnimatedPart[];
  disposables: { dispose: () => void }[];
} {
  const group = new THREE.Group();
  const parts: AnimatedPart[] = [];
  const disposables: { dispose: () => void }[] = [];

  const bezelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1e293b'),
    metalness: 0.9,
    roughness: 0.25,
    anisotropy: 0.75,
    clearcoat: 0.35,
  });

  const rimMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#2563eb'),
    metalness: 0.85,
    roughness: 0.2,
    clearcoat: 0.6,
  });

  const glassCoverMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#ffffff'),
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.18 : 1,
    ior: 1.5,
    thickness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    depthWrite: false,
  });

  const logoPlaneMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    metalness: 0.15,
    roughness: 0.35,
    transparent: true,
    alphaTest: 0.02,
    side: THREE.DoubleSide,
  });

  disposables.push(bezelMat, rimMat, glassCoverMat, logoPlaneMat);

  // Base square/rectangular frame (rescaled on texture load to match aspect ratio)
  const bezelShape = createRoundedRectShape(2.6, 2.6, 0.24);
  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
  });
  bezelGeo.center();
  bezelGeo.computeTangents();
  disposables.push(bezelGeo);

  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.castShadow = !isSoftwareGl;
  group.add(bezelMesh);
  parts.push({
    mesh: bezelMesh,
    basePos: new THREE.Vector3(0, 0, -0.06),
    explodeOffset: new THREE.Vector3(0, 0, -0.45),
  });

  // Outer Cobalt Accent Ring
  const haloGeo = new THREE.TorusGeometry(1.75, 0.025, 16, 72);
  disposables.push(haloGeo);
  const haloMesh = new THREE.Mesh(haloGeo, rimMat);
  group.add(haloMesh);
  parts.push({
    mesh: haloMesh,
    basePos: new THREE.Vector3(0, 0, -0.18),
    explodeOffset: new THREE.Vector3(0, 0, -0.8),
  });

  // Front & Back Logo Image Planes
  const imageGeo = new THREE.PlaneGeometry(2.1, 2.1);
  disposables.push(imageGeo);

  const frontLogo = new THREE.Mesh(imageGeo, logoPlaneMat);
  group.add(frontLogo);
  parts.push({
    mesh: frontLogo,
    basePos: new THREE.Vector3(0, 0, 0.09),
    explodeOffset: new THREE.Vector3(0, 0, 0.25),
  });

  const backLogo = new THREE.Mesh(imageGeo, logoPlaneMat);
  backLogo.rotation.y = Math.PI;
  group.add(backLogo);
  parts.push({
    mesh: backLogo,
    basePos: new THREE.Vector3(0, 0, -0.21),
    explodeOffset: new THREE.Vector3(0, 0, -0.65),
  });

  // Front Protective Optical Glass Lens
  const glassShape = createRoundedRectShape(2.42, 2.42, 0.18);
  const glassGeo = new THREE.ExtrudeGeometry(glassShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  glassGeo.center();
  disposables.push(glassGeo);

  const glassMesh = new THREE.Mesh(glassGeo, glassCoverMat);
  glassMesh.renderOrder = 3;
  group.add(glassMesh);
  parts.push({
    mesh: glassMesh,
    basePos: new THREE.Vector3(0, 0, 0.16),
    explodeOffset: new THREE.Vector3(0, 0, 0.65),
  });

  // Load raster image texture
  const loader = new THREE.TextureLoader();
  loader.load(imageUrl, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    texture.needsUpdate = true;
    logoPlaneMat.map = texture;
    logoPlaneMat.needsUpdate = true;
    disposables.push(texture);

    const img = texture.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      const aspect = THREE.MathUtils.clamp(img.width / img.height, 0.55, 1.85);
      const scaleX = aspect >= 1 ? 1 : aspect;
      const scaleY = aspect >= 1 ? 1 / aspect : 1;
      frontLogo.scale.set(scaleX, scaleY, 1);
      backLogo.scale.set(scaleX, scaleY, 1);
      bezelMesh.scale.set(Math.max(scaleX, 0.85), Math.max(scaleY, 0.85), 1);
      glassMesh.scale.set(Math.max(scaleX, 0.85), Math.max(scaleY, 0.85), 1);
    }
    onReady?.();
  });

  return { group, parts, disposables };
}

function buildCustomSvgGroup(
  svgMarkup: string,
  isSoftwareGl: boolean
): {
  group: THREE.Group;
  disposables: { dispose: () => void }[];
} {
  const loader = new SVGLoader();
  const data = loader.parse(svgMarkup);
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];

  const paths = data.paths;
  paths.forEach((path, idx) => {
    const fillColor = path.color;
    const isDark = fillColor.r + fillColor.g + fillColor.b < 0.7;
    const material = new THREE.MeshPhysicalMaterial({
      color: fillColor,
      metalness: isDark ? 0.88 : 0.78,
      roughness: isDark ? 0.25 : 0.16,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      side: THREE.DoubleSide,
    });
    disposables.push(material);

    const shapes = SVGLoader.createShapes(path);
    shapes.forEach((shape) => {
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 14,
        bevelEnabled: true,
        bevelThickness: 2.2,
        bevelSize: 1.6,
        bevelSegments: 3,
      });
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.z = idx * 4;
      mesh.castShadow = !isSoftwareGl;
      group.add(mesh);
    });
  });

  const box = new THREE.Box3().setFromObject(group);
  if (!box.isEmpty()) {
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, 1);
    const scale = 2.8 / maxDim;
    group.children.forEach((child) => {
      child.position.x -= center.x;
      child.position.y -= center.y;
      child.position.z -= center.z;
    });
    group.scale.set(scale, -scale, scale);
  }

  return { group, disposables };
}

export function HeroLogo3D({ brandName = 'Meridian', logoImageUrl }: HeroLogo3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [logoSourceMode, setLogoSourceMode] = useState<'default' | 'image' | 'svg'>(
    logoImageUrl ? 'image' : 'default'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [svgInput, setSvgInput] = useState(DEFAULT_CUSTOM_SVG);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stateRef = useRef({
    exploded: false,
    autoSpin: true,
    pointerX: 0,
    pointerY: 0,
    resetCameraRequested: false,
    customSvgMarkup: null as string | null,
    customImageUrl: logoImageUrl ?? (null as string | null),
    objectUrlToRevoke: null as string | null,
    rebuildCustom: Boolean(logoImageUrl),
  });

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      stateRef.current.autoSpin = false;
      setAutoSpin(false);
    }

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const bgHex = 0x0b0e14;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.045);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0.4, 0.35, 6.2);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.4);
    keyLight.position.set(4.5, 5.5, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.85);
    rimLight.position.set(-4.5, -1.5, -3.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.8, 4, 2.2);
      softbox.position.set(-3.2, 3.2, 3.6);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    const shadowTexture = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.05;
    scene.add(shadowPlane);

    const ringGeo = new THREE.TorusGeometry(2.35, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0.65,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    scene.add(orbitRing);

    const logoRoot = new THREE.Group();
    scene.add(logoRoot);

    const defaultEmblem = buildCompositeBrandEmblem(isSoftwareGl);
    logoRoot.add(defaultEmblem.group);

    let customSvg: { group: THREE.Group; disposables: { dispose: () => void }[] } | null = null;
    let customImageMedallion: {
      group: THREE.Group;
      parts: AnimatedPart[];
      disposables: { dispose: () => void }[];
    } | null = null;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.75;

    const onControlsStart = () => {
      stateRef.current.resetCameraRequested = false;
    };
    controls.addEventListener('start', onControlsStart);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const onPointerLeave = () => {
      stateRef.current.pointerX = 0;
      stateRef.current.pointerY = 0;
    };
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const _targetPos = new THREE.Vector3();
    let explodeFactor = 0;
    let spinAngle = 0;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function clearActiveCustomModels() {
      if (customSvg) {
        logoRoot.remove(customSvg.group);
        customSvg.disposables.forEach((d) => d.dispose());
        customSvg = null;
      }
      if (customImageMedallion) {
        logoRoot.remove(customImageMedallion.group);
        customImageMedallion.disposables.forEach((d) => d.dispose());
        customImageMedallion = null;
      }
    }

    function syncCustomLogoIfRequested() {
      if (!stateRef.current.rebuildCustom) return;
      stateRef.current.rebuildCustom = false;

      clearActiveCustomModels();

      if (stateRef.current.customImageUrl) {
        defaultEmblem.group.visible = false;
        customImageMedallion = buildImageLogoMedallion(
          stateRef.current.customImageUrl,
          maxAnisotropy,
          isSoftwareGl
        );
        logoRoot.add(customImageMedallion.group);
      } else if (stateRef.current.customSvgMarkup) {
        try {
          customSvg = buildCustomSvgGroup(stateRef.current.customSvgMarkup, isSoftwareGl);
          defaultEmblem.group.visible = false;
          logoRoot.add(customSvg.group);
        } catch {
          defaultEmblem.group.visible = true;
        }
      } else {
        defaultEmblem.group.visible = true;
      }
    }

    function tick() {
      if (disposed) return;

      syncCustomLogoIfRequested();

      const rawDelta = clock.getDelta();
      const delta = Math.min(rawDelta, 0.1);
      const elapsed = clock.getElapsedTime();

      const targetExplode = stateRef.current.exploded ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 5.5, delta);

      const activeParts = customImageMedallion
        ? customImageMedallion.parts
        : defaultEmblem.group.visible
        ? defaultEmblem.parts
        : [];

      for (let i = 0; i < activeParts.length; i++) {
        const part = activeParts[i];
        _targetPos
          .copy(part.basePos)
          .addScaledVector(part.explodeOffset, explodeFactor);
        part.mesh.position.copy(_targetPos);
      }

      if (defaultEmblem.group.visible) {
        const corePart = defaultEmblem.parts[4];
        if (corePart && !prefersReducedMotion) {
          corePart.mesh.rotation.y = elapsed * 0.85;
          corePart.mesh.rotation.x = Math.sin(elapsed * 0.7) * 0.25;
        }
      }

      if (stateRef.current.autoSpin && !prefersReducedMotion) {
        spinAngle += delta * 0.38;
      }
      const targetRotY = spinAngle + stateRef.current.pointerX * 0.28;
      const targetRotX = -stateRef.current.pointerY * 0.2;

      logoRoot.rotation.y = THREE.MathUtils.damp(logoRoot.rotation.y, targetRotY, 4.5, delta);
      logoRoot.rotation.x = THREE.MathUtils.damp(logoRoot.rotation.x, targetRotX, 4.5, delta);

      if (!prefersReducedMotion) {
        logoRoot.position.y = Math.sin(elapsed * 1.35) * 0.08;
        orbitRing.rotation.z = elapsed * 0.12;
      }

      if (stateRef.current.resetCameraRequested) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 5, delta);
        if (camera.position.distanceTo(defaultCamPos) < 0.02) {
          camera.position.copy(defaultCamPos);
          stateRef.current.resetCameraRequested = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      controls.removeEventListener('start', onControlsStart);
      controls.dispose();

      defaultEmblem.disposables.forEach((d) => d.dispose());
      clearActiveCustomModels();
      if (stateRef.current.objectUrlToRevoke) {
        URL.revokeObjectURL(stateRef.current.objectUrlToRevoke);
      }
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleResetView = () => {
    stateRef.current.resetCameraRequested = true;
    setExploded(false);
    setAutoSpin(true);
  };

  const handleApplySvg = () => {
    const trimmed = svgInput.trim();
    if (!trimmed.includes('<svg') || !trimmed.includes('</svg>')) {
      setErrorMsg('Paste valid <svg>...</svg> markup to extrude your logo.');
      return;
    }
    setErrorMsg(null);
    stateRef.current.customImageUrl = null;
    stateRef.current.customSvgMarkup = trimmed;
    stateRef.current.rebuildCustom = true;
    setLogoSourceMode('svg');
    setModalOpen(false);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setSvgInput(reader.result);
          stateRef.current.customImageUrl = null;
          stateRef.current.customSvgMarkup = reader.result;
          stateRef.current.rebuildCustom = true;
          setLogoSourceMode('svg');
          setModalOpen(false);
        }
      };
      reader.readAsText(file);
      return;
    }

    if (file.type.startsWith('image/')) {
      if (stateRef.current.objectUrlToRevoke) {
        URL.revokeObjectURL(stateRef.current.objectUrlToRevoke);
      }
      const objectUrl = URL.createObjectURL(file);
      stateRef.current.objectUrlToRevoke = objectUrl;
      stateRef.current.customSvgMarkup = null;
      stateRef.current.customImageUrl = objectUrl;
      stateRef.current.rebuildCustom = true;
      setLogoSourceMode('image');
      setModalOpen(false);
      return;
    }

    setErrorMsg('Please select a PNG, JPG, WebP, or SVG logo file.');
  };

  const handleRestoreDefault = () => {
    stateRef.current.customImageUrl = null;
    stateRef.current.customSvgMarkup = null;
    stateRef.current.rebuildCustom = true;
    setLogoSourceMode('default');
    setErrorMsg(null);
  };

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] select-none">
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D animated logo for ${brandName}. Drag to rotate.`}
      />

      {/* Compact Bottom Controls Bar (Solid RGBA — zero backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#131924]/95 border border-slate-700/70">
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500 ${
            autoSpin
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          {autoSpin ? 'Pause Rotation' : 'Resume Rotation'}
        </button>

        {logoSourceMode !== 'svg' && (
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500 ${
              exploded
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{exploded ? 'Assemble' : 'Explode Layers'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setModalOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{logoSourceMode !== 'default' ? 'Change Logo' : 'Use Your Image'}</span>
        </button>

        {logoSourceMode !== 'default' && (
          <button
            type="button"
            onClick={handleRestoreDefault}
            className="px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Default Emblem
          </button>
        )}

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera view"
          className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Custom Logo Image / SVG Drawer */}
      {modalOpen && (
        <div className="absolute inset-x-4 bottom-16 rounded-xl bg-[#111622] border border-slate-700 p-4 text-left shadow-2xl z-20">
          <div className="flex items-center justify-between gap-4 mb-2">
            <h3 className="text-sm font-semibold text-white">
              Load Your Logo Image into 3D
            </h3>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white cursor-pointer whitespace-nowrap shrink-0">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Select PNG / JPG / SVG</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg"
                onChange={handleUploadFile}
                className="sr-only"
              />
            </label>
          </div>
          <p className="text-xs text-slate-400 mb-2">
            Choose a PNG, JPG, or WebP file to mount it inside an interactive 3D glass-and-titanium medallion, or paste SVG markup below to extrude vector paths.
          </p>
          <textarea
            value={svgInput}
            onChange={(e) => setSvgInput(e.target.value)}
            rows={3}
            className="w-full rounded-lg bg-[#0b0e14] border border-slate-700 p-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
            aria-label="SVG logo markup"
          />
          {errorMsg && <p className="text-xs text-amber-400 mt-1.5">{errorMsg}</p>}
          <div className="flex items-center justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApplySvg}
              className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-white hover:bg-slate-700"
            >
              Extrude SVG Markup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
