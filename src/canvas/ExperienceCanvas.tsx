import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import type { FlavorThemeTokens } from '../design/themeTokens';
import type { PackageGeometryType } from '../data/flavors';
import { FlavorEnvironment } from './FlavorEnvironment';
import { StudioStage } from './StudioStage';
import { PacketModel } from './PacketModel';
import { RidgedChip } from './RidgedChip';
import { assetUrl } from '../utils/assetUrl';

export type CameraViewPreset = 'hero' | 'three-quarter';

interface CameraRigProps {
  preset: CameraViewPreset;
  reducedMotion: boolean;
  onCameraUpdate?: (pos: [number, number, number]) => void;
}

function CameraRig({ preset, reducedMotion, onCameraUpdate }: CameraRigProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.15, 5.1));

  useEffect(() => {
    if (preset === 'three-quarter') {
      targetPos.current.set(1.38, 0.42, 4.75);
    } else {
      targetPos.current.set(0, 0.15, 5.1);
    }
  }, [preset]);

  useFrame((_, delta) => {
    if (reducedMotion) {
      camera.position.copy(targetPos.current);
    } else {
      camera.position.lerp(targetPos.current, Math.min(1, delta * 4.5));
    }
    camera.lookAt(0, 0.04, 0);
    if (onCameraUpdate) {
      onCameraUpdate([
        Number(camera.position.x.toFixed(3)),
        Number(camera.position.y.toFixed(3)),
        Number(camera.position.z.toFixed(3)),
      ]);
    }
  });

  return null;
}

interface ExperienceCanvasProps {
  mode: 'packet' | 'chip';
  flavorId?: string;
  geometryType?: PackageGeometryType;
  textureUrl?: string;
  theme: FlavorThemeTokens;
  dpr: [number, number];
  particleCount: number;
  reducedMotion: boolean;
  shakePulse?: number;
  cameraPreset?: CameraViewPreset;
}

export function ExperienceCanvas({
  mode,
  flavorId = 'india-magic-masala',
  geometryType = 'pouch',
  textureUrl = assetUrl('assets/packets/magic-masala-front.jpg'),
  theme,
  dpr,
  particleCount,
  reducedMotion,
  shakePulse = 0,
  cameraPreset = 'hero',
}: ExperienceCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ position: [0, 0.15, 5.1], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMappingExposure: 1.06 }}
      aria-label={mode === 'packet' ? `Interactive 3D ${flavorId} package` : 'Interactive 3D Ridged Masala Chip'}
    >
      <Suspense fallback={null}>
        <CameraRig
          preset={cameraPreset}
          reducedMotion={reducedMotion}
          onCameraUpdate={
            mode === 'packet'
              ? (pos) => {
                  const w = window as unknown as { __LAYS_3D_DEBUG__?: Record<string, unknown> };
                  w.__LAYS_3D_DEBUG__ = { ...(w.__LAYS_3D_DEBUG__ ?? {}), cameraPosition: pos, themeId: theme.id };
                }
              : undefined
          }
        />
        <FlavorEnvironment theme={theme} particleCount={particleCount} reducedMotion={reducedMotion} />
        <Environment preset="studio" environmentIntensity={0.36} />
        {mode === 'packet' ? (
          <PacketModel
            flavorId={flavorId}
            geometryType={geometryType}
            textureUrl={textureUrl}
            theme={theme}
            reducedMotion={reducedMotion}
            shakePulse={shakePulse}
            position={[0, 0.06, 0]}
            onDebugUpdate={(info) => {
              const w = window as unknown as { __LAYS_3D_DEBUG__?: Record<string, unknown> };
              w.__LAYS_3D_DEBUG__ = { ...(w.__LAYS_3D_DEBUG__ ?? {}), ...info, themeId: theme.id };
            }}
          />
        ) : (
          <RidgedChip reducedMotion={reducedMotion} scale={1.35} position={[0, 0.05, 0]} />
        )}
        <StudioStage theme={theme} />
      </Suspense>
    </Canvas>
  );
}
