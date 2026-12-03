import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import type { FlavorThemeTokens } from '../design/themeTokens';

interface StudioStageProps {
  theme: FlavorThemeTokens;
}

export function StudioStage({ theme }: StudioStageProps) {
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((_, delta) => {
    if (!ringMatRef.current) return;
    ringMatRef.current.color.lerp(new THREE.Color(theme.ambientGlow), Math.min(1, delta * 3.5));
  });

  return (
    <group position={[0, -1.62, 0]}>
      {/* Reflective dark studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial color="#09090d" roughness={0.38} metalness={0.55} />
      </mesh>

      {/* Subtle warm halo ring under product */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.15, 2.35, 64]} />
        <meshBasicMaterial ref={ringMatRef} color={theme.ambientGlow} transparent opacity={0.14} />
      </mesh>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.68} scale={8} blur={2.4} far={3.5} />
    </group>
  );
}
