import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function FallbackArchitecturalDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <svg
        viewBox="0 0 320 320"
        className="h-full w-full max-w-[300px]"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="128"
          fill="none"
          stroke="rgba(242, 240, 235, 0.1)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="136"
          ry="48"
          transform="rotate(-24 160 160)"
          fill="none"
          stroke="#D96B27"
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
        <polygon
          points="160,52 254,106 254,214 160,268 66,214 66,106"
          fill="#161614"
          stroke="rgba(242, 240, 235, 0.24)"
          strokeWidth="1.2"
        />
        <polygon
          points="160,52 254,214 66,214"
          fill="none"
          stroke="rgba(242, 240, 235, 0.16)"
          strokeWidth="1"
        />
        <line
          x1="160"
          y1="52"
          x2="160"
          y2="268"
          stroke="rgba(242, 240, 235, 0.12)"
          strokeWidth="1"
        />
        <line
          x1="66"
          y1="106"
          x2="254"
          y2="214"
          stroke="rgba(242, 240, 235, 0.12)"
          strokeWidth="1"
        />
        <line
          x1="254"
          y1="106"
          x2="66"
          y2="214"
          stroke="rgba(242, 240, 235, 0.12)"
          strokeWidth="1"
        />
        <circle cx="160" cy="52" r="4" fill="#D96B27" />
        <circle cx="254" cy="214" r="3.5" fill="#F2F0EB" fillOpacity="0.85" />
        <circle cx="66" cy="214" r="3.5" fill="#F2F0EB" fillOpacity="0.85" />
        <circle cx="160" cy="268" r="3.5" fill="#D96B27" />
        <circle cx="254" cy="106" r="2.5" fill="#8E8B82" />
        <circle cx="66" cy="106" r="2.5" fill="#8E8B82" />
      </svg>
    </div>
  );
}

export default function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isNarrow = window.innerWidth < 768;

    if (reducedMotion || isNarrow) {
      setUseFallback(true);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    // Subtle matte sculptural lighting
    const ambient = new THREE.AmbientLight(0xf2f0eb, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf2f0eb, 1.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd96b27, 1.25);
    rimLight.position.set(-4, -3, 2);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Matte faceted charcoal core
    const coreGeo = new THREE.IcosahedronGeometry(1.16, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x161614,
      roughness: 0.88,
      metalness: 0.16,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 2. Outer geodesic wireframe shell
    const shellBaseGeo = new THREE.IcosahedronGeometry(1.44, 1);
    const shellWireGeo = new THREE.WireframeGeometry(shellBaseGeo);
    const shellWireMat = new THREE.LineBasicMaterial({
      color: 0xf2f0eb,
      transparent: true,
      opacity: 0.17,
    });
    const shellWire = new THREE.LineSegments(shellWireGeo, shellWireMat);
    group.add(shellWire);

    // 3. Unique vertex node markers (agent/graph vertices)
    const nodeSourceGeo = new THREE.IcosahedronGeometry(1.44, 0);
    const posAttr = nodeSourceGeo.getAttribute('position');
    const seen = new Set<string>();
    const uniqueVertices: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
      const key = `${v.x.toFixed(3)}_${v.y.toFixed(3)}_${v.z.toFixed(3)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVertices.push(v);
      }
    }

    const nodeGeo = new THREE.OctahedronGeometry(0.052, 0);
    const stoneMat = new THREE.MeshBasicMaterial({ color: 0x8e8b82 });
    const accentMat = new THREE.MeshBasicMaterial({ color: 0xd96b27 });

    const nodeMeshes: THREE.Mesh[] = [];
    uniqueVertices.forEach((vertex, idx) => {
      const isFocal = idx === 0 || idx === 5 || idx === 9;
      const node = new THREE.Mesh(nodeGeo, isFocal ? accentMat : stoneMat);
      node.position.copy(vertex);
      group.add(node);
      nodeMeshes.push(node);
    });

    // 4. Precision orbital rings
    const ringGeoPrimary = new THREE.TorusGeometry(1.94, 0.0045, 8, 96);
    const ringMatPrimary = new THREE.MeshBasicMaterial({
      color: 0xf2f0eb,
      transparent: true,
      opacity: 0.14,
    });
    const ringPrimary = new THREE.Mesh(ringGeoPrimary, ringMatPrimary);
    ringPrimary.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    group.add(ringPrimary);

    const ringGeoAccent = new THREE.TorusGeometry(2.14, 0.0055, 8, 96);
    const ringMatAccent = new THREE.MeshBasicMaterial({
      color: 0xd96b27,
      transparent: true,
      opacity: 0.42,
    });
    const ringAccent = new THREE.Mesh(ringGeoAccent, ringMatAccent);
    ringAccent.rotation.set(-Math.PI * 0.32, Math.PI * 0.25, 0);
    group.add(ringAccent);

    const setSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    setSize();

    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(container);

    // Smooth cursor damping
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetPointer.x = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      targetPointer.y = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const handlePointerLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    let isVisible = true;
    let frameId = 0;
    let baseAngle = 0;

    const tick = () => {
      if (!isVisible) return;
      baseAngle += 0.0022;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      group.rotation.y = baseAngle + currentPointer.x * 0.38;
      group.rotation.x = 0.24 + currentPointer.y * 0.28;

      ringAccent.rotation.z += 0.0014;
      ringPrimary.rotation.z -= 0.0009;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(tick);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          frameId = window.requestAnimationFrame(tick);
        } else if (!nowVisible && isVisible) {
          isVisible = false;
          window.cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      shellBaseGeo.dispose();
      shellWireGeo.dispose();
      shellWireMat.dispose();
      nodeSourceGeo.dispose();
      nodeGeo.dispose();
      stoneMat.dispose();
      accentMat.dispose();
      ringGeoPrimary.dispose();
      ringMatPrimary.dispose();
      ringGeoAccent.dispose();
      ringMatAccent.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[320px] w-full items-center justify-center sm:h-[380px] lg:h-[430px]"
    >
      {useFallback ? (
        <FallbackArchitecturalDiagram />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="h-full w-full touch-none"
        />
      )}
    </div>
  );
}
