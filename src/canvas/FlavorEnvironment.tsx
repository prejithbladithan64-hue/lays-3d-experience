import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { FlavorThemeTokens } from '../design/themeTokens';

interface FlavorEnvironmentProps {
  theme: FlavorThemeTokens;
  particleCount: number;
  reducedMotion: boolean;
}

export function FlavorEnvironment({ theme, particleCount, reducedMotion }: FlavorEnvironmentProps) {
  const coolLightRef = useRef<THREE.SpotLight>(null);
  const warmLightRef = useRef<THREE.SpotLight>(null);
  const haloLightRef = useRef<THREE.PointLight>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const orbitRingRef = useRef<THREE.Mesh>(null);
  const orbitMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 7) * 0.4;
      const radius = 1.55 + ((i * 17) % 100) / 38;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (((i * 31) % 100) / 100 - 0.45) * 3.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.6;
    }
    return positions;
  }, [particleCount]);

  useFrame((state, delta) => {
    const step = Math.min(1, delta * 3.5);
    if (coolLightRef.current) {
      coolLightRef.current.color.lerp(new THREE.Color(theme.rimLightCool), step);
    }
    if (warmLightRef.current) {
      warmLightRef.current.color.lerp(new THREE.Color(theme.rimLightWarm), step);
    }
    if (haloLightRef.current) {
      haloLightRef.current.color.lerp(new THREE.Color(theme.ambientGlow), step);
    }
    if (orbitMatRef.current) {
      orbitMatRef.current.color.lerp(new THREE.Color(theme.accentSecondary), step);
      orbitMatRef.current.emissive.lerp(new THREE.Color(theme.ambientGlow), step);
    }
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
    if (orbitRingRef.current && !reducedMotion) {
      orbitRingRef.current.rotation.z = state.clock.getElapsedTime() * 0.14;
    }
  });

  return (
    <>
      <color attach="background" args={[theme.stageBg]} />
      <fog attach="fog" args={[theme.stageBg, 6.5, 16]} />

      <ambientLight intensity={0.46} />

      {/* Overhead key light */}
      <spotLight
        position={[0.6, 5.2, 4.4]}
        angle={0.48}
        penumbra={0.75}
        intensity={2.7}
        color="#fff7ea"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Left rim */}
      <spotLight
        ref={coolLightRef}
        position={[-4.2, 1.8, -1.6]}
        angle={0.6}
        penumbra={0.9}
        intensity={3.4}
        color={theme.rimLightCool}
      />

      {/* Right rim */}
      <spotLight
        ref={warmLightRef}
        position={[4.2, 1.5, -1.4]}
        angle={0.6}
        penumbra={0.9}
        intensity={3.6}
        color={theme.rimLightWarm}
      />

      {/* Back halo */}
      <pointLight ref={haloLightRef} position={[0, 0.25, -2.1]} intensity={3.1} distance={7.5} color={theme.ambientGlow} />

      {/* Subtle 3D architectural studio ring behind product */}
      <mesh ref={orbitRingRef} position={[0, 0.15, -1.45]} rotation={[0.18, 0.12, 0]}>
        <torusGeometry args={[1.95, 0.018, 16, 96]} />
        <meshStandardMaterial
          ref={orbitMatRef}
          color={theme.accentSecondary}
          emissive={theme.ambientGlow}
          emissiveIntensity={0.45}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>

      {/* Capped floating particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          color={theme.accentPrimary}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}
