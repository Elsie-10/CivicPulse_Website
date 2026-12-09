import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { RotateCcw, Layers } from 'lucide-react';

interface HeroLogo3DProps {
  brandName?: string;
  logoImageUrl: string;
}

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

function buildImageLogoMedallion(
  imageUrl: string,
  maxAnisotropy: number,
  isSoftwareGl: boolean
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
  });

  return { group, parts, disposables };
}

export function HeroLogo3D({ brandName = 'CivicPulse', logoImageUrl }: HeroLogo3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(false);
  const stateRef = useRef({
    exploded: false,
    autoSpin: true,
    pointerX: 0,
    pointerY: 0,
    resetCameraRequested: false,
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

    const logoMedallion = buildImageLogoMedallion(logoImageUrl, maxAnisotropy, isSoftwareGl);
    logoRoot.add(logoMedallion.group);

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

    function tick() {
      if (disposed) return;

      const rawDelta = clock.getDelta();
      const delta = Math.min(rawDelta, 0.1);
      const elapsed = clock.getElapsedTime();

      const targetExplode = stateRef.current.exploded ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 5.5, delta);

      const activeParts = logoMedallion.parts;

      for (let i = 0; i < activeParts.length; i++) {
        const part = activeParts[i];
        _targetPos
          .copy(part.basePos)
          .addScaledVector(part.explodeOffset, explodeFactor);
        part.mesh.position.copy(_targetPos);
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

      logoMedallion.disposables.forEach((d) => d.dispose());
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

  return (
    <div className="group relative w-full h-[420px] sm:h-[480px] lg:h-[540px] select-none">
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D animated logo for ${brandName}. Drag to rotate.`}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') setControlsVisible(true);
        }}
      />

      {/* Compact Bottom Controls Bar (Solid RGBA â€” zero backdrop-filter over WebGL) */}
      <div
        className={`invisible absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#131924]/95 border border-slate-700/70 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
          controlsVisible ? 'visible opacity-100' : ''
        }`}
      >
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

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera view"
          className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

    </div>
  );
}
