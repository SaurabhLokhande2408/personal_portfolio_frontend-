import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ErrorBoundary3D } from '../common/ErrorBoundary3D';
import { Lighting } from './Lighting';
import { FallbackVisual } from './FallbackVisual';

export function Scene({
  children,
  camera = { position: [0, 0, 7], fov: 45 },
  className = 'h-full w-full',
  fallbackVariant = 'hero',
  enabled = true,
}) {
  if (!enabled) {
    return <FallbackVisual variant={fallbackVariant} />;
  }

  return (
    <ErrorBoundary3D fallback={<FallbackVisual variant={fallbackVariant} />}>
      <div className={className}>
        <Canvas
          camera={camera}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
            });
          }}
        >
          <Lighting />
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </ErrorBoundary3D>
  );
}
