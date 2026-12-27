import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Scene } from './Scene';

function ClosingRings({ reducedMotion }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = t * 0.08;
    ref.current.rotation.x = Math.sin(t * 0.2) * 0.12;
  });

  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[2.2, 0.015, 12, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 1.9, 0.4, 0]}>
        <torusGeometry args={[2.8, 0.012, 12, 96]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.28} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#3b82f6"
          emissiveIntensity={0.7}
          wireframe
        />
      </mesh>
    </group>
  );
}

export default function ContactScene({ enabled = true, reducedMotion = false }) {
  return (
    <Scene
      enabled={enabled}
      fallbackVariant="contact"
      camera={{ position: [0, 0, 6], fov: 44 }}
      className="h-full w-full"
    >
      <ClosingRings reducedMotion={reducedMotion} />
    </Scene>
  );
}
