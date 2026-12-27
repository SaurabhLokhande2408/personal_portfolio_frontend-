import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Scene } from './Scene';

function AboutCore({ reducedMotion }) {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.22;
      outerRef.current.rotation.x = Math.sin(t * 0.25) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.35;
      innerRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <torusKnotGeometry args={[1.05, 0.06, 96, 12, 2, 3]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.45}
          metalness={0.75}
          roughness={0.25}
          wireframe
        />
      </mesh>
      <mesh ref={innerRef}>
        <dodecahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#8b5cf6"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.55, 1.59, 64]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} side={2} />
      </mesh>
    </group>
  );
}

export default function AboutOrbScene({ enabled = true, reducedMotion = false }) {
  return (
    <Scene
      enabled={enabled}
      fallbackVariant="about"
      camera={{ position: [0, 0, 4.3], fov: 42 }}
      className="h-full w-full"
    >
      <AboutCore reducedMotion={reducedMotion} />
    </Scene>
  );
}
