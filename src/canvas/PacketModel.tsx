import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import type { FlavorThemeTokens } from '../design/themeTokens';
import type { PackageGeometryType } from '../data/flavors';

interface PacketModelProps {
  flavorId: string;
  geometryType: PackageGeometryType;
  textureUrl: string;
  theme: FlavorThemeTokens;
  reducedMotion: boolean;
  interactive?: boolean;
  shakePulse?: number;
  scale?: number;
  position?: [number, number, number];
  onDebugUpdate?: (info: {
    flavorId: string;
    geometryType: PackageGeometryType;
    textureUrl: string;
    boundingSize: [number, number, number];
    triangles: number;
  }) => void;
}

function createPillowPouchGeometry(width = 2.05, height = 2.78, maxDepth = 0.62): {
  frontGeo: THREE.BufferGeometry;
  backGeo: THREE.BufferGeometry;
} {
  const segX = 44;
  const segY = 60;

  const buildHalf = (side: 1 | -1) => {
    const geo = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const u = uv.getX(i);
      const v = uv.getY(i);

      const sealBottom = THREE.MathUtils.smoothstep(v, 0.06, 0.14);
      const sealTop = 1 - THREE.MathUtils.smoothstep(v, 0.86, 0.94);
      const vEnvelope = Math.sin(Math.PI * THREE.MathUtils.clamp((v - 0.06) / 0.88, 0, 1));
      const uEnvelope = Math.sin(Math.PI * u);

      let z = side * (maxDepth * 0.5) * Math.pow(uEnvelope, 0.65) * Math.pow(vEnvelope, 0.72) * sealBottom * sealTop;

      if (v > 0.91 || v < 0.09) {
        const crimp = Math.sin(v * 240) * 0.008;
        z += side * (0.014 + crimp);
      }

      const cornerFlare = (1 - uEnvelope) * (Math.abs(v - 0.5) * 0.08);
      const adjustedX = x * (1 + cornerFlare * 0.25);
      pos.setXYZ(i, adjustedX, y, z);
    }

    if (side === -1) {
      const index = geo.index;
      if (index) {
        for (let i = 0; i < index.count; i += 3) {
          const a = index.getX(i + 1);
          const b = index.getX(i + 2);
          index.setX(i + 1, b);
          index.setX(i + 2, a);
        }
      }
    }

    geo.computeVertexNormals();
    return geo;
  };

  return {
    frontGeo: buildHalf(1),
    backGeo: buildHalf(-1),
  };
}

export function PacketModel({
  flavorId,
  geometryType,
  textureUrl,
  theme,
  reducedMotion,
  interactive = true,
  shakePulse = 0,
  scale = 1,
  position = [0, 0, 0],
  onDebugUpdate,
}: PacketModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const transitionSpin = useRef(0);

  const { frontGeo, backGeo } = useMemo(() => createPillowPouchGeometry(), []);
  const canisterBodyGeo = useMemo(() => new THREE.CylinderGeometry(0.66, 0.66, 2.75, 48, 1, true), []);

  const texture = useLoader(THREE.TextureLoader, textureUrl);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  // Trigger smooth 0.7s entrance sweep when flavour changes
  useEffect(() => {
    if (!reducedMotion) {
      transitionSpin.current = 0.42;
    }
  }, [flavorId, reducedMotion]);

  // Report real 3D bounding box & triangle count to debug hook
  useEffect(() => {
    if (!groupRef.current || !onDebugUpdate) return;
    const box = new THREE.Box3().setFromObject(groupRef.current);
    const size = new THREE.Vector3();
    box.getSize(size);
    const triangles =
      geometryType === 'canister'
        ? (canisterBodyGeo.index?.count ?? 0) / 3 + 96
        : ((frontGeo.index?.count ?? 0) + (backGeo.index?.count ?? 0)) / 3;

    onDebugUpdate({
      flavorId,
      geometryType,
      textureUrl,
      boundingSize: [Number(size.x.toFixed(3)), Number(size.y.toFixed(3)), Number(size.z.toFixed(3))],
      triangles: Math.round(triangles),
    });
  }, [flavorId, geometryType, textureUrl, frontGeo, backGeo, canisterBodyGeo, onDebugUpdate]);

  useEffect(() => {
    if (!interactive) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = THREE.MathUtils.clamp(nx * 0.28, -0.32, 0.32);
      pointerTarget.current.y = THREE.MathUtils.clamp(-ny * 0.14, -0.16, 0.16);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [interactive]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    transitionSpin.current = THREE.MathUtils.lerp(transitionSpin.current, 0, Math.min(1, delta * 5.5));

    const targetRotY = reducedMotion
      ? 0
      : pointerTarget.current.x + Math.sin(t * 0.7) * 0.045 + transitionSpin.current;
    const targetRotX = reducedMotion ? 0 : pointerTarget.current.y + Math.cos(t * 0.5) * 0.02;
    const shakeZ = !reducedMotion && shakePulse > 0 ? Math.sin(t * 28) * 0.09 * shakePulse : 0;
    const floatY = reducedMotion ? 0 : Math.sin(t * 1.35) * 0.055;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 5.5));
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 5.5));
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, shakeZ, Math.min(1, delta * 14));
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      position[1] + floatY,
      Math.min(1, delta * 4.5)
    );
  });

  if (geometryType === 'canister') {
    return (
      <group ref={groupRef} position={position} scale={scale}>
        {/* Cylindrical canister label body */}
        <mesh geometry={canisterBodyGeo} rotation={[0, -Math.PI * 0.5, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={texture}
            roughness={0.32}
            metalness={0.14}
            clearcoat={0.38}
            clearcoatRoughness={0.22}
          />
        </mesh>
        {/* Top metallic rim & translucent cap */}
        <mesh position={[0, 1.4, 0]} castShadow>
          <cylinderGeometry args={[0.675, 0.675, 0.09, 48]} />
          <meshStandardMaterial color="#e5e7eb" metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <cylinderGeometry args={[0.64, 0.64, 0.03, 48]} />
          <meshPhysicalMaterial color="#f8fafc" roughness={0.2} transmission={0.3} opacity={0.88} transparent />
        </mesh>
        {/* Bottom metallic base */}
        <mesh position={[0, -1.39, 0]} castShadow>
          <cylinderGeometry args={[0.67, 0.67, 0.06, 48]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.28} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh geometry={frontGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={texture}
          roughness={0.28}
          metalness={0.2}
          clearcoat={0.44}
          clearcoatRoughness={0.22}
          envMapIntensity={1.15}
        />
      </mesh>
      <mesh geometry={backGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={theme.backFoilColor}
          roughness={0.34}
          metalness={0.48}
          clearcoat={0.32}
          clearcoatRoughness={0.26}
        />
      </mesh>
    </group>
  );
}
