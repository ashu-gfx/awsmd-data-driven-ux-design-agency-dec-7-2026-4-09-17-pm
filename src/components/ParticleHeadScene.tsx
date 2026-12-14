import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { HeadMode } from '../data/agencyData';

interface ParticleHeadSceneProps {
  mode: HeadMode;
  className?: string;
}

// Pre-allocated scratch objects for zero-GC animation loop
const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _color = new THREE.Color();
const _cDark = new THREE.Color('#131417');
const _cForest = new THREE.Color('#206E26');
const _cLime = new THREE.Color('#63E23B');
const _cChartreuse = new THREE.Color('#BFE93B');
const _cGold = new THREE.Color('#F3C430');
const _cAmber = new THREE.Color('#F5A623');

function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const dx = (px - cx) / rx;
  const dy = (py - cy) / ry;
  const dz = (pz - cz) / rz;
  const k0 = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (k0 < 1e-5) return -Math.min(rx, ry, rz);
  const gx = dx / rx;
  const gy = dy / ry;
  const gz = dz / rz;
  const k1 = Math.sqrt(gx * gx + gy * gy + gz * gz);
  return (k0 * (k0 - 1.0)) / k1;
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const dotBA = bax * bax + bay * bay + baz * baz;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / dotBA));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

/**
 * Signed distance field sculpting a left-facing 3D human head & bust profile matching Video 1.
 */
function headSdf(x: number, y: number, z: number): number {
  // Primary cranium
  let d = sdEllipsoid(x, y, z, 0.08, 0.56, 0.0, 0.85, 0.90, 0.76);
  // Occipital / back skull crown
  d = smin(d, sdEllipsoid(x, y, z, 0.44, 0.42, 0.0, 0.64, 0.68, 0.66), 0.28);
  // Forehead & facial plane
  d = smin(d, sdEllipsoid(x, y, z, -0.44, 0.46, 0.0, 0.54, 0.58, 0.54), 0.22);
  // Brow ridge
  d = smin(d, sdCapsule(x, y, z, -0.80, 0.48, -0.20, -0.80, 0.48, 0.20, 0.135), 0.15);
  // Nose bridge & tip (crisp left profile)
  d = smin(d, sdCapsule(x, y, z, -0.82, 0.44, 0.0, -1.08, 0.14, 0.0, 0.105), 0.09);
  // Upper lip & philtrum
  d = smin(d, sdEllipsoid(x, y, z, -0.88, -0.02, 0.0, 0.18, 0.11, 0.19), 0.10);
  // Lower lip
  d = smin(d, sdEllipsoid(x, y, z, -0.85, -0.16, 0.0, 0.16, 0.10, 0.18), 0.09);
  // Chin & mandible
  d = smin(d, sdEllipsoid(x, y, z, -0.74, -0.35, 0.0, 0.28, 0.19, 0.27), 0.14);
  // Jawline sweep
  d = smin(d, sdCapsule(x, y, z, -0.66, -0.28, -0.20, -0.12, -0.20, -0.42, 0.23), 0.18);
  d = smin(d, sdCapsule(x, y, z, -0.66, -0.28, 0.20, -0.12, -0.20, 0.42, 0.23), 0.18);
  // Neck column
  d = smin(d, sdCapsule(x, y, z, 0.12, -0.14, 0.0, 0.22, -1.25, 0.0, 0.49), 0.22);
  // Upper chest / shoulder bust anchored at bottom edge
  d = smin(d, sdEllipsoid(x, y, z, 0.12, -1.62, 0.0, 1.04, 0.68, 1.12), 0.30);

  // Subtle eye socket carve for authentic profile contour
  const eyeL = sdEllipsoid(x, y, z, -0.82, 0.32, 0.26, 0.14, 0.10, 0.15);
  const eyeR = sdEllipsoid(x, y, z, -0.82, 0.32, -0.26, 0.14, 0.10, 0.15);
  d = smax(d, -eyeL, 0.08);
  d = smax(d, -eyeR, 0.08);

  // Subtle ear relief
  d = smin(d, sdEllipsoid(x, y, z, 0.12, 0.18, 0.72, 0.15, 0.23, 0.10), 0.08);
  d = smin(d, sdEllipsoid(x, y, z, 0.12, 0.18, -0.72, 0.15, 0.23, 0.10), 0.08);

  return d;
}

