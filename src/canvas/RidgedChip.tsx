import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { assetUrl } from '../utils/assetUrl';

interface RidgedChipProps {
  reducedMotion: boolean;
  scale?: number;
  position?: [number, number, number];
  autoSpin?: boolean;
  interactiveOrbit?: boolean;
}

function createRidgedChipGeometry(): THREE.BufferGeometry {
  const segU = 56;
  const segV = 56;
  const geo = new THREE.PlaneGeometry(1.55, 1.25, segU, segV);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = uv.getX(i) * 2 - 1;
    const v = uv.getY(i) * 2 - 1;

    // Organic rounded chip silhouette by pinching outside unit ellipse
    const r = Math.sqrt(u * u * 0.92 + v * v * 1.12);
    const edgeClamp = r > 0.92 ? 0.92 / r : 1;
    const cx = x * edgeClamp;
    const cy = y * edgeClamp;

    // Hyperbolic paraboloid saddle curvature + krinkle-cut ridges
    const saddle = 0.24 * (cx * cx - cy * cy);
    const ridges = 0.036 * Math.sin(cy * 26.0 + cx * 3.0);
    const thickness = r > 0.9 ? -0.02 * (r - 0.9) : 0;

    pos.setXYZ(i, cx, cy, saddle + ridges + thickness);
  }

  geo.computeVertexNormals();
  return geo;
}

export function RidgedChip({
  reducedMotion,
  scale = 1,
  position = [0, 0, 0],
  autoSpin = true,
  interactiveOrbit = true,
}: RidgedChipProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const dragDelta = useRef({ x: 0.35, y: 0.25 });

  const chipGeo = useMemo(() => createRidgedChipGeometry(), []);
  const albedo = useLoader(THREE.TextureLoader, assetUrl('assets/textures/masala-chip-albedo.jpg'));

  useEffect(() => {
    albedo.colorSpace = THREE.SRGBColorSpace;
    albedo.wrapS = THREE.MirroredRepeatWrapping;
    albedo.wrapT = THREE.MirroredRepeatWrapping;
    albedo.needsUpdate = true;
  }, [albedo]);

  useEffect(() => {
    if (!interactiveOrbit) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      dragDelta.current.x = nx * 0.75;
      dragDelta.current.y = -ny * 0.45;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [interactiveOrbit]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    if (reducedMotion) {
      meshRef.current.rotation.set(0.32, 0.28, 0.08);
      return;
    }

    if (autoSpin) {
      meshRef.current.rotation.y += delta * 0.45;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        0.38 + dragDelta.current.y * 0.35,
        Math.min(1, delta * 3)
      );
      meshRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.06;
    } else {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, dragDelta.current.x, delta * 4);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, dragDelta.current.y, delta * 4);
    }
  });

  return (
    <mesh ref={meshRef} geometry={chipGeo} position={position} scale={scale} castShadow receiveShadow>
      <meshStandardMaterial
        map={albedo}
        roughness={0.62}
        metalness={0.04}
        side={THREE.DoubleSide}
        bumpMap={albedo}
        bumpScale={0.025}
      />
    </mesh>
  );
}