function seededNoise(i: number): number {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface SphereSample {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  seed: number;
}

function generatePackedHeadSpheres(): SphereSample[] {
  const samples: SphereSample[] = [];
  const step = 0.082;
  let idx = 0;

  for (let x = -1.24; x <= 1.24; x += step) {
    for (let y = -1.85; y <= 1.56; y += step) {
      for (let z = -1.14; z <= 1.14; z += step) {
        idx++;
        const jx = x + (seededNoise(idx * 3 + 1) - 0.5) * step * 0.62;
        const jy = y + (seededNoise(idx * 3 + 2) - 0.5) * step * 0.62;
        const jz = z + (seededNoise(idx * 3 + 3) - 0.5) * step * 0.62;

        const d = headSdf(jx, jy, jz);
        if (d <= 0.015 && d >= -0.18) {
          const rNorm = seededNoise(idx * 7 + 5);
          const baseRadius = 0.038 + rNorm * 0.022;
          samples.push({
            x: jx,
            y: jy,
            z: jz,
            baseRadius,
            seed: rNorm * Math.PI * 2,
          });
        }
      }
    }
  }

  return samples;
}

export default function ParticleHeadScene({ mode, className = '' }: ParticleHeadSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<HeadMode>(mode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060607');
    scene.fog = new THREE.FogExp2('#060607', 0.12);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTexture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Framed close-up matching reference screenshot (crown touches top border, shoulders anchor bottom)
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(-0.14, 0.14, 2.86);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(-0.06, 0.08, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.30;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.minAzimuthAngle = -Math.PI * 0.35;
    controls.maxAzimuthAngle = Math.PI * 0.25;
    controls.update();

    const hemiLight = new THREE.HemisphereLight('#e2ebff', '#0b0c0e', 0.68);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.85);
    keyLight.position.set(1.8, 3.6, 3.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#a9f054', 2.2);
    rimLight.position.set(3.2, 2.6, -2.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#8ca4ff', 0.65);
    fillLight.position.set(-3.0, 0.5, 2.5);
    scene.add(fillLight);

    const headGroup = new THREE.Group();
    headGroup.rotation.y = 0.14;
    headGroup.position.set(-0.04, -0.02, 0);
    scene.add(headGroup);

    const samples = generatePackedHeadSpheres();
    const count = samples.length;

    const sphereGeo = new THREE.SphereGeometry(1, 16, 16);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.17,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
    });

    const instancedMesh = new THREE.InstancedMesh(sphereGeo, sphereMat, count);
    instancedMesh.frustumCulled = false;

    const basePositions = new Float32Array(count * 3);
    const baseRadii = new Float32Array(count);
    const seeds = new Float32Array(count);
    const energyLevels = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const s = samples[i];
      basePositions[i * 3] = s.x;
      basePositions[i * 3 + 1] = s.y;
      basePositions[i * 3 + 2] = s.z;
      baseRadii[i] = s.baseRadius;
      seeds[i] = s.seed;
      energyLevels[i] = 0;

      _pos.set(s.x, s.y, s.z);
      _scale.setScalar(s.baseRadius);
      _mat4.compose(_pos, _quat, _scale);
      instancedMesh.setMatrixAt(i, _mat4);
      instancedMesh.setColorAt(i, _cDark);
    }

    instancedMesh.instanceMatrix.needsUpdate = true;
    if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;
    headGroup.add(instancedMesh);

    const proxyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.18, 16, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    proxyMesh.position.set(-0.08, 0.2, 0);
    headGroup.add(proxyMesh);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const hoverTargetWorld = new THREE.Vector3(0.45, 0.85, 0.15);
    const hoverLocal = new THREE.Vector3(0.45, 0.85, 0.15);
    let hasPointerHover = false;
    let lastRaycastTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const now = performance.now();
      if (now - lastRaycastTime < 45) return;
      lastRaycastTime = now;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(proxyMesh, false);
      if (hits.length > 0) {
        hasPointerHover = true;
        hoverTargetWorld.copy(hits[0].point);
        headGroup.worldToLocal(hoverTargetWorld);
      } else {
        hasPointerHover = false;
      }
    };

    const onPointerLeave = () => {
      hasPointerHover = false;
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateParticles = (elapsed: number, delta: number) => {
      const activeMode = modeRef.current;

      if (!hasPointerHover) {
        hoverTargetWorld.set(
          0.32 + Math.sin(elapsed * 0.48) * 0.36,
          0.65 + Math.cos(elapsed * 0.42) * 0.34,
          0.18 + Math.sin(elapsed * 0.32) * 0.28
        );
      }
      hoverLocal.lerp(hoverTargetWorld, Math.min(1, delta * 5.0));

      if (!prefersReducedMotion) {
        headGroup.rotation.y = THREE.MathUtils.damp(
          headGroup.rotation.y,
          0.16 + Math.sin(elapsed * 0.35) * 0.045,
          3.2,
          delta
        );
        headGroup.position.y = Math.sin(elapsed * 0.65) * 0.018 - 0.10;
      }

      // 14-second organic bloom wave matching Video 1 (00:00 crescent -> 00:14 full crown & temple cluster)
      const cycleDuration = 14.0;
      const tNorm = prefersReducedMotion ? 0.55 : (elapsed % cycleDuration) / cycleDuration;
      // Smooth rise then graceful recede
      const bloomProgress =
        tNorm < 0.78 ? tNorm / 0.78 : 1.0 - (tNorm - 0.78) / 0.22;
      const spreadRadius = 0.26 + bloomProgress * 1.18;

      for (let i = 0; i < count; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const seed = seeds[i];

        // Crown-back origin matching Video 1 (00:00 top-right skull crescent)
        const cx = 0.52;
        const cy = 0.78;
        const cz = 0.06;
        const dx = bx - cx;
        const dy = by - cy;
        const dz = bz - cz;
        const distFromCrown = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Multi-frequency cellular islands creating the distinct clustered beads look from Video 1 (00:08-00:14)
        const cellular =
          Math.sin(bx * 5.8 + elapsed * 0.9 + seed * 0.6) * 0.18 +
          Math.cos(by * 5.2 - elapsed * 0.85) * 0.17 +
          Math.sin((bx + by + bz) * 4.5 + elapsed * 0.7) * 0.14;

        const waveMask = THREE.MathUtils.clamp(
          1.0 - (distFromCrown + cellular - spreadRadius) * 2.35,
          0,
          1
        );

        // Localized cluster islands inside the illuminated zone
        const islandFactor =
          0.62 + 0.38 * Math.sin(bx * 7.2 - by * 6.4 + elapsed * 1.15 + seed);

        const hdx = bx - hoverLocal.x;
        const hdy = by - hoverLocal.y;
        const hdz = bz - hoverLocal.z;
        const distHover = Math.sqrt(hdx * hdx + hdy * hdy + hdz * hdz);
        const hoverBoost = hasPointerHover
          ? THREE.MathUtils.clamp(1.0 - distHover / 0.62, 0, 1)
          : 0;

        let targetEnergy = Math.max(waveMask * islandFactor, hoverBoost);
        if (activeMode === 'experience') {
          const frontBias = THREE.MathUtils.clamp((-bx + 0.35) * 0.9, 0.25, 1.0);
          targetEnergy = THREE.MathUtils.clamp(
            targetEnergy * 0.65 + frontBias * waveMask * 0.65,
            0,
            1
          );
        } else if (activeMode === 'ml') {
          const pulse = Math.max(0, Math.sin(bx * 8 + by * 7 + elapsed * 2.2 + seed));
          targetEnergy = THREE.MathUtils.clamp(
            waveMask * 0.6 + pulse * 0.52 + hoverBoost * 0.7,
            0,
            1
          );
        }

        const currentEnergy = THREE.MathUtils.damp(energyLevels[i], targetEnergy, 6.0, delta);
        energyLevels[i] = currentEnergy;

        // Swell sphere radius noticeably (0.78x -> 1.68x) like Video 1's popping golden beads
        const swell = 0.78 + currentEnergy * 0.90;
        const pushOut = currentEnergy * 0.045;
        const len = Math.sqrt(bx * bx + by * by + bz * bz) || 1;

        _pos.set(
          bx + (bx / len) * pushOut,
          by + (by / len) * pushOut,
          bz + (bz / len) * pushOut
        );
        _scale.setScalar(baseRadii[i] * swell);
        _mat4.compose(_pos, _quat, _scale);
        instancedMesh.setMatrixAt(i, _mat4);

        if (currentEnergy < 0.12) {
          _color.copy(_cDark);
        } else if (currentEnergy < 0.36) {
          _color.lerpColors(_cDark, _cForest, (currentEnergy - 0.12) / 0.24);
        } else if (currentEnergy < 0.60) {
          _color.lerpColors(_cForest, _cLime, (currentEnergy - 0.36) / 0.24);
        } else if (currentEnergy < 0.80) {
          _color.lerpColors(_cLime, _cChartreuse, (currentEnergy - 0.60) / 0.20);
        } else {
          const tipTarget = activeMode === 'ml' ? _cAmber : _cGold;
          _color.lerpColors(_cChartreuse, tipTarget, (currentEnergy - 0.80) / 0.20);
        }
        instancedMesh.setColorAt(i, _color);
      }

      instancedMesh.instanceMatrix.needsUpdate = true;
      if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!contextLost) {
        controls.update();
        updateParticles(elapsed, delta);
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[#060607] text-neutral-400 ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto mb-3 h-28 w-28 rounded-full bg-gradient-to-tr from-[#206E26] via-[#63E23B] to-[#F3C430] opacity-80" />
          <p className="text-sm text-neutral-300">Interactive 3D Data Sculpture</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D sphere-packed human head sculpture"
      className={`h-full w-full cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
